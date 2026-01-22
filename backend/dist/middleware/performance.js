"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.performanceMonitor = void 0;
const logger_1 = __importDefault(require("../config/logger"));
const metricsService_1 = require("../services/metricsService");
/**
 * Performance monitoring middleware
 */
const performanceMonitor = (req, res, next) => {
    const startTime = Date.now();
    // Override res.end to capture response time
    const originalEnd = res.end.bind(res);
    res.end = function (chunk, encoding) {
        const duration = Date.now() - startTime;
        const logData = {
            method: req.method,
            path: req.path,
            statusCode: res.statusCode,
            duration: `${duration}ms`,
            ip: req.ip,
        };
        // Track API response time for metrics
        if (req.path.startsWith('/api/')) {
            metricsService_1.MetricsService.trackApiResponseTime(req.path, duration);
        }
        // Log slow requests
        if (duration > 1000) {
            logger_1.default.warn('Slow request detected', logData);
        }
        else {
            logger_1.default.info('Request processed', logData);
        }
        // Add performance header
        res.setHeader('X-Response-Time', `${duration}ms`);
        return originalEnd(chunk, encoding);
    };
    next();
};
exports.performanceMonitor = performanceMonitor;
//# sourceMappingURL=performance.js.map