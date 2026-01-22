import Joi from 'joi';

/**
 * Validation schemas for authentication endpoints
 */

export const registerSchema = Joi.object({
  citizenId: Joi.string()
    .pattern(/^CIT-\d{4,}$/)
    .required()
    .messages({
      'string.pattern.base': 'Citizen ID must be in format CIT-XXXX',
      'any.required': 'Citizen ID is required',
    }),
  aadhaarNumber: Joi.string()
    .length(12)
    .pattern(/^\d{12}$/)
    .required()
    .messages({
      'string.length': 'Aadhaar number must be exactly 12 digits',
      'string.pattern.base': 'Aadhaar number must contain only digits',
      'any.required': 'Aadhaar number is required',
    }),
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters long',
      'string.pattern.base':
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      'any.required': 'Password is required',
    }),
  otp: Joi.string().length(6).pattern(/^\d{6}$/).required().messages({
    'string.length': 'OTP must be exactly 6 digits',
    'string.pattern.base': 'OTP must contain only digits',
    'any.required': 'OTP is required',
  }),
  profile: Joi.object({
    firstName: Joi.string().min(2).max(50).required().messages({
      'string.min': 'First name must be at least 2 characters',
      'string.max': 'First name must not exceed 50 characters',
      'any.required': 'First name is required',
    }),
    lastName: Joi.string().min(2).max(50).required().messages({
      'string.min': 'Last name must be at least 2 characters',
      'string.max': 'Last name must not exceed 50 characters',
      'any.required': 'Last name is required',
    }),
    dateOfBirth: Joi.date().max('now').required().messages({
      'date.max': 'Date of birth cannot be in the future',
      'any.required': 'Date of birth is required',
    }),
    gender: Joi.string().valid('male', 'female', 'other').required().messages({
      'any.only': 'Gender must be one of: male, female, other',
      'any.required': 'Gender is required',
    }),
    phone: Joi.string()
      .pattern(/^[6-9]\d{9}$/)
      .required()
      .messages({
        'string.pattern.base': 'Phone number must be a valid 10-digit Indian mobile number',
        'any.required': 'Phone number is required',
      }),
    address: Joi.object({
      street: Joi.string().min(5).max(200).required().messages({
        'string.min': 'Street address must be at least 5 characters',
        'string.max': 'Street address must not exceed 200 characters',
        'any.required': 'Street address is required',
      }),
      city: Joi.string().min(2).max(50).required().messages({
        'string.min': 'City must be at least 2 characters',
        'string.max': 'City must not exceed 50 characters',
        'any.required': 'City is required',
      }),
      state: Joi.string().min(2).max(50).required().messages({
        'string.min': 'State must be at least 2 characters',
        'string.max': 'State must not exceed 50 characters',
        'any.required': 'State is required',
      }),
      pincode: Joi.string()
        .length(6)
        .pattern(/^\d{6}$/)
        .required()
        .messages({
          'string.length': 'Pincode must be exactly 6 digits',
          'string.pattern.base': 'Pincode must contain only digits',
          'any.required': 'Pincode is required',
        }),
      country: Joi.string().default('India'),
    }).required(),
  }).required(),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password is required',
  }),
});

export const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required().messages({
    'any.required': 'Refresh token is required',
  }),
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
});

export const resetPasswordSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  otp: Joi.string().length(6).pattern(/^\d{6}$/).required().messages({
    'string.length': 'OTP must be exactly 6 digits',
    'string.pattern.base': 'OTP must contain only digits',
    'any.required': 'OTP is required',
  }),
  newPassword: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters long',
      'string.pattern.base':
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
      'any.required': 'New password is required',
    }),
});

export const sendOTPSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
});

