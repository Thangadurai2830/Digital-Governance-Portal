"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logSystemMetrics = exports.getSystemHealth = void 0;
const logger_1 = __importDefault(require("../config/logger"));
const redis_1 = __importDefault(require("../config/redis"));
const mongoose_1 = __importDefault(require("mongoose"));
/**
 * Health check with detailed system information
 */
const getSystemHealth = async () => {
    const health = {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        services: {
            database: 'unknown',
            redis: 'unknown',
        },
        memory: {
            used: Math.round((process.memoryUsage().heapUsed / 1024 / 1024) * 100) / 100,
            total: Math.round((process.memoryUsage().heapTotal / 1024 / 1024) * 100) / 100,
            external: Math.round((process.memoryUsage().external / 1024 / 1024) * 100) / 100,
        },
        cpu: {
            usage: process.cpuUsage(),
        },
    };
    // Check database
    try {
        if (mongoose_1.default.connection.readyState === 1) {
            if (mongoose_1.default.connection.db) {
                await mongoose_1.default.connection.db.admin().ping();
            }
            health.services.database = 'connected';
        }
        else {
            health.services.database = 'disconnected';
            health.status = 'degraded';
        }
    }
    catch (error) {
        health.services.database = 'error';
        health.status = 'unhealthy';
    }
    // Check Redis
    try {
        const redis = (0, redis_1.default)();
        await redis.ping();
        health.services.redis = 'connected';
    }
    catch (error) {
        health.services.redis = 'disconnected';
        // Redis failure doesn't make system unhealthy, just degraded
        if (health.status === 'healthy') {
            health.status = 'degraded';
        }
    }
    return health;
};
exports.getSystemHealth = getSystemHealth;
/**
 * Log system metrics periodically
 */
const logSystemMetrics = () => {
    const metrics = {
        memory: process.memoryUsage(),
        cpu: process.cpuUsage(),
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    };
    logger_1.default.info('System metrics', metrics);
};
exports.logSystemMetrics = logSystemMetrics;
// Log metrics every 5 minutes
if (process.env.NODE_ENV === 'production') {
    setInterval(exports.logSystemMetrics, 5 * 60 * 1000);
}
//# sourceMappingURL=monitoring.js.map