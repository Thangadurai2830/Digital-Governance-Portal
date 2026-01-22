import { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';
import { MetricsService } from '../services/metricsService';

/**
 * Performance monitoring middleware
 */
export const performanceMonitor = (req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now();

  // Override res.end to capture response time
  const originalEnd = res.end.bind(res);
  res.end = function (chunk?: any, encoding?: any): Response {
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
      MetricsService.trackApiResponseTime(req.path, duration);
    }

    // Log slow requests
    if (duration > 1000) {
      logger.warn('Slow request detected', logData);
    } else {
      logger.info('Request processed', logData);
    }

    // Add performance header
    res.setHeader('X-Response-Time', `${duration}ms`);

    return originalEnd(chunk, encoding) as Response;
  } as any;

  next();
};

