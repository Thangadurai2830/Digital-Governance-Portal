/**
 * Cache service for Redis operations
 */
export declare const cacheService: {
    /**
     * Get value from cache
     */
    get<T>(key: string): Promise<T | null>;
    /**
     * Set value in cache
     */
    set(key: string, value: any, ttlSeconds?: number): Promise<boolean>;
    /**
     * Delete value from cache
     */
    delete(key: string): Promise<boolean>;
    /**
     * Delete multiple keys
     */
    deletePattern(pattern: string): Promise<number>;
    /**
     * Check if key exists
     */
    exists(key: string): Promise<boolean>;
    /**
     * Get or set pattern (cache-aside)
     */
    getOrSet<T>(key: string, fetchFn: () => Promise<T>, ttlSeconds?: number): Promise<T>;
    /**
     * Invalidate cache for a pattern
     */
    invalidate(pattern: string): Promise<void>;
};
/**
 * Cache key generators
 */
export declare const cacheKeys: {
    service: (serviceId: string) => string;
    services: (filters?: string) => string;
    user: (userId: string) => string;
    userApplications: (userId: string, filters?: string) => string;
    application: (applicationId: string) => string;
    applicationStatus: (applicationId: string) => string;
    session: (sessionId: string) => string;
};
