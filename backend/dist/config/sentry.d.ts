import { Express, Request, Response, NextFunction } from 'express';
/**
 * Initialize Sentry for error tracking
 */
export declare const initSentry: (_app: Express) => void;
/**
 * Error handler must be before other error handlers
 */
export declare const sentryErrorHandler: (err: Error, _req: Request, _res: Response, next: NextFunction) => void;
