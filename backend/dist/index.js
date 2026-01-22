"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const database_1 = __importDefault(require("./config/database"));
const redis_1 = require("./config/redis");
const logger_1 = __importDefault(require("./config/logger"));
// Temporarily disabled - has compilation errors
// import { initSentry, sentryErrorHandler } from './config/sentry';
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const serviceRoutes_1 = __importDefault(require("./routes/serviceRoutes"));
const applicationRoutes_1 = __importDefault(require("./routes/applicationRoutes"));
const documentRoutes_1 = __importDefault(require("./routes/documentRoutes"));
// Temporarily disabled - has compilation errors
// import workflowRoutes from './routes/workflowRoutes';
// Temporarily disabled routes with compilation errors
// import analyticsRoutes from './routes/analyticsRoutes';
// import feedbackRoutes from './routes/feedbackRoutes';
// import metricsRoutes from './routes/metricsRoutes';
const scheduler_1 = require("./utils/scheduler");
const security_1 = require("./middleware/security");
const performance_1 = require("./middleware/performance");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
const API_VERSION = process.env.API_VERSION || 'v1';
// Initialize Sentry (must be before other middleware)
// Temporarily disabled - has compilation errors
// initSentry(app);
// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);
// Performance monitoring (must be early)
app.use(performance_1.performanceMonitor);
// Security middleware (must be first)
app.use(security_1.securityHeaders);
// CORS configuration
const getCorsOrigin = () => {
    if (process.env.CORS_ORIGIN) {
        const origins = process.env.CORS_ORIGIN.split(',').map(origin => origin.trim());
        return origins.length === 1 ? origins[0] : origins;
    }
    // Default to allow common development origins
    return ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'];
};
app.use((0, cors_1.default)({
    origin: getCorsOrigin(),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Authorization'],
}));
// Body parsing
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
// Input sanitization (must be before routes)
app.use(...security_1.inputSanitization);
// Rate limiting for all API routes
app.use(`/api/${API_VERSION}`, security_1.apiLimiter);
// Serve static files (uploaded documents)
app.use('/uploads', express_1.default.static(path_1.default.join(__dirname, '../uploads')));
// Health check endpoint
app.get('/health', async (_req, res) => {
    const { getSystemHealth } = require('./utils/monitoring');
    const health = await getSystemHealth();
    const statusCode = health.status === 'healthy' ? 200 : health.status === 'degraded' ? 200 : 503;
    res.status(statusCode).json(health);
});
// API routes
app.use(`/api/${API_VERSION}/auth`, authRoutes_1.default);
app.use(`/api/${API_VERSION}/users`, userRoutes_1.default);
app.use(`/api/${API_VERSION}/services`, serviceRoutes_1.default);
app.use(`/api/${API_VERSION}/applications`, applicationRoutes_1.default);
app.use(`/api/${API_VERSION}/documents`, documentRoutes_1.default);
// Temporarily disabled routes with compilation errors
// app.use(`/api/${API_VERSION}/workflow`, workflowRoutes);
// app.use(`/api/${API_VERSION}/analytics`, analyticsRoutes);
// app.use(`/api/${API_VERSION}/feedback`, feedbackRoutes);
// app.use(`/api/${API_VERSION}/metrics`, metricsRoutes);
// Sentry error handler (must be before other error handlers)
// Temporarily disabled - has compilation errors
// app.use(sentryErrorHandler);
// Error handling middleware
app.use((err, _req, res, _next) => {
    logger_1.default.error('Unhandled error:', {
        error: err.message,
        stack: err.stack,
    });
    // Send to Sentry
    // Temporarily disabled - has compilation errors
    // if (process.env.SENTRY_DSN) {
    //   const Sentry = require('@sentry/node');
    //   Sentry.captureException(err);
    // }
    res.status(500).json({
        error: {
            code: 'INTERNAL_SERVER_ERROR',
            message: process.env.NODE_ENV === 'production'
                ? 'Internal server error'
                : err.message,
        },
    });
});
// 404 handler
app.use((_req, res) => {
    res.status(404).json({
        error: {
            code: 'NOT_FOUND',
            message: 'Route not found',
        },
    });
});
// Start server
async function startServer() {
    try {
        // Connect to database
        await (0, database_1.default)();
        logger_1.default.info('Database connected');
        // Connect to Redis
        try {
            (0, redis_1.getRedisClient)();
            logger_1.default.info('Redis connected');
        }
        catch (error) {
            logger_1.default.warn('Redis connection failed, continuing without cache:', error);
        }
        // Initialize scheduled tasks
        (0, scheduler_1.initializeSchedulers)();
        logger_1.default.info('Schedulers initialized');
        // Start Express server
        app.listen(PORT, () => {
            logger_1.default.info(`🚀 Server running on port ${PORT}`, {
                environment: process.env.NODE_ENV || 'development',
                port: PORT,
                apiVersion: API_VERSION,
            });
            console.log(`🚀 Server running on port ${PORT}`);
            console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
            console.log(`🔗 Health check: http://localhost:${PORT}/health`);
            console.log(`🔐 Auth API: http://localhost:${PORT}/api/${API_VERSION}/auth`);
            console.log(`👤 User API: http://localhost:${PORT}/api/${API_VERSION}/users`);
            console.log(`📋 Services API: http://localhost:${PORT}/api/${API_VERSION}/services`);
            console.log(`📝 Applications API: http://localhost:${PORT}/api/${API_VERSION}/applications`);
            console.log(`📄 Documents API: http://localhost:${PORT}/api/${API_VERSION}/documents`);
            console.log(`⚙️  Workflow API: http://localhost:${PORT}/api/${API_VERSION}/workflow`);
        });
    }
    catch (error) {
        logger_1.default.error('Failed to start server:', error);
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}
// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    logger_1.default.error('Unhandled Rejection:', err);
    console.error('Unhandled Rejection:', err);
    // Temporarily disabled - has compilation errors
    // if (process.env.SENTRY_DSN) {
    //   const Sentry = require('@sentry/node');
    //   Sentry.captureException(err);
    // }
    process.exit(1);
});
// Graceful shutdown
process.on('SIGTERM', async () => {
    logger_1.default.info('SIGTERM received, shutting down gracefully...');
    await (0, redis_1.closeRedisConnection)();
    process.exit(0);
});
process.on('SIGINT', async () => {
    logger_1.default.info('SIGINT received, shutting down gracefully...');
    await (0, redis_1.closeRedisConnection)();
    process.exit(0);
});
// Start the application
startServer();
//# sourceMappingURL=index.js.map