import { Request, Response, NextFunction } from 'express';
/**
 * Cache middleware for GET requests
 * @param ttlSeconds Time to live in seconds
 */
export declare const cacheMiddleware: (ttlSeconds?: number) => (req: Request, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
