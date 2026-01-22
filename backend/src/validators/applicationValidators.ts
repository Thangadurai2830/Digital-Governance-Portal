import Joi from 'joi';

/**
 * Validation schemas for application endpoints
 */

export const createApplicationSchema = Joi.object({
  serviceId: Joi.string().required().messages({
    'any.required': 'Service ID is required',
  }),
  additionalInfo: Joi.string().max(5000).optional().messages({
    'string.max': 'Additional information must not exceed 5000 characters',
  }),
});

export const attachDocumentsSchema = Joi.object({
  documentIds: Joi.array()
    .items(Joi.string().required())
    .min(1)
    .required()
    .messages({
      'array.min': 'At least one document ID is required',
      'any.required': 'Document IDs are required',
    }),
});

export const initiatePaymentSchema = Joi.object({
  paymentMethod: Joi.string()
    .valid('upi', 'card', 'netbanking', 'wallet')
    .optional()
    .messages({
      'any.only': 'Payment method must be one of: upi, card, netbanking, wallet',
    }),
});

