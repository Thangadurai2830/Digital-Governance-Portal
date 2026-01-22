import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Initiate document verification
 */
export declare const initiateVerification: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Extract data from uploaded document using OCR (basic structure)
 * Note: In production, integrate with actual OCR service like Tesseract, Google Vision API, etc.
 */
export declare const extractDocumentData: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Get application form templates
 */
export declare const getFormTemplates: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Download application form template
 */
export declare const downloadTemplate: (req: AuthRequest, res: Response) => Promise<void>;
