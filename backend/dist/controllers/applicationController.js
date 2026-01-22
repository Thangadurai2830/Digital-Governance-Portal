"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initiatePayment = exports.getApplicationStatus = exports.attachDocuments = exports.submitApplication = exports.getApplicationById = exports.getUserApplications = exports.createApplication = void 0;
const Application_1 = __importDefault(require("../models/Application"));
const Service_1 = __importDefault(require("../models/Service"));
const Document_1 = __importDefault(require("../models/Document"));
const workflowEngine_1 = require("../services/workflowEngine");
const auditService_1 = require("../services/auditService");
const cacheService_1 = require("../services/cacheService");
const metricsService_1 = require("../services/metricsService");
/**
 * Create a new application
 */
const createApplication = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { serviceId } = req.body;
        if (!serviceId) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Service ID is required.',
                },
            });
            return;
        }
        // Verify service exists and is active
        const service = await Service_1.default.findOne({
            $or: [{ serviceId }, { _id: serviceId }],
            isActive: true,
        });
        if (!service) {
            res.status(404).json({
                error: {
                    code: 'SERVICE_NOT_FOUND',
                    message: 'Service not found or inactive.',
                },
            });
            return;
        }
        // Check if user already has a draft application for this service
        const existingDraft = await Application_1.default.findOne({
            applicantId: req.user.userId,
            serviceId: service._id.toString(),
            status: 'draft',
        });
        if (existingDraft) {
            res.status(409).json({
                error: {
                    code: 'DRAFT_EXISTS',
                    message: 'You already have a draft application for this service.',
                    data: {
                        applicationId: existingDraft.applicationId,
                    },
                },
            });
            return;
        }
        // Determine service type from service name/description
        let serviceType = 'license';
        if (service.name.toLowerCase().includes('permit')) {
            serviceType = 'permit';
        }
        else if (service.name.toLowerCase().includes('registration')) {
            serviceType = 'registration';
        }
        // Create new application
        const application = new Application_1.default({
            serviceType,
            status: 'draft',
            applicantId: req.user.userId,
            serviceId: service._id.toString(),
            documents: [],
            workflowHistory: [],
            paymentDetails: {
                amount: service.fees.amount,
                paymentStatus: 'pending',
            },
        });
        // Initialize workflow steps from service
        if (service.workflowSteps && service.workflowSteps.length > 0) {
            application.workflowHistory = service.workflowSteps.map((step) => ({
                stepName: step.stepName,
                department: step.department,
                status: 'pending',
                startedAt: new Date(),
            }));
        }
        await application.save();
        res.status(201).json({
            message: 'Application created successfully',
            data: {
                application: application.toObject(),
            },
        });
    }
    catch (error) {
        console.error('Create application error:', error);
        res.status(500).json({
            error: {
                code: 'CREATE_APPLICATION_ERROR',
                message: error instanceof Error ? error.message : 'Failed to create application.',
            },
        });
    }
};
exports.createApplication = createApplication;
/**
 * Get user's applications
 */
const getUserApplications = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { status, serviceType } = req.query;
        // Create cache key
        const filters = JSON.stringify({ status, serviceType });
        const cacheKey = cacheService_1.cacheKeys.userApplications(req.user.userId, filters);
        // Try to get from cache
        const cachedApplications = await cacheService_1.cacheService.get(cacheKey);
        if (cachedApplications) {
            res.json({
                message: 'Applications retrieved successfully (cached)',
                data: {
                    applications: cachedApplications,
                    count: cachedApplications.length,
                },
            });
            return;
        }
        const query = { applicantId: req.user.userId };
        if (status) {
            query.status = status;
        }
        if (serviceType) {
            query.serviceType = serviceType;
        }
        const applications = await Application_1.default.find(query)
            .populate('serviceId', 'name department fees timeline')
            .sort({ createdAt: -1 })
            .lean(); // Use lean() for better performance
        const applicationsArray = applications.map((app) => app);
        // Cache for 5 minutes
        await cacheService_1.cacheService.set(cacheKey, applicationsArray, 300);
        res.json({
            message: 'Applications retrieved successfully',
            data: {
                applications: applicationsArray,
                count: applicationsArray.length,
            },
        });
        return;
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'GET_APPLICATIONS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve applications.',
            },
        });
    }
};
exports.getUserApplications = getUserApplications;
/**
 * Get application by ID
 */
