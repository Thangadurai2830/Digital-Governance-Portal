import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Submit feedback
 */
export declare const submitFeedback: (req: Request, res: Response) => Promise<void>;
/**
 * Get user's feedback
 */
export declare const getUserFeedback: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get all feedback (Admin only)
 */
export declare const getAllFeedback: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Update feedback status (Admin only)
 */
export declare const updateFeedbackStatus: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get feedback statistics
 */
export declare const getFeedbackStats: (req: AuthRequest, res: Response) => Promise<void>;
