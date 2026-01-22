import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import connectDatabase from './config/database';
import { getRedisClient, closeRedisConnection } from './config/redis';
import logger from './config/logger';
// Temporarily disabled - has compilation errors
// import { initSentry, sentryErrorHandler } from './config/sentry';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import serviceRoutes from './routes/serviceRoutes';
import applicationRoutes from './routes/applicationRoutes';
import documentRoutes from './routes/documentRoutes';
// Temporarily disabled - has compilation errors
// import workflowRoutes from './routes/workflowRoutes';
// Temporarily disabled routes with compilation errors
// import analyticsRoutes from './routes/analyticsRoutes';
// import feedbackRoutes from './routes/feedbackRoutes';
// import metricsRoutes from './routes/metricsRoutes';
import { initializeSchedulers } from './utils/scheduler';
import {
  securityHeaders,
  apiLimiter,
  inputSanitization,
} from './middleware/security';
import { performanceMonitor } from './middleware/performance';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const API_VERSION = process.env.API_VERSION || 'v1';

// Initialize Sentry (must be before other middleware)
// Temporarily disabled - has compilation errors
// initSentry(app);

// Trust proxy (for rate limiting behind reverse proxy)
app.set('trust proxy', 1);

// Performance monitoring (must be early)
app.use(performanceMonitor);

// Security middleware (must be first)
app.use(securityHeaders);

// CORS configuration
const getCorsOrigin = (): string | string[] => {
  if (process.env.CORS_ORIGIN) {
    const origins = process.env.CORS_ORIGIN.split(',').map(origin => origin.trim());
    return origins.length === 1 ? origins[0] : origins;
  }
  // Default to allow common development origins
  return ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:3000'];
};

app.use(
  cors({
    origin: getCorsOrigin(),
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    exposedHeaders: ['Authorization'],
  })
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Input sanitization (must be before routes)
app.use(...inputSanitization);

// Rate limiting for all API routes
app.use(`/api/${API_VERSION}`, apiLimiter);

// Serve static files (uploaded documents)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health check endpoint
app.get('/health', async (_req, res) => {
  const { getSystemHealth } = require('./utils/monitoring');
  const health = await getSystemHealth();
  const statusCode = health.status === 'healthy' ? 200 : health.status === 'degraded' ? 200 : 503;
  res.status(statusCode).json(health);
});

// API routes
app.use(`/api/${API_VERSION}/auth`, authRoutes);
app.use(`/api/${API_VERSION}/users`, userRoutes);
app.use(`/api/${API_VERSION}/services`, serviceRoutes);
app.use(`/api/${API_VERSION}/applications`, applicationRoutes);
app.use(`/api/${API_VERSION}/documents`, documentRoutes);
// Temporarily disabled routes with compilation errors
// app.use(`/api/${API_VERSION}/workflow`, workflowRoutes);
// app.use(`/api/${API_VERSION}/analytics`, analyticsRoutes);
// app.use(`/api/${API_VERSION}/feedback`, feedbackRoutes);
// app.use(`/api/${API_VERSION}/metrics`, metricsRoutes);

// Sentry error handler (must be before other error handlers)
// Temporarily disabled - has compilation errors
// app.use(sentryErrorHandler);

// Error handling middleware
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error('Unhandled error:', {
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
    await connectDatabase();
    logger.info('Database connected');

    // Connect to Redis
    try {
      getRedisClient();
      logger.info('Redis connected');
    } catch (error) {
      logger.warn('Redis connection failed, continuing without cache:', error);
    }

    // Initialize scheduled tasks
    initializeSchedulers();
    logger.info('Schedulers initialized');

    // Start Express server
    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`, {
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
  } catch (error) {
    logger.error('Failed to start server:', error);
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  logger.error('Unhandled Rejection:', err);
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
  logger.info('SIGTERM received, shutting down gracefully...');
  await closeRedisConnection();
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully...');
  await closeRedisConnection();
  process.exit(0);
});

// Start the application
startServer();

