import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Track analytics event
 */
export declare const trackEvent: (req: Request, res: Response) => Promise<void>;
/**
 * Track drop-off point
 */
export declare const trackDropOff: (req: Request, res: Response) => Promise<void>;
/**
 * Get analytics dashboard data
 */
export declare const getAnalyticsDashboard: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get drop-off analysis
 */
export declare const getDropOffAnalysis: (req: AuthRequest, res: Response) => Promise<void>;
