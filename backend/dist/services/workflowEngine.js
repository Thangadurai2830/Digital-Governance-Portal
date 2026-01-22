"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.workflowEngine = exports.WorkflowEngine = void 0;
const Application_1 = __importDefault(require("../models/Application"));
const Document_1 = __importDefault(require("../models/Document"));
const User_1 = __importDefault(require("../models/User"));
const auditService_1 = require("./auditService");
const notificationService_1 = require("./notificationService");
class WorkflowEngine {
    /**
     * Process application through workflow
     */
    async processApplication(appId, context) {
        try {
            const application = await Application_1.default.findById(appId).populate('serviceId');
            if (!application) {
                return {
                    success: false,
                    message: 'Application not found',
                };
            }
            // Step 1: Check completeness
            const completenessCheck = await this.checkCompleteness(application);
            if (!completenessCheck.isComplete) {
                return {
                    success: false,
                    message: 'Application is incomplete',
                    data: completenessCheck,
                };
            }
            // Step 2: Auto-validate documents
            const validationResult = await this.autoValidateDocuments(application);
            if (!validationResult.isValid) {
                await auditService_1.auditService.log({
                    userId: context.userId,
                    action: 'DOCUMENT_VALIDATION_FAILED',
                    resource: 'APPLICATION',
                    resourceId: application.applicationId,
                    status: 'failure',
                    details: {
                        validationErrors: validationResult.errors,
                    },
                    ipAddress: context.ipAddress,
                    userAgent: context.userAgent,
                });
                return {
                    success: false,
                    message: 'Document validation failed',
                    data: validationResult,
                };
            }
            // Step 3: Route to appropriate department
            await this.routeToDepartment(application, context);
            // Step 4: Check for auto-approval
            const autoApprovalResult = await this.checkAutoApproval(application);
            if (autoApprovalResult.canAutoApprove) {
                await this.autoApprove(application, context);
                return {
                    success: true,
                    message: 'Application auto-approved',
                    data: { application: application.toObject() },
                };
            }
            // Step 5: Update status and send notifications
            await this.updateStatus(application, 'in-review', context);
            await (0, notificationService_1.notifyApplicationStatusUpdate)(context.userId, application.applicationId, 'in-review');
            // Step 6: Start SLA tracking
            await this.startSLATracking(application);
            return {
                success: true,
                message: 'Application processed successfully',
                data: { application: application.toObject() },
            };
        }
        catch (error) {
            console.error('Workflow processing error:', error);
            return {
                success: false,
                message: error instanceof Error ? error.message : 'Workflow processing failed',
            };
        }
    }
    /**
     * Check application completeness
     */
    async checkCompleteness(application) {
        const missingFields = [];
        const missingDocuments = [];
        // Check if service exists
        if (!application.serviceId) {
            missingFields.push('serviceId');
        }
        // Check required documents
        if (application.serviceId) {
            const service = application.serviceId;
            if (service.requiredDocuments) {
                const mandatoryDocs = service.requiredDocuments.filter((doc) => doc.mandatory);
                const attachedDocs = await Document_1.default.find({
                    _id: { $in: application.documents },
                });
                const attachedDocNames = attachedDocs.map((doc) => doc.name);
                const missing = mandatoryDocs.filter((doc) => !attachedDocNames.includes(doc.docName));
                missingDocuments.push(...missing.map((doc) => doc.docName));
            }
        }
        return {
            isComplete: missingFields.length === 0 && missingDocuments.length === 0,
            missingFields,
            missingDocuments,
        };
    }
    /**
     * Auto-validate documents
     */
    async autoValidateDocuments(application) {
        const errors = [];
        const validatedDocuments = [];
        const documents = await Document_1.default.find({
            _id: { $in: application.documents },
        });
        for (const doc of documents) {
            // Basic validation rules
            if (!doc.verified) {
                // Check if document is expired (for licenses, passports, etc.)
                if (doc.metadata?.expiryDate) {
                    const expiryDate = new Date(doc.metadata.expiryDate);
                    if (expiryDate < new Date()) {
                        errors.push(`${doc.name} has expired`);
                        continue;
                    }
                }
                // Check file size (should be reasonable)
                if (doc.fileSize > 10 * 1024 * 1024) {
                    errors.push(`${doc.name} file size exceeds limit`);
                    continue;
                }
                // Check file type
                if (!['pdf', 'image'].includes(doc.type)) {
                    errors.push(`${doc.name} has invalid file type`);
                    continue;
                }
                validatedDocuments.push(doc._id.toString());
            }
            else {
                validatedDocuments.push(doc._id.toString());
            }
        }
        return {
            isValid: errors.length === 0,
            errors,
            validatedDocuments,
        };
    }
    /**
     * Route to appropriate department
     */
    async routeToDepartment(application, context) {
        if (!application.serviceId || !application.workflowHistory.length) {
            return;
        }
        const currentStep = application.workflowHistory.find((step) => step.status === 'pending' || step.status === 'in-progress');
        if (currentStep) {
            currentStep.status = 'in-progress';
            currentStep.startedAt = new Date();
            currentStep.assignedTo = await this.assignToDepartmentOfficer(currentStep.department);
            await auditService_1.auditService.log({
                userId: context.userId,
                action: 'ROUTED_TO_DEPARTMENT',
                resource: 'APPLICATION',
                resourceId: application.applicationId,
                status: 'success',
                details: {
                    department: currentStep.department,
                    stepName: currentStep.stepName,
                    assignedTo: currentStep.assignedTo,
                },
                ipAddress: context.ipAddress,
                userAgent: context.userAgent,
            });
            await application.save();
        }
    }
    /**
     * Assign to department officer
     */
    async assignToDepartmentOfficer(_department) {
        // Find available department officer
        // In production, filter by department field
        const officer = await User_1.default.findOne({
            role: 'department_officer',
            isActive: true,
            // In production, add department field to user model: department: department
        }).sort({ lastLogin: -1 });
        return officer?._id.toString();
    }
    /**
     * Check if application can be auto-approved
     */
    async checkAutoApproval(application) {
        if (!application.serviceId) {
            return { canAutoApprove: false };
        }
        const service = application.serviceId;
        // Check if all workflow steps have autoApprove enabled
        const allStepsAutoApprove = service.workflowSteps.every((step) => step.autoApprove === true);
        if (allStepsAutoApprove) {
            // Additional checks for auto-approval
            const documents = await Document_1.default.find({
                _id: { $in: application.documents },
            });
            // All documents must be verified
            const allVerified = documents.every((doc) => doc.verified);
            if (allVerified) {
                return {
                    canAutoApprove: true,
                    reason: 'All documents verified and workflow steps support auto-approval',
                };
            }
        }
        // Check payment status for simple cases
        if (application.paymentDetails.paymentStatus === 'completed') {
            // Simple rule: if payment is completed and amount is below threshold
            if (application.paymentDetails.amount < 1000) {
                const documents = await Document_1.default.find({
                    _id: { $in: application.documents },
                });
                const allVerified = documents.every((doc) => doc.verified);
                if (allVerified && documents.length >= 2) {
                    return {
                        canAutoApprove: true,
                        reason: 'Low-value application with verified documents',
                    };
                }
            }
        }
        return { canAutoApprove: false };
    }
    /**
     * Auto-approve application
     */
    async autoApprove(application, context) {
        application.status = 'approved';
        application.approvedAt = new Date();
        // Mark all workflow steps as completed
        application.workflowHistory.forEach((step) => {
            step.status = 'completed';
            step.completedAt = new Date();
        });
        await application.save();
        await auditService_1.auditService.log({
            userId: context.userId,
            action: 'AUTO_APPROVED',
            resource: 'APPLICATION',
            resourceId: application.applicationId,
            status: 'success',
            details: {
                reason: 'Auto-approval rules met',
            },
            ipAddress: context.ipAddress,
            userAgent: context.userAgent,
        });
        await (0, notificationService_1.notifyApplicationStatusUpdate)(application.applicantId, application.applicationId, 'approved', 'Your application has been automatically approved based on the verification of your documents.');
    }
    /**
     * Update application status
     */
    async updateStatus(application, status, context) {
        const oldStatus = application.status;
        application.status = status;
        if (status === 'submitted' && !application.submittedAt) {
            application.submittedAt = new Date();
        }
        await application.save();
        await auditService_1.auditService.log({
            userId: context.userId,
            action: 'STATUS_UPDATED',
            resource: 'APPLICATION',
            resourceId: application.applicationId,
            status: 'success',
            details: {
                oldStatus,
                newStatus: status,
            },
            ipAddress: context.ipAddress,
            userAgent: context.userAgent,
        });
    }
    /**
     * Start SLA tracking
     */
    async startSLATracking(application) {
        if (!application.serviceId || !application.submittedAt) {
            return;
        }
        const service = application.serviceId;
        const estimatedDays = service.timeline?.estimatedDays || 10;
        const maxDays = service.timeline?.maxDays || 20;
        // Store SLA information in application metadata
        if (!application.metadata) {
            application.metadata = {};
        }
        application.metadata.sla = {
            estimatedDays,
            maxDays,
            startDate: application.submittedAt,
            estimatedCompletionDate: new Date(new Date(application.submittedAt).getTime() + estimatedDays * 24 * 60 * 60 * 1000),
            maxCompletionDate: new Date(new Date(application.submittedAt).getTime() + maxDays * 24 * 60 * 60 * 1000),
        };
        await application.save();
    }
    /**
     * Check SLA and escalate if needed
     */
    async checkSLAAndEscalate() {
        try {
            const applications = await Application_1.default.find({
                status: { $in: ['submitted', 'in-review'] },
                'metadata.sla': { $exists: true },
            });
            const now = new Date();
            for (const application of applications) {
                const sla = application.metadata?.sla;
                if (!sla)
                    continue;
                const estimatedCompletionDate = new Date(sla.estimatedCompletionDate);
                const daysDelayed = Math.floor((now.getTime() - estimatedCompletionDate.getTime()) / (1000 * 60 * 60 * 24));
                if (daysDelayed > 0 && !application.metadata?.slaEscalated) {
                    // Escalate application
                    if (!application.metadata) {
                        application.metadata = {};
                    }
                    application.metadata.slaEscalated = true;
                    application.metadata.slaEscalatedAt = now;
                    application.metadata.slaDaysDelayed = daysDelayed;
                    await application.save();
                    await auditService_1.auditService.log({
                        userId: 'system',
                        action: 'SLA_ESCALATED',
                        resource: 'APPLICATION',
                        resourceId: application.applicationId,
                        status: 'success',
                        details: {
                            daysDelayed,
                            estimatedCompletionDate: sla.estimatedCompletionDate,
                        },
                    });
                    await (0, notificationService_1.notifySLAEscalation)(application.applicantId, application.applicationId, daysDelayed);
                    // Notify department officers
                    const currentStep = application.workflowHistory.find((step) => step.status === 'in-progress');
                    if (currentStep?.assignedTo) {
                        await (0, notificationService_1.notifyUser)(currentStep.assignedTo, `SLA Escalation - Application ${application.applicationId}`, `Application ${application.applicationId} has exceeded the estimated processing time by ${daysDelayed} days. Please prioritize this application.`);
                    }
                }
            }
        }
        catch (error) {
            console.error('SLA check error:', error);
        }
    }
    /**
     * Process workflow step completion
     */
    async completeWorkflowStep(applicationId, stepName, context, comments) {
        try {
            const application = await Application_1.default.findById(applicationId).populate('serviceId');
            if (!application) {
                return { success: false, message: 'Application not found' };
            }
            const step = application.workflowHistory.find((s) => s.stepName === stepName);
            if (!step) {
                return { success: false, message: 'Workflow step not found' };
            }
            step.status = 'completed';
            step.completedAt = new Date();
            if (comments) {
                step.comments = comments;
            }
            // Move to next step
            const nextStep = application.workflowHistory.find((s) => s.status === 'pending');
            if (nextStep) {
                nextStep.status = 'in-progress';
                nextStep.startedAt = new Date();
                nextStep.assignedTo = await this.assignToDepartmentOfficer(nextStep.department);
                await (0, notificationService_1.notifyWorkflowStep)(application.applicantId, application.applicationId, nextStep.stepName, nextStep.department, 'in-progress');
            }
            else {
                // All steps completed - approve application
                application.status = 'approved';
                application.approvedAt = new Date();
                await (0, notificationService_1.notifyApplicationStatusUpdate)(application.applicantId, application.applicationId, 'approved');
            }
            await application.save();
            await auditService_1.auditService.log({
                userId: context.userId,
                action: 'WORKFLOW_STEP_COMPLETED',
                resource: 'APPLICATION',
                resourceId: application.applicationId,
                status: 'success',
                details: {
                    stepName,
                    comments,
                },
                ipAddress: context.ipAddress,
                userAgent: context.userAgent,
            });
            return { success: true, message: 'Workflow step completed successfully' };
        }
        catch (error) {
            return {
                success: false,
                message: error instanceof Error ? error.message : 'Failed to complete workflow step',
            };
        }
    }
}
exports.WorkflowEngine = WorkflowEngine;
// Export singleton instance
exports.workflowEngine = new WorkflowEngine();
//# sourceMappingURL=workflowEngine.js.map