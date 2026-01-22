import Redis from 'ioredis';
/**
 * Get or create Redis client
 */
export declare const getRedisClient: () => Redis;
/**
 * Close Redis connection
 */
export declare const closeRedisConnection: () => Promise<void>;
export default getRedisClient;
