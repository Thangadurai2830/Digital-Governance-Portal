"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const auth_1 = require("../middleware/auth");
const security_1 = require("../middleware/security");
const validation_1 = require("../middleware/validation");
const authValidators_1 = require("../validators/authValidators");
const router = (0, express_1.Router)();
/**
 * @route   POST /api/v1/auth/send-otp
 * @desc    Send OTP for registration
 * @access  Public
 */
router.post('/send-otp', security_1.authLimiter, (0, validation_1.validate)(authValidators_1.sendOTPSchema), authController_1.sendRegistrationOTP);
/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new user with OTP verification
 * @access  Public
 */
router.post('/register', security_1.authLimiter, (0, validation_1.validate)(authValidators_1.registerSchema), authController_1.register);
/**
 * @route   POST /api/v1/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', security_1.authLimiter, (0, validation_1.validate)(authValidators_1.loginSchema), authController_1.login);
/**
 * @route   POST /api/v1/auth/refresh-token
 * @desc    Refresh access token
 * @access  Public
 */
router.post('/refresh-token', (0, validation_1.validate)(authValidators_1.refreshTokenSchema), authController_1.refreshToken);
/**
 * @route   POST /api/v1/auth/forgot-password
 * @desc    Send OTP for password reset
 * @access  Public
 */
router.post('/forgot-password', security_1.passwordResetLimiter, (0, validation_1.validate)(authValidators_1.forgotPasswordSchema), authController_1.forgotPassword);
/**
 * @route   POST /api/v1/auth/reset-password
 * @desc    Reset password with OTP
 * @access  Public
 */
router.post('/reset-password', security_1.passwordResetLimiter, (0, validation_1.validate)(authValidators_1.resetPasswordSchema), authController_1.resetPassword);
/**
 * @route   GET /api/v1/auth/profile
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/profile', auth_1.authenticate, authController_1.getProfile);
/**
 * @route   POST /api/v1/auth/logout
 * @desc    Logout user (invalidate refresh token)
 * @access  Private
 */
router.post('/logout', auth_1.authenticate, authController_1.logout);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map