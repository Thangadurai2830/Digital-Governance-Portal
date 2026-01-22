import { Request, Response } from 'express';
/**
 * Get all available services
 */
export declare const getAllServices: (req: Request, res: Response) => Promise<void>;
/**
 * Get service by ID with requirements
 */
export declare const getServiceById: (req: Request, res: Response) => Promise<void>;
/**
 * Get dynamic application form schema for a service
 */
export declare const getApplicationFormSchema: (req: Request, res: Response) => Promise<void>;
