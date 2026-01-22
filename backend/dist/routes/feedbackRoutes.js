"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const feedbackController_1 = require("../controllers/feedbackController");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const validation_1 = require("../middleware/validation");
const joi_1 = __importDefault(require("joi"));
const router = (0, express_1.Router)();
// Feedback submission schema
const feedbackSchema = joi_1.default.object({
    type: joi_1.default.string().valid('bug', 'feature', 'improvement', 'complaint', 'compliment').required(),
    category: joi_1.default.string().valid('ui', 'functionality', 'performance', 'security', 'other').required(),
    title: joi_1.default.string().min(5).max(200).required(),
    description: joi_1.default.string().min(10).max(5000).required(),
    rating: joi_1.default.number().min(1).max(5).optional(),
    page: joi_1.default.string().optional(),
});
/**
 * @route   POST /api/v1/feedback
 * @desc    Submit feedback
 * @access  Public (optional authentication)
 */
router.post('/', (0, validation_1.validate)(feedbackSchema), feedbackController_1.submitFeedback);
/**
 * @route   GET /api/v1/feedback/my
 * @desc    Get user's feedback
 * @access  Private
 */
router.get('/my', auth_1.authenticate, feedbackController_1.getUserFeedback);
/**
 * @route   GET /api/v1/feedback
 * @desc    Get all feedback (Admin only)
 * @access  Admin only
 */
router.get('/', auth_1.authenticate, (0, rbac_1.rbac)('admin'), feedbackController_1.getAllFeedback);
/**
 * @route   GET /api/v1/feedback/stats
 * @desc    Get feedback statistics
 * @access  Admin only
 */
router.get('/stats', auth_1.authenticate, (0, rbac_1.rbac)('admin'), feedbackController_1.getFeedbackStats);
/**
 * @route   PUT /api/v1/feedback/:id/status
 * @desc    Update feedback status
 * @access  Admin only
 */
router.put('/:id/status', auth_1.authenticate, (0, rbac_1.rbac)('admin'), feedbackController_1.updateFeedbackStatus);
exports.default = router;
//# sourceMappingURL=feedbackRoutes.js.map