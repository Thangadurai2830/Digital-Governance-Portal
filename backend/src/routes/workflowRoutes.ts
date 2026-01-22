import { Router } from 'express';
import {
  processApplication,
  completeWorkflowStep,
  getApplicationAuditTrail,
  getSLAStatus,
  triggerSLACheck,
} from '../controllers/workflowController';
import { authenticate } from '../middleware/auth';
import { requireDepartmentOfficer, requireAdmin } from '../middleware/rbac';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/workflow/process/:id
 * @desc    Process application through workflow (admin/system)
 * @access  Private (Admin/System)
 */
router.post('/process/:id', requireAdmin, processApplication);

/**
 * @route   POST /api/v1/workflow/complete-step/:id
 * @desc    Complete workflow step (department officer)
 * @access  Private (Department Officer)
 */
router.post('/complete-step/:id', requireDepartmentOfficer, completeWorkflowStep);

/**
 * @route   GET /api/v1/workflow/audit-trail/:id
 * @desc    Get audit trail for application
 * @access  Private
 */
router.get('/audit-trail/:id', getApplicationAuditTrail);

/**
 * @route   GET /api/v1/workflow/sla/:id
 * @desc    Get SLA status for application
 * @access  Private
 */
router.get('/sla/:id', getSLAStatus);

/**
 * @route   POST /api/v1/workflow/check-sla
 * @desc    Manually trigger SLA check (admin)
 * @access  Private (Admin)
 */
router.post('/check-sla', requireAdmin, triggerSLACheck);

export default router;

