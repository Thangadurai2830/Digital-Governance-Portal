"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerSLACheck = exports.getSLAStatus = exports.getApplicationAuditTrail = exports.completeWorkflowStep = exports.processApplication = void 0;
const Application_1 = __importDefault(require("../models/Application"));
const workflowEngine_1 = require("../services/workflowEngine");
const auditService_1 = require("../services/auditService");
/**
 * Process application through workflow (system/admin only)
 */
const processApplication = async (req, res) => {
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
        const workflowContext = {
            applicationId: id,
            userId: req.user.userId,
            ipAddress: req.ip,
            userAgent: req.get('user-agent'),
        };
        const result = await workflowEngine_1.workflowEngine.processApplication(id, workflowContext);
        if (!result.success) {
            res.status(400).json({
                error: {
                    code: 'WORKFLOW_ERROR',
                    message: result.message,
                    data: result.data,
                },
            });
            return;
        }
        res.json({
            message: result.message,
            data: result.data,
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'WORKFLOW_PROCESSING_ERROR',
                message: error instanceof Error ? error.message : 'Failed to process workflow.',
            },
        });
    }
};
exports.processApplication = processApplication;
/**
 * Complete workflow step (department officer only)
 */
const completeWorkflowStep = async (req, res) => {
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
        const { stepName, comments } = req.body;
        if (!stepName) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Step name is required.',
                },
            });
            return;
        }
        const workflowContext = {
            applicationId: id,
            userId: req.user.userId,
            ipAddress: req.ip,
            userAgent: req.get('user-agent'),
        };
        const result = await workflowEngine_1.workflowEngine.completeWorkflowStep(id, stepName, workflowContext, comments);
        if (!result.success) {
            res.status(400).json({
                error: {
                    code: 'WORKFLOW_STEP_ERROR',
                    message: result.message,
                },
            });
            return;
        }
        res.json({
            message: result.message,
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'WORKFLOW_STEP_ERROR',
                message: error instanceof Error ? error.message : 'Failed to complete workflow step.',
            },
        });
    }
};
exports.completeWorkflowStep = completeWorkflowStep;
/**
 * Get audit trail for application
 */
const getApplicationAuditTrail = async (req, res) => {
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
        // Verify user has access to this application
        const application = await Application_1.default.findOne({
            $or: [{ applicationId: id }, { _id: id }],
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
        // Check if user owns the application or is an officer/admin
        if (application.applicantId.toString() !== req.user.userId &&
            !['department_officer', 'admin'].includes(req.user.role)) {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'You do not have permission to view this audit trail.',
                },
            });
            return;
        }
        const auditTrail = await (0, auditService_1.getAuditTrail)('application', application.applicationId);
        res.json({
            message: 'Audit trail retrieved successfully',
            data: {
                applicationId: application.applicationId,
                auditTrail,
                count: auditTrail.length,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'AUDIT_TRAIL_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve audit trail.',
            },
        });
    }
};
exports.getApplicationAuditTrail = getApplicationAuditTrail;
/**
 * Check SLA status for application
 */
const getSLAStatus = async (req, res) => {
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
        const sla = application.metadata?.sla;
        if (!sla) {
            res.status(404).json({
                error: {
                    code: 'SLA_NOT_FOUND',
                    message: 'SLA tracking not started for this application.',
                },
            });
            return;
        }
        const now = new Date();
        const estimatedCompletionDate = new Date(sla.estimatedCompletionDate);
        const daysElapsed = Math.floor((now.getTime() - new Date(sla.startDate).getTime()) / (1000 * 60 * 60 * 24));
        const daysRemaining = Math.floor((estimatedCompletionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        const daysDelayed = Math.max(0, Math.floor((now.getTime() - estimatedCompletionDate.getTime()) / (1000 * 60 * 60 * 24)));
        res.json({
            message: 'SLA status retrieved successfully',
            data: {
                applicationId: application.applicationId,
                sla: {
                    estimatedDays: sla.estimatedDays,
                    maxDays: sla.maxDays,
                    startDate: sla.startDate,
                    estimatedCompletionDate: sla.estimatedCompletionDate,
                    maxCompletionDate: sla.maxCompletionDate,
                    daysElapsed,
                    daysRemaining,
                    daysDelayed,
                    isOnTrack: daysDelayed === 0,
                    isEscalated: application.metadata?.slaEscalated || false,
                    escalatedAt: application.metadata?.slaEscalatedAt,
                },
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'SLA_STATUS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve SLA status.',
            },
        });
    }
};
exports.getSLAStatus = getSLAStatus;
/**
 * Manually trigger SLA check (admin only)
 */
const triggerSLACheck = async (req, res) => {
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
        await workflowEngine_1.workflowEngine.checkSLAAndEscalate();
        res.json({
            message: 'SLA check completed successfully',
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'SLA_CHECK_ERROR',
                message: error instanceof Error ? error.message : 'Failed to trigger SLA check.',
            },
        });
    }
};
exports.triggerSLACheck = triggerSLACheck;
//# sourceMappingURL=workflowController.js.map