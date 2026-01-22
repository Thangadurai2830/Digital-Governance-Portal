import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
/**
 * Send OTP for registration
 */
export declare const sendRegistrationOTP: (req: Request, res: Response) => Promise<void>;
/**
 * Register a new user with OTP verification
 */
export declare const register: (req: Request, res: Response) => Promise<void>;
/**
 * Login user
 */
export declare const login: (req: Request, res: Response) => Promise<void>;
/**
 * Refresh access token
 */
export declare const refreshToken: (req: Request, res: Response) => Promise<void>;
/**
 * Get current user profile
 */
export declare const getProfile: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Logout user (invalidate refresh token)
 */
export declare const logout: (req: AuthRequest, res: Response) => Promise<void>;
/**
 * Send OTP for password reset
 */
export declare const forgotPassword: (req: Request, res: Response) => Promise<void>;
/**
 * Reset password with OTP
 */
export declare const resetPassword: (req: Request, res: Response) => Promise<void>;
