"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.logout = exports.getProfile = exports.refreshToken = exports.login = exports.register = exports.sendRegistrationOTP = void 0;
const User_1 = __importDefault(require("../models/User"));
const jwt_1 = require("../utils/jwt");
const otpService_1 = require("../services/otpService");
const auditService_1 = require("../services/auditService");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
/**
 * Send OTP for registration
 */
const sendRegistrationOTP = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Email is required.',
                },
            });
            return;
        }
        // Check if user already exists
        const existingUser = await User_1.default.findOne({ email });
        if (existingUser) {
            res.status(409).json({
                error: {
                    code: 'USER_EXISTS',
                    message: 'User with this email already exists.',
                },
            });
            return;
        }
        // Create and send OTP
        await (0, otpService_1.createAndSendOTP)(email, 'registration');
        res.json({
            message: 'OTP sent successfully to your email',
            data: {
                email,
                expiresIn: 600, // 10 minutes in seconds
            },
        });
    }
    catch (error) {
        console.error('Send OTP error:', error);
        res.status(500).json({
            error: {
                code: 'OTP_SEND_ERROR',
                message: error instanceof Error ? error.message : 'Failed to send OTP.',
            },
        });
    }
};
exports.sendRegistrationOTP = sendRegistrationOTP;
/**
 * Register a new user with OTP verification
 */
const register = async (req, res) => {
    try {
        const { citizenId, aadhaarNumber, email, password, profile, otp, role = 'citizen', // Default to citizen
         } = req.body;
        // Validate required fields
        if (!citizenId || !aadhaarNumber || !email || !password || !profile || !otp) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'All required fields including OTP must be provided.',
                    details: {
                        required: ['citizenId', 'aadhaarNumber', 'email', 'password', 'profile', 'otp'],
                    },
                },
            });
            return;
        }
        // Verify OTP
        const isOTPValid = await (0, otpService_1.verifyOTP)(email, otp, 'registration');
        if (!isOTPValid) {
            res.status(400).json({
                error: {
                    code: 'INVALID_OTP',
                    message: 'Invalid or expired OTP. Please request a new one.',
                },
            });
            return;
        }
        // Check if user already exists
        const existingUser = await User_1.default.findOne({
            $or: [{ email }, { citizenId }, { aadhaarNumber }],
        });
        if (existingUser) {
            res.status(409).json({
                error: {
                    code: 'USER_EXISTS',
                    message: 'User with this email, citizen ID, or Aadhaar number already exists.',
                },
            });
            return;
        }
        // Validate role (only allow citizen registration via this endpoint)
        const allowedRoles = ['citizen'];
        if (role && !allowedRoles.includes(role)) {
            res.status(403).json({
                error: {
                    code: 'INVALID_ROLE',
                    message: 'Only citizen registration is allowed through this endpoint.',
                },
            });
            return;
        }
        // Create new user
        const user = new User_1.default({
            citizenId,
            aadhaarNumber,
            email,
            password,
            role: role || 'citizen',
            profile: {
                ...profile,
                email, // Ensure email matches
            },
        });
        await user.save();
        // Generate tokens
        const tokens = (0, jwt_1.generateTokens)({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
            citizenId: user.citizenId,
        });
        // Save refresh token
        user.refreshToken = tokens.refreshToken;
        await user.save();
        // Remove password from response
        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.refreshToken;
        res.status(201).json({
            message: 'User registered successfully',
            data: {
                user: userResponse,
                tokens,
            },
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            error: {
                code: 'REGISTRATION_ERROR',
                message: error instanceof Error ? error.message : 'Failed to register user.',
            },
        });
    }
};
exports.register = register;
/**
 * Login user
 */
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Validate input
        if (!email || !password) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Email and password are required.',
                },
            });
            return;
        }
        // Find user and include password
        const user = await User_1.default.findOne({ email }).select('+password +refreshToken');
        if (!user) {
            // Log failed login attempt
            await auditService_1.auditService.logLoginAttempt(req, null, 'failure', 'User not found');
            res.status(401).json({
                error: {
                    code: 'INVALID_CREDENTIALS',
                    message: 'Invalid email or password.',
                },
            });
            return;
        }
        // Check if account is active
        if (!user.isActive) {
            // Log failed login attempt
            await auditService_1.auditService.logLoginAttempt(req, user._id.toString(), 'failure', 'Account disabled');
            res.status(403).json({
                error: {
                    code: 'ACCOUNT_DISABLED',
                    message: 'Your account has been disabled. Please contact support.',
                },
            });
            return;
        }
        // Verify password
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            // Log failed login attempt
            await auditService_1.auditService.logLoginAttempt(req, user._id.toString(), 'failure', 'Invalid password');
            res.status(401).json({
                error: {
                    code: 'INVALID_CREDENTIALS',
                    message: 'Invalid email or password.',
                },
            });
            return;
        }
        // Generate tokens
        const tokens = (0, jwt_1.generateTokens)({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
            citizenId: user.citizenId,
        });
        // Update last login and refresh token
        user.lastLogin = new Date();
        user.refreshToken = tokens.refreshToken;
        await user.save();
        // Remove sensitive data from response
        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.refreshToken;
        // Log successful login
        await auditService_1.auditService.logLoginAttempt(req, user._id.toString(), 'success');
        res.json({
            message: 'Login successful',
            data: {
                user: userResponse,
                tokens,
            },
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            error: {
                code: 'LOGIN_ERROR',
                message: error instanceof Error ? error.message : 'Failed to login.',
            },
        });
    }
};
exports.login = login;
/**
 * Refresh access token
 */
