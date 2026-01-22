import { Response } from 'express';
import Application from '../models/Application';
import { AuthRequest } from '../middleware/auth';
import { workflowEngine } from '../services/workflowEngine';
import { getAuditTrail } from '../services/auditService';

/**
 * Process application through workflow (system/admin only)
 */
export const processApplication = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const result = await workflowEngine.processApplication(id, workflowContext);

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
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'WORKFLOW_PROCESSING_ERROR',
        message: error instanceof Error ? error.message : 'Failed to process workflow.',
      },
    });
  }
};

/**
 * Complete workflow step (department officer only)
 */
export const completeWorkflowStep = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const result = await workflowEngine.completeWorkflowStep(
      id,
      stepName,
      workflowContext,
      comments
    );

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
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'WORKFLOW_STEP_ERROR',
        message: error instanceof Error ? error.message : 'Failed to complete workflow step.',
      },
    });
  }
};

/**
 * Get audit trail for application
 */
export const getApplicationAuditTrail = async (req: AuthRequest, res: Response): Promise<void> => {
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
    const application = await Application.findOne({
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
    if (
      application.applicantId.toString() !== req.user.userId &&
      !['department_officer', 'admin'].includes(req.user.role)
    ) {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to view this audit trail.',
        },
      });
      return;
    }

    const auditTrail = await getAuditTrail('application', application.applicationId);

    res.json({
      message: 'Audit trail retrieved successfully',
      data: {
        applicationId: application.applicationId,
        auditTrail,
        count: auditTrail.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'AUDIT_TRAIL_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve audit trail.',
      },
    });
  }
};

/**
 * Check SLA status for application
 */
export const getSLAStatus = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const application = await Application.findOne({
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
    const daysElapsed = Math.floor(
      (now.getTime() - new Date(sla.startDate).getTime()) / (1000 * 60 * 60 * 24)
    );
    const daysRemaining = Math.floor(
      (estimatedCompletionDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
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
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'SLA_STATUS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve SLA status.',
      },
    });
  }
};

/**
 * Manually trigger SLA check (admin only)
 */
export const triggerSLACheck = async (req: AuthRequest, res: Response): Promise<void> => {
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

    await workflowEngine.checkSLAAndEscalate();

    res.json({
      message: 'SLA check completed successfully',
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'SLA_CHECK_ERROR',
        message: error instanceof Error ? error.message : 'Failed to trigger SLA check.',
      },
    });
  }
};

