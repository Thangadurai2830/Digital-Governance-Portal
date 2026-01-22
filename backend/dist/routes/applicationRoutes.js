"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const applicationController_1 = require("../controllers/applicationController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../middleware/validation");
const applicationValidators_1 = require("../validators/applicationValidators");
const router = (0, express_1.Router)();
// All routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   POST /api/v1/applications/create
 * @desc    Create a new application
 * @access  Private
 */
router.post('/create', (0, validation_1.validate)(applicationValidators_1.createApplicationSchema), applicationController_1.createApplication);
/**
 * @route   GET /api/v1/applications
 * @desc    Get user's applications
 * @access  Private
 * @query   status - Filter by status
 * @query   serviceType - Filter by service type
 */
router.get('/', applicationController_1.getUserApplications);
/**
 * @route   GET /api/v1/applications/:id
 * @desc    Get application details
 * @access  Private
 */
router.get('/:id', applicationController_1.getApplicationById);
/**
 * @route   PUT /api/v1/applications/:id/submit
 * @desc    Submit application for processing
 * @access  Private
 */
router.put('/:id/submit', applicationController_1.submitApplication);
/**
 * @route   POST /api/v1/applications/:id/documents
 * @desc    Attach documents to application
 * @access  Private
 */
router.post('/:id/documents', (0, validation_1.validate)(applicationValidators_1.attachDocumentsSchema), applicationController_1.attachDocuments);
/**
 * @route   GET /api/v1/applications/:id/status
 * @desc    Get application status and tracking info
 * @access  Private
 */
router.get('/:id/status', applicationController_1.getApplicationStatus);
/**
 * @route   POST /api/v1/applications/:id/pay
 * @desc    Initiate payment for application
 * @access  Private
 */
router.post('/:id/pay', (0, validation_1.validate)(applicationValidators_1.initiatePaymentSchema), applicationController_1.initiatePayment);
exports.default = router;
//# sourceMappingURL=applicationRoutes.js.map