const refreshToken = async (req, res) => {
    try {
        const { refreshToken: token } = req.body;
        if (!token) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Refresh token is required.',
                },
            });
            return;
        }
        // Verify refresh token
        const decoded = (0, jwt_1.verifyRefreshToken)(token);
        // Find user
        const user = await User_1.default.findById(decoded.userId).select('+refreshToken');
        if (!user) {
            res.status(401).json({
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found.',
                },
            });
            return;
        }
        // Verify stored refresh token matches
        if (user.refreshToken !== token) {
            res.status(401).json({
                error: {
                    code: 'INVALID_TOKEN',
                    message: 'Invalid refresh token.',
                },
            });
            return;
        }
        // Check if account is active
        if (!user.isActive) {
            res.status(403).json({
                error: {
                    code: 'ACCOUNT_DISABLED',
                    message: 'Your account has been disabled.',
                },
            });
            return;
        }
        // Generate new tokens
        const tokens = (0, jwt_1.generateTokens)({
            userId: user._id.toString(),
            email: user.email,
            role: user.role,
            citizenId: user.citizenId,
        });
        // Update refresh token
        user.refreshToken = tokens.refreshToken;
        await user.save();
        res.json({
            message: 'Token refreshed successfully',
            data: {
                tokens,
            },
        });
    }
    catch (error) {
        res.status(401).json({
            error: {
                code: 'TOKEN_REFRESH_ERROR',
                message: error instanceof Error ? error.message : 'Failed to refresh token.',
            },
        });
    }
};
exports.refreshToken = refreshToken;
/**
 * Get current user profile
 */
const getProfile = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const user = await User_1.default.findById(req.user.userId);
        if (!user) {
            res.status(404).json({
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found.',
                },
            });
            return;
        }
        // Remove sensitive data
        const userResponse = user.toObject();
        delete userResponse.password;
        delete userResponse.refreshToken;
        res.json({
            message: 'Profile retrieved successfully',
            data: {
                user: userResponse,
            },
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'PROFILE_ERROR',
                message: error instanceof Error ? error.message : 'Failed to retrieve profile.',
            },
        });
    }
};
exports.getProfile = getProfile;
/**
 * Logout user (invalidate refresh token)
 */
const logout = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required.',
                },
            });
            return;
        }
        const user = await User_1.default.findById(req.user.userId);
        if (user) {
            user.refreshToken = undefined;
            await user.save();
            // Log logout
            await auditService_1.auditService.logLogout(req, req.user.userId);
        }
        res.json({
            message: 'Logout successful',
        });
    }
    catch (error) {
        res.status(500).json({
            error: {
                code: 'LOGOUT_ERROR',
                message: error instanceof Error ? error.message : 'Failed to logout.',
            },
        });
    }
};
exports.logout = logout;
/**
 * Send OTP for password reset
 */
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Email is required.',
                },
            });
            return;
        }
        // Check if user exists
        const user = await User_1.default.findOne({ email });
        if (!user) {
            // Don't reveal if user exists for security
            res.json({
                message: 'If an account exists with this email, a password reset OTP has been sent.',
            });
            return;
        }
        // Create and send OTP
        await (0, otpService_1.createAndSendOTP)(email, 'password_reset');
        res.json({
            message: 'Password reset OTP sent successfully to your email',
            data: {
                email,
                expiresIn: 600, // 10 minutes in seconds
            },
        });
    }
    catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({
            error: {
                code: 'FORGOT_PASSWORD_ERROR',
                message: error instanceof Error ? error.message : 'Failed to process password reset request.',
            },
        });
    }
};
exports.forgotPassword = forgotPassword;
/**
 * Reset password with OTP
 */
const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Email, OTP, and new password are required.',
                },
            });
            return;
        }
        if (newPassword.length < 6) {
            res.status(400).json({
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Password must be at least 6 characters long.',
                },
            });
            return;
        }
        // Verify OTP
        const isOTPValid = await (0, otpService_1.verifyOTP)(email, otp, 'password_reset');
        if (!isOTPValid) {
            res.status(400).json({
                error: {
                    code: 'INVALID_OTP',
                    message: 'Invalid or expired OTP. Please request a new one.',
                },
            });
            return;
        }
        // Find user
        const user = await User_1.default.findOne({ email }).select('+password');
        if (!user) {
            res.status(404).json({
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found.',
                },
            });
            return;
        }
        // Update password
        const salt = await bcryptjs_1.default.genSalt(12);
        user.password = await bcryptjs_1.default.hash(newPassword, salt);
        await user.save();
        res.json({
            message: 'Password reset successfully',
        });
    }
    catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({
            error: {
                code: 'RESET_PASSWORD_ERROR',
                message: error instanceof Error ? error.message : 'Failed to reset password.',
            },
        });
    }
};
exports.resetPassword = resetPassword;
//# sourceMappingURL=authController.js.map