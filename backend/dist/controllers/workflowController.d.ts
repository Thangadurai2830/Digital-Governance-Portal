import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Process application through workflow (system/admin only)
 */
export declare const processApplication: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Complete workflow step (department officer only)
 */
export declare const completeWorkflowStep: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get audit trail for application
 */
export declare const getApplicationAuditTrail: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Check SLA status for application
 */
export declare const getSLAStatus: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Manually trigger SLA check (admin only)
 */
export declare const triggerSLACheck: (req: AuthRequest, res: Response) => Promise<void>;
