import { Router } from 'express';
import {
  getMetrics,
  getTechnicalMetrics,
  getBusinessMetrics,
  getUserMetrics,
} from '../controllers/metricsController';
import { authenticate } from '../middleware/auth';
import { rbac } from '../middleware/rbac';

const router = Router();

// All routes require admin access
router.use(authenticate);
router.use(rbac('admin'));

/**
 * @route   GET /api/v1/metrics
 * @desc    Get all success metrics
 * @access  Admin only
 */
router.get('/', getMetrics);

/**
 * @route   GET /api/v1/metrics/technical
 * @desc    Get technical metrics
 * @access  Admin only
 */
router.get('/technical', getTechnicalMetrics);

/**
 * @route   GET /api/v1/metrics/business
 * @desc    Get business metrics
 * @access  Admin only
 */
router.get('/business', getBusinessMetrics);

/**
 * @route   GET /api/v1/metrics/user
 * @desc    Get user metrics
 * @access  Admin only
 */
router.get('/user', getUserMetrics);

export default router;

