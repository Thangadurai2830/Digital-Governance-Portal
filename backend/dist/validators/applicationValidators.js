"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initiatePaymentSchema = exports.attachDocumentsSchema = exports.createApplicationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
/**
 * Validation schemas for application endpoints
 */
exports.createApplicationSchema = joi_1.default.object({
    serviceId: joi_1.default.string().required().messages({
        'any.required': 'Service ID is required',
    }),
    additionalInfo: joi_1.default.string().max(5000).optional().messages({
        'string.max': 'Additional information must not exceed 5000 characters',
    }),
});
exports.attachDocumentsSchema = joi_1.default.object({
    documentIds: joi_1.default.array()
        .items(joi_1.default.string().required())
        .min(1)
        .required()
        .messages({
        'array.min': 'At least one document ID is required',
        'any.required': 'Document IDs are required',
    }),
});
exports.initiatePaymentSchema = joi_1.default.object({
    paymentMethod: joi_1.default.string()
        .valid('upi', 'card', 'netbanking', 'wallet')
        .optional()
        .messages({
        'any.only': 'Payment method must be one of: upi, card, netbanking, wallet',
    }),
});
//# sourceMappingURL=applicationValidators.js.map