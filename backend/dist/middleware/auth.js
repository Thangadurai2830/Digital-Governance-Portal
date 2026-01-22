"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.optionalAuth = exports.authenticate = void 0;
const jwt_1 = require("../utils/jwt");
const User_1 = __importDefault(require("../models/User"));
/**
 * Authentication middleware - verifies JWT token
 */
const authenticate = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'No token provided. Please provide a valid authentication token.',
                },
            });
            return;
        }
        // Extract token
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix
        // Verify token
        const decoded = (0, jwt_1.verifyAccessToken)(token);
        // Check if user exists and is active
        const user = await User_1.default.findById(decoded.userId).select('isActive role email citizenId');
        if (!user) {
            res.status(401).json({
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User associated with token not found.',
                },
            });
            return;
        }
        if (!user.isActive) {
            res.status(403).json({
                error: {
                    code: 'ACCOUNT_DISABLED',
                    message: 'Your account has been disabled. Please contact support.',
                },
            });
            return;
        }
        // Attach user info to request
        req.user = {
            ...decoded,
            _id: user._id.toString(),
        };
        next();
    }
    catch (error) {
        res.status(401).json({
            error: {
                code: 'INVALID_TOKEN',
                message: error instanceof Error ? error.message : 'Invalid or expired token.',
            },
        });
    }
};
exports.authenticate = authenticate;
/**
 * Optional authentication - doesn't fail if no token
 */
const optionalAuth = async (req, _res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            const decoded = (0, jwt_1.verifyAccessToken)(token);
            const user = await User_1.default.findById(decoded.userId).select('isActive role email citizenId');
            if (user && user.isActive) {
                req.user = {
                    ...decoded,
                    _id: user._id.toString(),
                };
            }
        }
        next();
    }
    catch (error) {
        // Continue without authentication
        next();
    }
};
exports.optionalAuth = optionalAuth;
//# sourceMappingURL=auth.js.map