import Joi from 'joi';

/**
 * Validation schemas for user endpoints
 */

export const updateProfileSchema = Joi.object({
  profile: Joi.object({
    firstName: Joi.string().min(2).max(50).optional().messages({
      'string.min': 'First name must be at least 2 characters',
      'string.max': 'First name must not exceed 50 characters',
    }),
    lastName: Joi.string().min(2).max(50).optional().messages({
      'string.min': 'Last name must be at least 2 characters',
      'string.max': 'Last name must not exceed 50 characters',
    }),
    phone: Joi.string()
      .pattern(/^[6-9]\d{9}$/)
      .optional()
      .messages({
        'string.pattern.base': 'Phone number must be a valid 10-digit Indian mobile number',
      }),
    address: Joi.object({
      street: Joi.string().min(5).max(200).optional().messages({
        'string.min': 'Street address must be at least 5 characters',
        'string.max': 'Street address must not exceed 200 characters',
      }),
      city: Joi.string().min(2).max(50).optional().messages({
        'string.min': 'City must be at least 2 characters',
        'string.max': 'City must not exceed 50 characters',
      }),
      state: Joi.string().min(2).max(50).optional().messages({
        'string.min': 'State must be at least 2 characters',
        'string.max': 'State must not exceed 50 characters',
      }),
      pincode: Joi.string()
        .length(6)
        .pattern(/^\d{6}$/)
        .optional()
        .messages({
          'string.length': 'Pincode must be exactly 6 digits',
          'string.pattern.base': 'Pincode must contain only digits',
        }),
      country: Joi.string().optional(),
    }).optional(),
  }).required(),
});

export const uploadDocumentSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional().messages({
    'string.min': 'Document name must be at least 2 characters',
    'string.max': 'Document name must not exceed 100 characters',
  }),
  issuer: Joi.string().min(2).max(100).optional().messages({
    'string.min': 'Issuer must be at least 2 characters',
    'string.max': 'Issuer must not exceed 100 characters',
  }),
});

