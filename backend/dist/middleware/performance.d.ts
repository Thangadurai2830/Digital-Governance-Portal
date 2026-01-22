import { Request, Response, NextFunction } from 'express';
/**
 * Performance monitoring middleware
 */
export declare const performanceMonitor: (req: Request, res: Response, next: NextFunction) => void;
