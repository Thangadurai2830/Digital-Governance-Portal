import { Response, NextFunction } from 'express';
import { UserRole } from '../types/models';
import { AuthRequest } from './auth';
/**
 * Role-based access control middleware
 */
export declare const requireRole: (...allowedRoles: UserRole[]) => (req: AuthRequest, res: Response, next: NextFunction) => void;
/**
 * Require citizen role
 */
export declare const requireCitizen: (req: AuthRequest, res: Response, next: NextFunction) => void;
/**
 * Require department officer role
 */
export declare const requireDepartmentOfficer: (req: AuthRequest, res: Response, next: NextFunction) => void;
/**
 * Require admin role
 */
export declare const requireAdmin: (req: AuthRequest, res: Response, next: NextFunction) => void;
/**
 * Require admin or system role
 */
export declare const requireAdminOrSystem: (req: AuthRequest, res: Response, next: NextFunction) => void;
/**
 * Check if user has specific role
 */
export declare const hasRole: (userRole: UserRole, requiredRole: UserRole | UserRole[]) => boolean;
/**
 * Check if user is admin
 */
export declare const isAdmin: (userRole: UserRole) => boolean;
/**
 * Check if user is department officer or admin
 */
export declare const isOfficerOrAdmin: (userRole: UserRole) => boolean;
/**
 * Alias for requireRole - for backward compatibility
 */
export declare const rbac: (...allowedRoles: UserRole[]) => (req: AuthRequest, res: Response, next: NextFunction) => void;
