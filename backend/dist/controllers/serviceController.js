"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getApplicationFormSchema = exports.getServiceById = exports.getAllServices = void 0;
const Service_1 = __importDefault(require("../models/Service"));
/**
 * Get all available services
 */
const getAllServices = async (req, res) => {
    try {
        const { department, search } = req.query;
        const query = { isActive: true };
        // Filter by department if provided
        if (department) {
            query.department = department;
        }
        // Search by name or description
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }
        const services = await Service_1.default.find(query).sort({ name: 1 });
        res.json({
            message: 'Services retrieved successfully',
            data: {
                services,
                count: services.length,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'SERVICES_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve services.',
            },
        });
    }
};
exports.getAllServices = getAllServices;
/**
 * Get service by ID with requirements
 */
const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service_1.default.findOne({
            $or: [{ serviceId: id }, { _id: id }],
            isActive: true,
        });
        if (!service) {
            res.status(404).json({
                error: {
                    code: 'SERVICE_NOT_FOUND',
                    message: 'Service not found.',
                },
            });
            return;
        }
        res.json({
            message: 'Service retrieved successfully',
            data: {
                service,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'SERVICE_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve service.',
            },
        });
    }
};
exports.getServiceById = getServiceById;
/**
 * Get dynamic application form schema for a service
 */
const getApplicationFormSchema = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service_1.default.findOne({
            $or: [{ serviceId: id }, { _id: id }],
            isActive: true,
        });
        if (!service) {
            res.status(404).json({
                error: {
                    code: 'SERVICE_NOT_FOUND',
                    message: 'Service not found.',
                },
            });
            return;
        }
        // Build dynamic form schema based on service requirements
        const formSchema = {
            serviceId: service.serviceId,
            serviceName: service.name,
            department: service.department,
            fields: [
                {
                    name: 'applicantId',
                    label: 'Applicant ID',
                    type: 'text',
                    required: true,
                    readOnly: true,
                    description: 'Your citizen ID',
                },
                {
                    name: 'serviceId',
                    label: 'Service',
                    type: 'hidden',
                    value: service.serviceId,
                    required: true,
                },
                {
                    name: 'documents',
                    label: 'Required Documents',
                    type: 'document-upload',
                    required: true,
                    documents: service.requiredDocuments.map((doc) => ({
                        name: doc.docName,
                        label: doc.docName.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
                        mandatory: doc.mandatory,
                        description: doc.description,
                    })),
                },
                {
                    name: 'additionalInfo',
                    label: 'Additional Information',
                    type: 'textarea',
                    required: false,
                    placeholder: 'Any additional information you want to provide',
                },
            ],
            workflow: service.workflowSteps.map((step) => ({
                stepName: step.stepName,
                department: step.department,
                order: step.order,
                estimatedDays: step.estimatedDays,
                requiredDocuments: step.requiredDocuments || [],
            })),
            fees: {
                amount: service.fees.amount,
                currency: service.fees.currency,
            },
            timeline: {
                estimatedDays: service.timeline.estimatedDays,
                maxDays: service.timeline.maxDays,
            },
            validation: {
                requiredDocuments: service.requiredDocuments
                    .filter((doc) => doc.mandatory)
                    .map((doc) => doc.docName),
                optionalDocuments: service.requiredDocuments
                    .filter((doc) => !doc.mandatory)
                    .map((doc) => doc.docName),
            },
        };
        res.json({
            message: 'Application form schema retrieved successfully',
            data: {
                formSchema,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'FORM_SCHEMA_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve form schema.',
            },
        });
    }
};
exports.getApplicationFormSchema = getApplicationFormSchema;
//# sourceMappingURL=serviceController.js.map