/**
 * Health check with detailed system information
 */
export declare const getSystemHealth: () => Promise<{
    status: string;
    timestamp: string;
    uptime: number;
    services: {
        database: string;
        redis: string;
    };
    memory: {
        used: number;
        total: number;
        external: number;
    };
    cpu: {
        usage: NodeJS.CpuUsage;
    };
}>;
/**
 * Log system metrics periodically
 */
export declare const logSystemMetrics: () => void;