const getApplicationById = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { id } = req.params;
        const cacheKey = cacheService_1.cacheKeys.application(id);
        // Try to get from cache
        const cachedApplication = await cacheService_1.cacheService.get(cacheKey);
        if (cachedApplication) {
            res.json({
                message: 'Application retrieved successfully (cached)',
                data: { application: cachedApplication },
            });
            return;
        }
        const application = await Application_1.default.findOne({
            $or: [{ applicationId: id }, { _id: id }],
            applicantId: req.user.userId,
        })
            .populate('serviceId')
            .populate('documents')
            .lean();
        if (!application) {
            res.status(404).json({
                error: {
                    code: 'APPLICATION_NOT_FOUND',
                    message: 'Application not found.',
                },
            });
            return;
        }
        const applicationObj = application;
        // Cache for 2 minutes
        await cacheService_1.cacheService.set(cacheKey, applicationObj, 120);
        res.json({
            message: 'Application retrieved successfully',
            data: {
                application: applicationObj,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'GET_APPLICATION_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve application.',
            },
        });
    }
};
exports.getApplicationById = getApplicationById;
/**
 * Submit application for processing
 */
const submitApplication = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { id } = req.params;
        const application = await Application_1.default.findOne({
            $or: [{ applicationId: id }, { _id: id }],
            applicantId: req.user.userId,
        }).populate('serviceId');
        if (!application) {
            res.status(404).json({
                error: {
                    code: 'APPLICATION_NOT_FOUND',
                    message: 'Application not found.',
                },
            });
            return;
        }
        if (application.status !== 'draft') {
            res.status(400).json({
                error: {
                    code: 'INVALID_STATUS',
                    message: `Application is already ${application.status}. Cannot submit.`,
                },
            });
            return;
        }
        // Verify required documents are attached
        const service = application.serviceId;
        if (service && service.requiredDocuments) {
            const mandatoryDocs = service.requiredDocuments.filter((doc) => doc.mandatory);
            const attachedDocs = await Document_1.default.find({
                _id: { $in: application.documents },
            });
            const attachedDocNames = attachedDocs.map((doc) => doc.name);
            const missingDocs = mandatoryDocs.filter((doc) => !attachedDocNames.includes(doc.docName));
            if (missingDocs.length > 0) {
                res.status(400).json({
                    error: {
                        code: 'MISSING_DOCUMENTS',
                        message: 'Required documents are missing.',
                        details: {
                            missingDocuments: missingDocs.map((doc) => doc.docName),
                        },
                    },
                });
                return;
            }
        }
        // Submit application
        application.status = 'submitted';
        application.submittedAt = new Date();
        await application.save();
        // Process through workflow engine
        const workflowContext = {
            applicationId: application._id.toString(),
            userId: req.user.userId,
            ipAddress: req.ip,
            userAgent: req.get('user-agent'),
        };
        const workflowResult = await workflowEngine_1.workflowEngine.processApplication(application._id.toString(), workflowContext);
        if (!workflowResult.success) {
            // If workflow processing fails, still mark as submitted but log the issue
            console.error('Workflow processing failed:', workflowResult.message);
        }
        // Log application submission
        await auditService_1.auditService.logApplicationSubmission(req, req.user.userId, application.applicationId);
        // Track application processing
        const processingTime = application.submittedAt
            ? Math.floor((new Date().getTime() - new Date(application.submittedAt).getTime()) / 1000)
            : 0;
        await metricsService_1.MetricsService.trackApplicationProcessed(application.applicationId, processingTime);
        // Invalidate cache
        await cacheService_1.cacheService.invalidate(`applications:user:${req.user.userId}:*`);
        await cacheService_1.cacheService.delete(cacheService_1.cacheKeys.application(application.applicationId));
        // Reload application to get updated status
        await application.populate('serviceId');
        const updatedApplication = await Application_1.default.findById(application._id);
        res.json({
            message: 'Application submitted successfully',
            data: {
                application: updatedApplication?.toObject(),
                workflowResult: workflowResult.message,
            },
        });
    }
    catch (error) {
        console.error('Submit application error:', error);
        res.status(500).json({
            error: {
                code: 'SUBMIT_APPLICATION_ERROR',
                message: error instanceof Error ? error.message : 'Failed to submit application.',
            },
        });
    }
};
exports.submitApplication = submitApplication;
/**
 * Attach documents to application
 */
