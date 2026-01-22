import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import multer from 'multer';
export declare const upload: multer.Multer;
/**
 * Get user profile
 */
export declare const getProfile: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Update user profile
 */
export declare const updateProfile: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get user's verified documents
 */
export declare const getDocuments: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Upload document
 */
export declare const uploadDocument: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Delete document
 */
export declare const deleteDocument: (req: AuthRequest, res: Response) => Promise<void>;
