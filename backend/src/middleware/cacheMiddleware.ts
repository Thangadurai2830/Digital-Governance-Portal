import { Request, Response, NextFunction } from 'express';
import { cacheService } from '../services/cacheService';

/**
 * Cache middleware for GET requests
 * @param ttlSeconds Time to live in seconds
 */
export const cacheMiddleware = (ttlSeconds: number = 300) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    const cacheKey = `cache:${req.originalUrl}:${JSON.stringify(req.query)}`;

    try {
      // Try to get from cache
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        res.setHeader('X-Cache', 'HIT');
        return res.json(cached);
      }

      // Override res.json to cache the response
      const originalJson = res.json.bind(res);
      res.json = function (body: any) {
        // Cache the response
        cacheService.set(cacheKey, body, ttlSeconds).catch((err) => {
          console.error('Cache set error:', err);
        });
        res.setHeader('X-Cache', 'MISS');
        return originalJson(body);
      };

      next();
    } catch (error) {
      // If caching fails, continue without cache
      next();
    }
  };
};

