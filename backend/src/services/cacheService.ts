import getRedisClient from '../config/redis';

/**
 * Cache service for Redis operations
 */
export const cacheService = {
  /**
   * Get value from cache
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const client = getRedisClient();
      if (!client) return null;
      const value = await client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  },

  /**
   * Set value in cache
   */
  async set(key: string, value: any, ttlSeconds?: number): Promise<boolean> {
    try {
      const client = getRedisClient();
      if (!client) return false;
      const serialized = JSON.stringify(value);
      if (ttlSeconds) {
        await client.setex(key, ttlSeconds, serialized);
      } else {
        await client.set(key, serialized);
      }
      return true;
    } catch (error) {
      console.error('Cache set error:', error);
      return false;
    }
  },

  /**
   * Delete value from cache
   */
  async delete(key: string): Promise<boolean> {
    try {
      const client = getRedisClient();
      if (!client) return false;
      await client.del(key);
      return true;
    } catch (error) {
      console.error('Cache delete error:', error);
      return false;
    }
  },

  /**
   * Delete multiple keys
   */
  async deletePattern(pattern: string): Promise<number> {
    try {
      const client = getRedisClient();
      if (!client) return 0;
      const keys = await client.keys(pattern);
      if (keys.length > 0) {
        return await client.del(...keys);
      }
      return 0;
    } catch (error) {
      console.error('Cache delete pattern error:', error);
      return 0;
    }
  },

  /**
   * Check if key exists
   */
  async exists(key: string): Promise<boolean> {
    try {
      const client = getRedisClient();
      if (!client) return false;
      const result = await client.exists(key);
      return result === 1;
    } catch (error) {
      console.error('Cache exists error:', error);
      return false;
    }
  },

  /**
   * Get or set pattern (cache-aside)
   */
  async getOrSet<T>(
    key: string,
    fetchFn: () => Promise<T>,
    ttlSeconds: number = 3600
  ): Promise<T> {
    try {
      // Try to get from cache
      const cached = await this.get<T>(key);
      if (cached !== null) {
        return cached;
      }

      // Fetch from source
      const value = await fetchFn();

      // Store in cache
      await this.set(key, value, ttlSeconds);

      return value;
    } catch (error) {
      console.error('Cache getOrSet error:', error);
      // If cache fails, still return the fetched value
      return await fetchFn();
    }
  },

  /**
   * Invalidate cache for a pattern
   */
  async invalidate(pattern: string): Promise<void> {
    await this.deletePattern(pattern);
  },
};

/**
 * Cache key generators
 */
export const cacheKeys = {
  service: (serviceId: string) => `service:${serviceId}`,
  services: (filters?: string) => `services:${filters || 'all'}`,
  user: (userId: string) => `user:${userId}`,
  userApplications: (userId: string, filters?: string) =>
    `applications:user:${userId}:${filters || 'all'}`,
  application: (applicationId: string) => `application:${applicationId}`,
  applicationStatus: (applicationId: string) =>
    `application:status:${applicationId}`,
  session: (sessionId: string) => `session:${sessionId}`,
};

