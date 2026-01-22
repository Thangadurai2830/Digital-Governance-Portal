import { Router } from 'express';
import {
  submitFeedback,
  getUserFeedback,
  getAllFeedback,
  updateFeedbackStatus,
  getFeedbackStats,
} from '../controllers/feedbackController';
import { authenticate } from '../middleware/auth';
import { rbac } from '../middleware/rbac';
import { validate } from '../middleware/validation';
import Joi from 'joi';

const router = Router();

// Feedback submission schema
const feedbackSchema = Joi.object({
  type: Joi.string().valid('bug', 'feature', 'improvement', 'complaint', 'compliment').required(),
  category: Joi.string().valid('ui', 'functionality', 'performance', 'security', 'other').required(),
  title: Joi.string().min(5).max(200).required(),
  description: Joi.string().min(10).max(5000).required(),
  rating: Joi.number().min(1).max(5).optional(),
  page: Joi.string().optional(),
});

/**
 * @route   POST /api/v1/feedback
 * @desc    Submit feedback
 * @access  Public (optional authentication)
 */
router.post('/', validate(feedbackSchema), submitFeedback);

/**
 * @route   GET /api/v1/feedback/my
 * @desc    Get user's feedback
 * @access  Private
 */
router.get('/my', authenticate, getUserFeedback);

/**
 * @route   GET /api/v1/feedback
 * @desc    Get all feedback (Admin only)
 * @access  Admin only
 */
router.get('/', authenticate, rbac('admin'), getAllFeedback);

/**
 * @route   GET /api/v1/feedback/stats
 * @desc    Get feedback statistics
 * @access  Admin only
 */
router.get('/stats', authenticate, rbac('admin'), getFeedbackStats);

/**
 * @route   PUT /api/v1/feedback/:id/status
 * @desc    Update feedback status
 * @access  Admin only
 */
router.put('/:id/status', authenticate, rbac('admin'), updateFeedbackStatus);

export default router;

