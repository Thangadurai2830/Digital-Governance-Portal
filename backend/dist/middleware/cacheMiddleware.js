"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheMiddleware = void 0;
const cacheService_1 = require("../services/cacheService");
/**
 * Cache middleware for GET requests
 * @param ttlSeconds Time to live in seconds
 */
const cacheMiddleware = (ttlSeconds = 300) => {
    return async (req, res, next) => {
        // Only cache GET requests
        if (req.method !== 'GET') {
            return next();
        }
        const cacheKey = `cache:${req.originalUrl}:${JSON.stringify(req.query)}`;
        try {
            // Try to get from cache
            const cached = await cacheService_1.cacheService.get(cacheKey);
            if (cached) {
                res.setHeader('X-Cache', 'HIT');
                return res.json(cached);
            }
            // Override res.json to cache the response
            const originalJson = res.json.bind(res);
            res.json = function (body) {
                // Cache the response
                cacheService_1.cacheService.set(cacheKey, body, ttlSeconds).catch((err) => {
                    console.error('Cache set error:', err);
                });
                res.setHeader('X-Cache', 'MISS');
                return originalJson(body);
            };
            next();
        }
        catch (error) {
            // If caching fails, continue without cache
            next();
        }
    };
};
exports.cacheMiddleware = cacheMiddleware;
//# sourceMappingURL=cacheMiddleware.js.map