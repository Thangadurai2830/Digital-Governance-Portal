"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsService = void 0;
const logger_1 = __importDefault(require("../config/logger"));
const cacheService_1 = require("./cacheService");
class MetricsService {
    /**
     * Track API response time
     */
    static trackApiResponseTime(endpoint, duration) {
        const cacheKey = `metrics:api:${endpoint}:response-time`;
        cacheService_1.cacheService.getOrSet(cacheKey, async () => ({ count: 0, total: 0, average: 0 }), 3600).then((data) => {
            data.count++;
            data.total += duration;
            data.average = data.total / data.count;
            cacheService_1.cacheService.set(cacheKey, data, 3600);
        });
        // Log slow requests
        if (duration > 500) {
            logger_1.default.warn('Slow API request', { endpoint, duration });
        }
    }
    /**
     * Track page load time
     */
    static trackPageLoadTime(page, loadTime) {
        const cacheKey = `metrics:page:${page}:load-time`;
        cacheService_1.cacheService.getOrSet(cacheKey, async () => ({ count: 0, total: 0, average: 0 }), 3600).then((data) => {
            data.count++;
            data.total += loadTime;
            data.average = data.total / data.count;
            cacheService_1.cacheService.set(cacheKey, data, 3600);
        });
    }
    /**
     * Track application processing
     */
    static async trackApplicationProcessed(applicationId, processingTime) {
        const cacheKey = 'metrics:business:applications-processed';
        const data = await cacheService_1.cacheService.getOrSet(cacheKey, async () => ({ count: 0, totalTime: 0, averageTime: 0 }), 86400 // 24 hours
        );
        data.count++;
        data.totalTime += processingTime;
        data.averageTime = data.totalTime / data.count;
        await cacheService_1.cacheService.set(cacheKey, data, 86400);
        logger_1.default.info('Application processed', { applicationId, processingTime });
    }
    /**
     * Track user registration
     */
    static async trackRegistration(completed) {
        const cacheKey = 'metrics:user:registration';
        const data = await cacheService_1.cacheService.getOrSet(cacheKey, async () => ({ started: 0, completed: 0, rate: 0 }), 86400);
        if (completed) {
            data.completed++;
        }
        else {
            data.started++;
        }
        data.rate = data.completed / (data.started + data.completed) || 0;
        await cacheService_1.cacheService.set(cacheKey, data, 86400);
    }
    /**
     * Track application abandonment
     */
    static async trackApplicationAbandonment(step, serviceId) {
        const cacheKey = `metrics:user:abandonment:${step}`;
        const data = await cacheService_1.cacheService.getOrSet(cacheKey, async () => ({ count: 0 }), 86400);
        data.count++;
        await cacheService_1.cacheService.set(cacheKey, data, 86400);
        logger_1.default.warn('Application abandoned', { step, serviceId });
    }
    /**
     * Track feature adoption
     */
    static async trackFeatureAdoption(feature) {
        const cacheKey = `metrics:user:feature:${feature}`;
        const data = await cacheService_1.cacheService.getOrSet(cacheKey, async () => ({ count: 0 }), 86400);
        data.count++;
        await cacheService_1.cacheService.set(cacheKey, data, 86400);
    }
    /**
     * Get technical metrics
     */
    static async getTechnicalMetrics() {
        // Get API response times
        const apiMetrics = await cacheService_1.cacheService.get('metrics:api:average') || { average: 0 };
        // Get page load times
        const pageMetrics = await cacheService_1.cacheService.get('metrics:page:average') || { average: 0 };
        // Get error rate (from logs/monitoring)
        const errorRate = await cacheService_1.cacheService.get('metrics:error:rate') || 0;
        // Get cache hit rate
        const cacheStats = await cacheService_1.cacheService.get('metrics:cache:hit-rate') || { rate: 0 };
        // Calculate uptime (from health checks)
        const uptime = await cacheService_1.cacheService.get('metrics:uptime') || 100;
        return {
            apiResponseTime: apiMetrics.average || 0,
            pageLoadTime: pageMetrics.average || 0,
            uptime: uptime,
            errorRate: errorRate,
            cacheHitRate: cacheStats.rate || 0,
        };
    }
    /**
     * Get business metrics
     */
    static async getBusinessMetrics() {
        const appData = (await cacheService_1.cacheService.get('metrics:business:applications-processed') || {
            count: 0,
            averageTime: 0,
        });
        const satisfaction = (await cacheService_1.cacheService.get('metrics:business:satisfaction') || {
            score: 0,
            count: 0,
        });
        const visitsReduction = (await cacheService_1.cacheService.get('metrics:business:visits-reduction') || 0);
        return {
            applicationsProcessed: appData.count || 0,
            averageProcessingTime: appData.averageTime || 0,
            userSatisfactionScore: satisfaction.score || 0,
            physicalVisitsReduction: visitsReduction,
        };
    }
    /**
     * Get user metrics
     */
    static async getUserMetrics() {
        const registration = await cacheService_1.cacheService.get('metrics:user:registration') || {
            started: 0,
            completed: 0,
            rate: 0,
        };
        const abandonment = await cacheService_1.cacheService.get('metrics:user:abandonment:total') || {
            count: 0,
        };
        const tickets = await cacheService_1.cacheService.get('metrics:user:support-tickets') || {
            count: 0,
        };
        // Get feature adoption rates
        const features = ['document_upload', 'payment', 'tracking', 'chatbot'];
        const featureAdoption = {};
        for (const feature of features) {
            const data = (await cacheService_1.cacheService.get(`metrics:user:feature:${feature}`) || { count: 0 });
            featureAdoption[feature] = data.count || 0;
        }
        return {
            registrationCompletionRate: registration.rate || 0,
            applicationAbandonmentRate: abandonment.count || 0,
            supportTicketVolume: tickets.count || 0,
            featureAdoptionRate: featureAdoption,
        };
    }
    /**
     * Get all metrics
     */
    static async getAllMetrics() {
        const [technical, business, user] = await Promise.all([
            this.getTechnicalMetrics(),
            this.getBusinessMetrics(),
            this.getUserMetrics(),
        ]);
        return {
            technical,
            business,
            user,
        };
    }
    /**
     * Check if metrics meet targets
     */
    static async checkMetricsTargets() {
        const metrics = await this.getAllMetrics();
        const issues = [];
        // Technical metrics targets
        if (metrics.technical.apiResponseTime > 200) {
            issues.push(`API response time (${metrics.technical.apiResponseTime}ms) exceeds target (200ms)`);
        }
        if (metrics.technical.pageLoadTime > 3000) {
            issues.push(`Page load time (${metrics.technical.pageLoadTime}ms) exceeds target (3000ms)`);
        }
        if (metrics.technical.uptime < 99.9) {
            issues.push(`Uptime (${metrics.technical.uptime}%) below target (99.9%)`);
        }
        if (metrics.technical.errorRate > 0.1) {
            issues.push(`Error rate (${metrics.technical.errorRate}%) exceeds target (0.1%)`);
        }
        // Business metrics targets
        if (metrics.business.userSatisfactionScore < 4) {
            issues.push(`User satisfaction (${metrics.business.userSatisfactionScore}/5) below target (4/5)`);
        }
        return {
            passed: issues.length === 0,
            issues,
        };
    }
}
exports.MetricsService = MetricsService;
//# sourceMappingURL=metricsService.js.map