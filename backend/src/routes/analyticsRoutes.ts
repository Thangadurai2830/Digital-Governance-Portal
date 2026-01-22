import { Router } from 'express';
import {
  trackEvent,
  trackDropOff,
  getAnalyticsDashboard,
  getDropOffAnalysis,
} from '../controllers/analyticsController';
import { authenticate } from '../middleware/auth';
import { rbac } from '../middleware/rbac';

const router = Router();

/**
 * @route   POST /api/v1/analytics/event
 * @desc    Track analytics event
 * @access  Public (but can include user ID if authenticated)
 */
router.post('/event', trackEvent);

/**
 * @route   POST /api/v1/analytics/dropoff
 * @desc    Track user drop-off point
 * @access  Public
 */
router.post('/dropoff', trackDropOff);

/**
 * @route   GET /api/v1/analytics/dashboard
 * @desc    Get analytics dashboard data
 * @access  Admin only
 */
router.get('/dashboard', authenticate, rbac('admin'), getAnalyticsDashboard);

/**
 * @route   GET /api/v1/analytics/dropoff-analysis
 * @desc    Get drop-off analysis
 * @access  Admin only
 */
router.get('/dropoff-analysis', authenticate, rbac('admin'), getDropOffAnalysis);

export default router;

