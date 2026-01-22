import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Create a new application
 */
export declare const createApplication: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get user's applications
 */
export declare const getUserApplications: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get application by ID
 */
export declare const getApplicationById: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Submit application for processing
 */
export declare const submitApplication: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Attach documents to application
 */
export declare const attachDocuments: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get application status
 */
export declare const getApplicationStatus: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Initiate payment for application
 */
export declare const initiatePayment: (req: AuthRequest, res: Response) => Promise<void>;
