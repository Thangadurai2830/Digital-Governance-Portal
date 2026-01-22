"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserMetrics = exports.getBusinessMetrics = exports.getTechnicalMetrics = exports.getMetrics = void 0;
const metricsService_1 = require("../services/metricsService");
/**
 * Get all success metrics
 */
const getMetrics = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const metrics = await metricsService_1.MetricsService.getAllMetrics();
        const targets = await metricsService_1.MetricsService.checkMetricsTargets();
        res.json({
            message: 'Metrics retrieved successfully',
            data: {
                metrics,
                targets,
                timestamp: new Date().toISOString(),
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'METRICS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve metrics',
            },
        });
    }
};
exports.getMetrics = getMetrics;
/**
 * Get technical metrics
 */
const getTechnicalMetrics = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const metrics = await metricsService_1.MetricsService.getTechnicalMetrics();
        res.json({
            message: 'Technical metrics retrieved successfully',
            data: {
                metrics,
                targets: {
                    apiResponseTime: 200,
                    pageLoadTime: 3000,
                    uptime: 99.9,
                    errorRate: 0.1,
                },
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'METRICS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve technical metrics',
            },
        });
    }
};
exports.getTechnicalMetrics = getTechnicalMetrics;
/**
 * Get business metrics
 */
const getBusinessMetrics = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const metrics = await metricsService_1.MetricsService.getBusinessMetrics();
        res.json({
            message: 'Business metrics retrieved successfully',
            data: {
                metrics,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'METRICS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve business metrics',
            },
        });
    }
};
exports.getBusinessMetrics = getBusinessMetrics;
/**
 * Get user metrics
 */
const getUserMetrics = async (req, res) => {
    try {
        if (!req.user || req.user.role !== 'admin') {
            res.status(403).json({
                error: {
                    code: 'FORBIDDEN',
                    message: 'Admin access required',
                },
            });
            return;
        }
        const metrics = await metricsService_1.MetricsService.getUserMetrics();
        res.json({
            message: 'User metrics retrieved successfully',
            data: {
                metrics,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'METRICS_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve user metrics',
            },
        });
    }
};
exports.getUserMetrics = getUserMetrics;
//# sourceMappingURL=metricsController.js.map