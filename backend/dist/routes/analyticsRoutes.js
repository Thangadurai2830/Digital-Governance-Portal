"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analyticsController_1 = require("../controllers/analyticsController");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const router = (0, express_1.Router)();
/**
 * @route   POST /api/v1/analytics/event
 * @desc    Track analytics event
 * @access  Public (but can include user ID if authenticated)
 */
router.post('/event', analyticsController_1.trackEvent);
/**
 * @route   POST /api/v1/analytics/dropoff
 * @desc    Track user drop-off point
 * @access  Public
 */
router.post('/dropoff', analyticsController_1.trackDropOff);
/**
 * @route   GET /api/v1/analytics/dashboard
 * @desc    Get analytics dashboard data
 * @access  Admin only
 */
router.get('/dashboard', auth_1.authenticate, (0, rbac_1.rbac)('admin'), analyticsController_1.getAnalyticsDashboard);
/**
 * @route   GET /api/v1/analytics/dropoff-analysis
 * @desc    Get drop-off analysis
 * @access  Admin only
 */
router.get('/dropoff-analysis', auth_1.authenticate, (0, rbac_1.rbac)('admin'), analyticsController_1.getDropOffAnalysis);
exports.default = router;
//# sourceMappingURL=analyticsRoutes.js.map