/**
 * Success metrics tracking service
 */
interface TechnicalMetrics {
    apiResponseTime: number;
    pageLoadTime: number;
    uptime: number;
    errorRate: number;
    cacheHitRate: number;
}
interface BusinessMetrics {
    applicationsProcessed: number;
    averageProcessingTime: number;
    userSatisfactionScore: number;
    physicalVisitsReduction: number;
}
interface UserMetrics {
    registrationCompletionRate: number;
    applicationAbandonmentRate: number;
    supportTicketVolume: number;
    featureAdoptionRate: Record<string, number>;
}
export declare class MetricsService {
    /**
     * Track API response time
     */
    static trackApiResponseTime(endpoint: string, duration: number): void;
    /**
     * Track page load time
     */
    static trackPageLoadTime(page: string, loadTime: number): void;
    /**
     * Track application processing
     */
    static trackApplicationProcessed(applicationId: string, processingTime: number): Promise<void>;
    /**
     * Track user registration
     */
    static trackRegistration(completed: boolean): Promise<void>;
    /**
     * Track application abandonment
     */
    static trackApplicationAbandonment(step: string, serviceId: string): Promise<void>;
    /**
     * Track feature adoption
     */
    static trackFeatureAdoption(feature: string): Promise<void>;
    /**
     * Get technical metrics
     */
    static getTechnicalMetrics(): Promise<TechnicalMetrics>;
    /**
     * Get business metrics
     */
    static getBusinessMetrics(): Promise<BusinessMetrics>;
    /**
     * Get user metrics
     */
    static getUserMetrics(): Promise<UserMetrics>;
    /**
     * Get all metrics
     */
    static getAllMetrics(): Promise<{
        technical: TechnicalMetrics;
        business: BusinessMetrics;
        user: UserMetrics;
    }>;
    /**
     * Check if metrics meet targets
     */
    static checkMetricsTargets(): Promise<{
        passed: boolean;
        issues: string[];
    }>;
}
export {};