const attachDocuments = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { id } = req.params;
        const { documentIds } = req.body;
        if (!documentIds || !Array.isArray(documentIds) || documentIds.length === 0) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Document IDs array is required.',
                },
            });
            return;
        }
        const application = await Application_1.default.findOne({
            $or: [{ applicationId: id }, { _id: id }],
            applicantId: req.user.userId,
        });
        if (!application) {
            res.status(404).json({
                error: {
                    code: 'APPLICATION_NOT_FOUND',
                    message: 'Application not found.',
                },
            });
            return;
        }
        if (application.status !== 'draft') {
            res.status(400).json({
                error: {
                    code: 'INVALID_STATUS',
                    message: 'Documents can only be attached to draft applications.',
                },
            });
            return;
        }
        // Verify documents belong to user
        const documents = await Document_1.default.find({
            _id: { $in: documentIds },
            uploadedBy: req.user.userId,
        });
        if (documents.length !== documentIds.length) {
            res.status(400).json({
                error: {
                    code: 'INVALID_DOCUMENTS',
                    message: 'Some documents are invalid or do not belong to you.',
                },
            });
            return;
        }
        // Add documents to application (avoid duplicates)
        const existingDocs = application.documents.map((docId) => docId.toString());
        const newDocs = documentIds.filter((docId) => !existingDocs.includes(docId.toString()));
        application.documents = [...application.documents, ...newDocs];
        await application.save();
        res.json({
            message: 'Documents attached successfully',
            data: {
                application: application.toObject(),
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'ATTACH_DOCUMENTS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to attach documents.',
            },
        });
    }
};
exports.attachDocuments = attachDocuments;
/**
 * Get application status
 */
const getApplicationStatus = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { id } = req.params;
        const application = await Application_1.default.findOne({
            $or: [{ applicationId: id }, { _id: id }],
            applicantId: req.user.userId,
        })
            .populate('serviceId', 'name department timeline')
            .populate('documents', 'name verified');
        if (!application) {
            res.status(404).json({
                error: {
                    code: 'APPLICATION_NOT_FOUND',
                    message: 'Application not found.',
                },
            });
            return;
        }
        const service = application.serviceId;
        res.json({
            message: 'Application status retrieved successfully',
            data: {
                applicationId: application.applicationId,
                status: application.status,
                serviceName: service?.name || 'Unknown',
                department: service?.department || 'Unknown',
                submittedAt: application.submittedAt,
                approvedAt: application.approvedAt,
                rejectedAt: application.rejectedAt,
                rejectionReason: application.rejectionReason,
                workflowHistory: application.workflowHistory,
                currentStep: application.workflowHistory.find((step) => step.status === 'in-progress' || step.status === 'pending'),
                paymentStatus: application.paymentDetails.paymentStatus,
                documents: application.documents,
                timeline: {
                    estimatedDays: service?.timeline?.estimatedDays || 0,
                    maxDays: service?.timeline?.maxDays || 0,
                    elapsedDays: application.submittedAt
                        ? Math.floor((new Date().getTime() - new Date(application.submittedAt).getTime()) /
                            (1000 * 60 * 60 * 24))
                        : 0,
                },
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'GET_STATUS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve application status.',
            },
        });
    }
};
exports.getApplicationStatus = getApplicationStatus;
/**
 * Initiate payment for application
 */
const initiatePayment = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const { id } = req.params;
        const { paymentMethod } = req.body;
        const application = await Application_1.default.findOne({
            $or: [{ applicationId: id }, { _id: id }],
            applicantId: req.user.userId,
        }).populate('serviceId');
        if (!application) {
            res.status(404).json({
                error: {
                    code: 'APPLICATION_NOT_FOUND',
                    message: 'Application not found.',
                },
            });
            return;
        }
        if (application.paymentDetails.paymentStatus === 'completed') {
            res.status(400).json({
                error: {
                    code: 'PAYMENT_ALREADY_COMPLETED',
                    message: 'Payment has already been completed for this application.',
                },
            });
            return;
        }
        // Generate payment ID (in production, integrate with payment gateway)
        const paymentId = `PAY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        // Update payment details
        application.paymentDetails.paymentId = paymentId;
        application.paymentDetails.paymentMethod = paymentMethod || 'online';
        application.paymentDetails.paymentStatus = 'pending';
        await application.save();
        // Log payment initiation
        await auditService_1.auditService.logPaymentInitiation(req, req.user.userId, application.applicationId, application.paymentDetails.amount, application.paymentDetails.paymentMethod || 'online');
        // In production, this would redirect to payment gateway
        // For now, return payment details
        res.json({
            message: 'Payment initiated successfully',
            data: {
                paymentId,
                amount: application.paymentDetails.amount,
                currency: 'INR',
                paymentMethod: application.paymentDetails.paymentMethod,
                paymentStatus: application.paymentDetails.paymentStatus,
                // In production, include payment gateway URL
                paymentUrl: `/payment/${paymentId}`, // Placeholder
            },
        });
    }
    catch (error) {
        console.error('Initiate payment error:', error);
        res.status(500).json({
            error: {
                code: 'PAYMENT_ERROR',
                message: error instanceof Error ? error.message : 'Failed to initiate payment.',
            },
        });
    }
};
exports.initiatePayment = initiatePayment;
//# sourceMappingURL=applicationController.js.map