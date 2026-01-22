"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadDocumentSchema = exports.updateProfileSchema = void 0;
const joi_1 = __importDefault(require("joi"));
/**
 * Validation schemas for user endpoints
 */
exports.updateProfileSchema = joi_1.default.object({
    profile: joi_1.default.object({
        firstName: joi_1.default.string().min(2).max(50).optional().messages({
            'string.min': 'First name must be at least 2 characters',
            'string.max': 'First name must not exceed 50 characters',
        }),
        lastName: joi_1.default.string().min(2).max(50).optional().messages({
            'string.min': 'Last name must be at least 2 characters',
            'string.max': 'Last name must not exceed 50 characters',
        }),
        phone: joi_1.default.string()
            .pattern(/^[6-9]\d{9}$/)
            .optional()
            .messages({
            'string.pattern.base': 'Phone number must be a valid 10-digit Indian mobile number',
        }),
        address: joi_1.default.object({
            street: joi_1.default.string().min(5).max(200).optional().messages({
                'string.min': 'Street address must be at least 5 characters',
                'string.max': 'Street address must not exceed 200 characters',
            }),
            city: joi_1.default.string().min(2).max(50).optional().messages({
                'string.min': 'City must be at least 2 characters',
                'string.max': 'City must not exceed 50 characters',
            }),
            state: joi_1.default.string().min(2).max(50).optional().messages({
                'string.min': 'State must be at least 2 characters',
                'string.max': 'State must not exceed 50 characters',
            }),
            pincode: joi_1.default.string()
                .length(6)
                .pattern(/^\d{6}$/)
                .optional()
                .messages({
                'string.length': 'Pincode must be exactly 6 digits',
                'string.pattern.base': 'Pincode must contain only digits',
            }),
            country: joi_1.default.string().optional(),
        }).optional(),
    }).required(),
});
exports.uploadDocumentSchema = joi_1.default.object({
    name: joi_1.default.string().min(2).max(100).optional().messages({
        'string.min': 'Document name must be at least 2 characters',
        'string.max': 'Document name must not exceed 100 characters',
    }),
    issuer: joi_1.default.string().min(2).max(100).optional().messages({
        'string.min': 'Issuer must be at least 2 characters',
        'string.max': 'Issuer must not exceed 100 characters',
    }),
});
//# sourceMappingURL=userValidators.js.map