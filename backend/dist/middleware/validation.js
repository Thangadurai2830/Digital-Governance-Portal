"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
/**
 * Validation middleware factory
 * @param schema Joi validation schema
 * @param source 'body' | 'query' | 'params'
 */
const validate = (schema, source = 'body') => {
    return (req, res, next) => {
        const data = source === 'body' ? req.body : source === 'query' ? req.query : req.params;
        const { error, value } = schema.validate(data, {
            abortEarly: false,
            stripUnknown: true,
            convert: true,
        });
        if (error) {
            const errors = error.details.map((detail) => ({
                field: detail.path.join('.'),
                message: detail.message,
            }));
            res.status(400).json({
                error: {
                    message: 'Validation failed',
                    code: 'VALIDATION_ERROR',
                    details: errors,
                },
            });
            return;
        }
        // Replace request data with validated and sanitized data
        if (source === 'body') {
            req.body = value;
        }
        else if (source === 'query') {
            req.query = value;
        }
        else {
            req.params = value;
        }
        next();
    };
};
exports.validate = validate;
//# sourceMappingURL=validation.js.map