import { Request, Response, NextFunction } from 'express';
/**
 * Middleware to track application abandonment
 */
export declare const trackAbandonment: (req: Request, res: Response, next: NextFunction) => void;
