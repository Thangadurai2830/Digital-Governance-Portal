import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { MetricsService } from '../services/metricsService';

/**
 * Get all success metrics
 */
export const getMetrics = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const metrics = await MetricsService.getAllMetrics();
    const targets = await MetricsService.checkMetricsTargets();

    res.json({
      message: 'Metrics retrieved successfully',
      data: {
        metrics,
        targets,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'METRICS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve metrics',
      },
    });
  }
};

/**
 * Get technical metrics
 */
export const getTechnicalMetrics = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const metrics = await MetricsService.getTechnicalMetrics();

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
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'METRICS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve technical metrics',
      },
    });
  }
};

/**
 * Get business metrics
 */
export const getBusinessMetrics = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const metrics = await MetricsService.getBusinessMetrics();

    res.json({
      message: 'Business metrics retrieved successfully',
      data: {
        metrics,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'METRICS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve business metrics',
      },
    });
  }
};

/**
 * Get user metrics
 */
export const getUserMetrics = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const metrics = await MetricsService.getUserMetrics();

    res.json({
      message: 'User metrics retrieved successfully',
      data: {
        metrics,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'METRICS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve user metrics',
      },
    });
  }
};

