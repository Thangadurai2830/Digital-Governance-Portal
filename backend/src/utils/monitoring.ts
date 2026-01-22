import logger from '../config/logger';
import getRedisClient from '../config/redis';
import mongoose from 'mongoose';

/**
 * Health check with detailed system information
 */
export const getSystemHealth = async () => {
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
    if (mongoose.connection.readyState === 1) {
      if (mongoose.connection.db) {
        await mongoose.connection.db.admin().ping();
      }
      health.services.database = 'connected';
    } else {
      health.services.database = 'disconnected';
      health.status = 'degraded';
    }
  } catch (error) {
    health.services.database = 'error';
    health.status = 'unhealthy';
  }

  // Check Redis
  try {
    const redis = getRedisClient();
    if (redis) {
      await redis.ping();
      health.services.redis = 'connected';
    } else {
      health.services.redis = 'disabled';
      // Redis failure doesn't make system unhealthy, just degraded
      if (health.status === 'healthy') {
        health.status = 'degraded';
      }
    }
  } catch (error) {
    health.services.redis = 'disconnected';
    // Redis failure doesn't make system unhealthy, just degraded
    if (health.status === 'healthy') {
      health.status = 'degraded';
    }
  }

  return health;
};

/**
 * Log system metrics periodically
 */
export const logSystemMetrics = () => {
  const metrics = {
    memory: process.memoryUsage(),
    cpu: process.cpuUsage(),
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  };

  logger.info('System metrics', metrics);
};

// Log metrics every 5 minutes
if (process.env.NODE_ENV === 'production') {
  setInterval(logSystemMetrics, 5 * 60 * 1000);
}

