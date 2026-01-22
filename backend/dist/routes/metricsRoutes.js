"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const metricsController_1 = require("../controllers/metricsController");
const auth_1 = require("../middleware/auth");
const rbac_1 = require("../middleware/rbac");
const router = (0, express_1.Router)();
// All routes require admin access
router.use(auth_1.authenticate);
router.use((0, rbac_1.rbac)('admin'));
/**
 * @route   GET /api/v1/metrics
 * @desc    Get all success metrics
 * @access  Admin only
 */
router.get('/', metricsController_1.getMetrics);
/**
 * @route   GET /api/v1/metrics/technical
 * @desc    Get technical metrics
 * @access  Admin only
 */
router.get('/technical', metricsController_1.getTechnicalMetrics);
/**
 * @route   GET /api/v1/metrics/business
 * @desc    Get business metrics
 * @access  Admin only
 */
router.get('/business', metricsController_1.getBusinessMetrics);
/**
 * @route   GET /api/v1/metrics/user
 * @desc    Get user metrics
 * @access  Admin only
 */
router.get('/user', metricsController_1.getUserMetrics);
exports.default = router;
//# sourceMappingURL=metricsRoutes.js.map