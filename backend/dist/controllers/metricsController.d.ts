import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Get all success metrics
 */
export declare const getMetrics: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get technical metrics
 */
export declare const getTechnicalMetrics: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get business metrics
 */
export declare const getBusinessMetrics: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get user metrics
 */
export declare const getUserMetrics: (req: AuthRequest, res: Response) => Promise<void>;
