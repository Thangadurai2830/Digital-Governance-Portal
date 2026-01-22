import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

// Check if Redis is disabled via environment variable
const REDIS_ENABLED = process.env.REDIS_ENABLED !== 'false';

const redisConfig = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
  password: process.env.REDIS_PASSWORD,
  db: parseInt(process.env.REDIS_DB || '0', 10),
  retryStrategy: (times: number) => {
    // Limit retry attempts to prevent spam
    if (times > 10) {
      console.log('⚠️  Redis: Max retry attempts reached. Redis will be disabled.');
      return null; // Stop retrying
    }
    const delay = Math.min(times * 100, 2000);
    return delay;
  },
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  enableOfflineQueue: false,
  lazyConnect: true, // Don't connect immediately
};

let redisClient: Redis | null = null;
let redisDisabled = false;

/**
 * Get or create Redis client
 */
export const getRedisClient = (): Redis | null => {
  // Check if Redis is disabled via environment variable
  if (!REDIS_ENABLED) {
    if (!redisDisabled) {
      console.log('ℹ️  Redis is disabled (REDIS_ENABLED=false)');
      redisDisabled = true;
    }
    return null;
  }

  // If Redis has been disabled due to too many failures, return null
  if (redisDisabled) {
    return null;
  }

  if (!redisClient) {
    redisClient = new Redis(redisConfig);

    redisClient.on('connect', () => {
      console.log('✅ Redis connected');
    });

    let reconnectCount = 0;
    redisClient.on('error', (error: Error) => {
      // Only log first few errors to prevent spam
      if (reconnectCount < 3) {
        console.error('❌ Redis error:', error.message);
      }
    });

    redisClient.on('close', () => {
      // Only log if we haven't given up yet
      if (reconnectCount < 10) {
        console.log('⚠️  Redis connection closed');
      }
    });

    redisClient.on('reconnecting', (delay: number) => {
      reconnectCount++;
      // Only log first few reconnection attempts
      if (reconnectCount <= 3) {
        console.log(`🔄 Redis reconnecting... (attempt ${reconnectCount})`);
      } else if (reconnectCount === 10) {
        console.log('⚠️  Redis: Too many reconnection attempts. Redis will be disabled.');
        redisDisabled = true;
        // Disconnect the client to stop further attempts
        redisClient?.disconnect();
      }
    });

    // Try to connect, but don't fail if Redis is not available
    redisClient.connect().catch(() => {
      // Silently fail - Redis is optional
    });
  }

  return redisClient;
};

/**
 * Close Redis connection
 */
export const closeRedisConnection = async (): Promise<void> => {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
  }
};

export default getRedisClient;

