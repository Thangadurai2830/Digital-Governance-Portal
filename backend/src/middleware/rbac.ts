import { Response, NextFunction } from 'express';
import { UserRole } from '../types/models';
import { AuthRequest } from './auth';

/**
 * Role-based access control middleware
 */
export const requireRole = (...allowedRoles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: `Access denied. Required role: ${allowedRoles.join(' or ')}.`,
        },
      });
      return;
    }

    next();
  };
};

/**
 * Require citizen role
 */
export const requireCitizen = requireRole('citizen');

/**
 * Require department officer role
 */
export const requireDepartmentOfficer = requireRole('department_officer', 'admin');

/**
 * Require admin role
 */
export const requireAdmin = requireRole('admin');

/**
 * Require admin or system role
 */
export const requireAdminOrSystem = requireRole('admin', 'system');

/**
 * Check if user has specific role
 */
export const hasRole = (userRole: UserRole, requiredRole: UserRole | UserRole[]): boolean => {
  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(userRole);
  }
  return userRole === requiredRole;
};

/**
 * Check if user is admin
 */
export const isAdmin = (userRole: UserRole): boolean => {
  return userRole === 'admin';
};

/**
 * Check if user is department officer or admin
 */
export const isOfficerOrAdmin = (userRole: UserRole): boolean => {
  return userRole === 'department_officer' || userRole === 'admin';
};

/**
 * Alias for requireRole - for backward compatibility
 */
export const rbac = requireRole;

