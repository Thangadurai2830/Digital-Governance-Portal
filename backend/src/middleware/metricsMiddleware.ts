import { Request, Response, NextFunction } from 'express';
import { MetricsService } from '../services/metricsService';

/**
 * Middleware to track application abandonment
 */
export const trackAbandonment = (req: Request, res: Response, next: NextFunction) => {
  // Track if user leaves application form without submitting
  const originalEnd = res.end.bind(res);
  res.end = function (chunk?: any, encoding?: any): Response {
    // If this is an application form page and user navigates away
    if (req.path.includes('/apply/') && res.statusCode === 200) {
      // This would be tracked on frontend, but we can track here too
      const serviceId = req.params.serviceId;
      if (serviceId) {
        MetricsService.trackApplicationAbandonment('form_fill', serviceId).catch(console.error);
      }
    }
    return originalEnd(chunk, encoding) as Response;
  } as any;
  next();
};

