"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rbac = exports.isOfficerOrAdmin = exports.isAdmin = exports.hasRole = exports.requireAdminOrSystem = exports.requireAdmin = exports.requireDepartmentOfficer = exports.requireCitizen = exports.requireRole = void 0;
/**
 * Role-based access control middleware
 */
const requireRole = (...allowedRoles) => {
    return (req, res, next) => {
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
exports.requireRole = requireRole;
/**
 * Require citizen role
 */
exports.requireCitizen = (0, exports.requireRole)('citizen');
/**
 * Require department officer role
 */
exports.requireDepartmentOfficer = (0, exports.requireRole)('department_officer', 'admin');
/**
 * Require admin role
 */
exports.requireAdmin = (0, exports.requireRole)('admin');
/**
 * Require admin or system role
 */
exports.requireAdminOrSystem = (0, exports.requireRole)('admin', 'system');
/**
 * Check if user has specific role
 */
const hasRole = (userRole, requiredRole) => {
    if (Array.isArray(requiredRole)) {
        return requiredRole.includes(userRole);
    }
    return userRole === requiredRole;
};
exports.hasRole = hasRole;
/**
 * Check if user is admin
 */
const isAdmin = (userRole) => {
    return userRole === 'admin';
};
exports.isAdmin = isAdmin;
/**
 * Check if user is department officer or admin
 */
const isOfficerOrAdmin = (userRole) => {
    return userRole === 'department_officer' || userRole === 'admin';
};
exports.isOfficerOrAdmin = isOfficerOrAdmin;
/**
 * Alias for requireRole - for backward compatibility
 */
exports.rbac = exports.requireRole;
//# sourceMappingURL=rbac.js.map