"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendOTPSchema = exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.refreshTokenSchema = exports.loginSchema = exports.registerSchema = void 0;
const joi_1 = __importDefault(require("joi"));
/**
 * Validation schemas for authentication endpoints
 */
exports.registerSchema = joi_1.default.object({
    citizenId: joi_1.default.string()
        .pattern(/^CIT-\d{4,}$/)
        .required()
        .messages({
        'string.pattern.base': 'Citizen ID must be in format CIT-XXXX',
        'any.required': 'Citizen ID is required',
    }),
    aadhaarNumber: joi_1.default.string()
        .length(12)
        .pattern(/^\d{12}$/)
        .required()
        .messages({
        'string.length': 'Aadhaar number must be exactly 12 digits',
        'string.pattern.base': 'Aadhaar number must contain only digits',
        'any.required': 'Aadhaar number is required',
    }),
    email: joi_1.default.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
    password: joi_1.default.string()
        .min(8)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .required()
        .messages({
        'string.min': 'Password must be at least 8 characters long',
        'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        'any.required': 'Password is required',
    }),
    otp: joi_1.default.string().length(6).pattern(/^\d{6}$/).required().messages({
        'string.length': 'OTP must be exactly 6 digits',
        'string.pattern.base': 'OTP must contain only digits',
        'any.required': 'OTP is required',
    }),
    profile: joi_1.default.object({
        firstName: joi_1.default.string().min(2).max(50).required().messages({
            'string.min': 'First name must be at least 2 characters',
            'string.max': 'First name must not exceed 50 characters',
            'any.required': 'First name is required',
        }),
        lastName: joi_1.default.string().min(2).max(50).required().messages({
            'string.min': 'Last name must be at least 2 characters',
            'string.max': 'Last name must not exceed 50 characters',
            'any.required': 'Last name is required',
        }),
        dateOfBirth: joi_1.default.date().max('now').required().messages({
            'date.max': 'Date of birth cannot be in the future',
            'any.required': 'Date of birth is required',
        }),
        gender: joi_1.default.string().valid('male', 'female', 'other').required().messages({
            'any.only': 'Gender must be one of: male, female, other',
            'any.required': 'Gender is required',
        }),
        phone: joi_1.default.string()
            .pattern(/^[6-9]\d{9}$/)
            .required()
            .messages({
            'string.pattern.base': 'Phone number must be a valid 10-digit Indian mobile number',
            'any.required': 'Phone number is required',
        }),
        address: joi_1.default.object({
            street: joi_1.default.string().min(5).max(200).required().messages({
                'string.min': 'Street address must be at least 5 characters',
                'string.max': 'Street address must not exceed 200 characters',
                'any.required': 'Street address is required',
            }),
            city: joi_1.default.string().min(2).max(50).required().messages({
                'string.min': 'City must be at least 2 characters',
                'string.max': 'City must not exceed 50 characters',
                'any.required': 'City is required',
            }),
            state: joi_1.default.string().min(2).max(50).required().messages({
                'string.min': 'State must be at least 2 characters',
                'string.max': 'State must not exceed 50 characters',
                'any.required': 'State is required',
            }),
            pincode: joi_1.default.string()
                .length(6)
                .pattern(/^\d{6}$/)
                .required()
                .messages({
                'string.length': 'Pincode must be exactly 6 digits',
                'string.pattern.base': 'Pincode must contain only digits',
                'any.required': 'Pincode is required',
            }),
            country: joi_1.default.string().default('India'),
        }).required(),
    }).required(),
});
exports.loginSchema = joi_1.default.object({
    email: joi_1.default.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
    password: joi_1.default.string().required().messages({
        'any.required': 'Password is required',
    }),
});
exports.refreshTokenSchema = joi_1.default.object({
    refreshToken: joi_1.default.string().required().messages({
        'any.required': 'Refresh token is required',
    }),
});
exports.forgotPasswordSchema = joi_1.default.object({
    email: joi_1.default.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
});
exports.resetPasswordSchema = joi_1.default.object({
    email: joi_1.default.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
    otp: joi_1.default.string().length(6).pattern(/^\d{6}$/).required().messages({
        'string.length': 'OTP must be exactly 6 digits',
        'string.pattern.base': 'OTP must contain only digits',
        'any.required': 'OTP is required',
    }),
    newPassword: joi_1.default.string()
        .min(8)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .required()
        .messages({
        'string.min': 'Password must be at least 8 characters long',
        'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
        'any.required': 'New password is required',
    }),
});
exports.sendOTPSchema = joi_1.default.object({
    email: joi_1.default.string().email().required().messages({
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required',
    }),
});
//# sourceMappingURL=authValidators.js.map