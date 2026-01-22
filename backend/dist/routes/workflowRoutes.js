"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const workflowController_1 = require("../controllers/workflowController");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const router = (0, express_1.Router)();
// All routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   POST /api/v1/workflow/process/:id
 * @desc    Process application through workflow (admin/system)
 * @access  Private (Admin/System)
 */
router.post('/process/:id', rbac_1.requireAdmin, workflowController_1.processApplication);
/**
 * @route   POST /api/v1/workflow/complete-step/:id
 * @desc    Complete workflow step (department officer)
 * @access  Private (Department Officer)
 */
router.post('/complete-step/:id', rbac_1.requireDepartmentOfficer, workflowController_1.completeWorkflowStep);
/**
 * @route   GET /api/v1/workflow/audit-trail/:id
 * @desc    Get audit trail for application
 * @access  Private
 */
router.get('/audit-trail/:id', workflowController_1.getApplicationAuditTrail);
/**
 * @route   GET /api/v1/workflow/sla/:id
 * @desc    Get SLA status for application
 * @access  Private
 */
router.get('/sla/:id', workflowController_1.getSLAStatus);
/**
 * @route   POST /api/v1/workflow/check-sla
 * @desc    Manually trigger SLA check (admin)
 * @access  Private (Admin)
 */
router.post('/check-sla', rbac_1.requireAdmin, workflowController_1.triggerSLACheck);
exports.default = router;
//# sourceMappingURL=workflowRoutes.js.map