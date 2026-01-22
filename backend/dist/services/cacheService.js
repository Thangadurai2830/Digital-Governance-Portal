"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheKeys = exports.cacheService = void 0;
const redis_1 = __importDefault(require("../config/redis"));
/**
 * Cache service for Redis operations
 */
exports.cacheService = {
    /**
     * Get value from cache
     */
    async get(key) {
        try {
            const client = (0, redis_1.default)();
            const value = await client.get(key);
            return value ? JSON.parse(value) : null;
        }
        catch (error) {
            console.error('Cache get error:', error);
            return null;
        }
    },
    /**
     * Set value in cache
     */
    async set(key, value, ttlSeconds) {
        try {
            const client = (0, redis_1.default)();
            const serialized = JSON.stringify(value);
            if (ttlSeconds) {
                await client.setex(key, ttlSeconds, serialized);
            }
            else {
                await client.set(key, serialized);
            }
            return true;
        }
        catch (error) {
            console.error('Cache set error:', error);
            return false;
        }
    },
    /**
     * Delete value from cache
     */
    async delete(key) {
        try {
            const client = (0, redis_1.default)();
            await client.del(key);
            return true;
        }
        catch (error) {
            console.error('Cache delete error:', error);
            return false;
        }
    },
    /**
     * Delete multiple keys
     */
    async deletePattern(pattern) {
        try {
            const client = (0, redis_1.default)();
            const keys = await client.keys(pattern);
            if (keys.length > 0) {
                return await client.del(...keys);
            }
            return 0;
        }
        catch (error) {
            console.error('Cache delete pattern error:', error);
            return 0;
        }
    },
    /**
     * Check if key exists
     */
    async exists(key) {
        try {
            const client = (0, redis_1.default)();
            const result = await client.exists(key);
            return result === 1;
        }
        catch (error) {
            console.error('Cache exists error:', error);
            return false;
        }
    },
    /**
     * Get or set pattern (cache-aside)
     */
    async getOrSet(key, fetchFn, ttlSeconds = 3600) {
        try {
            // Try to get from cache
            const cached = await this.get(key);
            if (cached !== null) {
                return cached;
            }
            // Fetch from source
            const value = await fetchFn();
            // Store in cache
            await this.set(key, value, ttlSeconds);
            return value;
        }
        catch (error) {
            console.error('Cache getOrSet error:', error);
            // If cache fails, still return the fetched value
            return await fetchFn();
        }
    },
    /**
     * Invalidate cache for a pattern
     */
    async invalidate(pattern) {
        await this.deletePattern(pattern);
    },
};
/**
 * Cache key generators
 */
exports.cacheKeys = {
    service: (serviceId) => `service:${serviceId}`,
    services: (filters) => `services:${filters || 'all'}`,
    user: (userId) => `user:${userId}`,
    userApplications: (userId, filters) => `applications:user:${userId}:${filters || 'all'}`,
    application: (applicationId) => `application:${applicationId}`,
    applicationStatus: (applicationId) => `application:status:${applicationId}`,
    session: (sessionId) => `session:${sessionId}`,
};
//# sourceMappingURL=cacheService.js.map