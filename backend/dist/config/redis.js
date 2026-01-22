"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeRedisConnection = exports.getRedisClient = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const redisConfig = {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB || '0', 10),
    retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
    },
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    enableOfflineQueue: false,
};
let redisClient = null;
/**
 * Get or create Redis client
 */
const getRedisClient = () => {
    if (!redisClient) {
        redisClient = new ioredis_1.default(redisConfig);
        redisClient.on('connect', () => {
            console.log('✅ Redis connected');
        });
        redisClient.on('error', (error) => {
            console.error('❌ Redis error:', error);
        });
        redisClient.on('close', () => {
            console.log('⚠️  Redis connection closed');
        });
        redisClient.on('reconnecting', () => {
            console.log('🔄 Redis reconnecting...');
        });
    }
    return redisClient;
};
exports.getRedisClient = getRedisClient;
/**
 * Close Redis connection
 */
const closeRedisConnection = async () => {
    if (redisClient) {
        await redisClient.quit();
        redisClient = null;
    }
};
exports.closeRedisConnection = closeRedisConnection;
exports.default = exports.getRedisClient;
//# sourceMappingURL=redis.js.map