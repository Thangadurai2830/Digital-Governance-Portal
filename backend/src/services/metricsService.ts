import logger from '../config/logger';
import { cacheService } from './cacheService';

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

export class MetricsService {
  /**
   * Track API response time
   */
  static trackApiResponseTime(endpoint: string, duration: number): void {
    const cacheKey = `metrics:api:${endpoint}:response-time`;
    cacheService.getOrSet(
      cacheKey,
      async () => ({ count: 0, total: 0, average: 0 }),
      3600
    ).then((data: any) => {
      data.count++;
      data.total += duration;
      data.average = data.total / data.count;
      cacheService.set(cacheKey, data, 3600);
    });

    // Log slow requests
    if (duration > 500) {
      logger.warn('Slow API request', { endpoint, duration });
    }
  }

  /**
   * Track page load time
   */
  static trackPageLoadTime(page: string, loadTime: number): void {
    const cacheKey = `metrics:page:${page}:load-time`;
    cacheService.getOrSet(
      cacheKey,
      async () => ({ count: 0, total: 0, average: 0 }),
      3600
    ).then((data: any) => {
      data.count++;
      data.total += loadTime;
      data.average = data.total / data.count;
      cacheService.set(cacheKey, data, 3600);
    });
  }

  /**
   * Track application processing
   */
  static async trackApplicationProcessed(
    applicationId: string,
    processingTime: number
  ): Promise<void> {
    const cacheKey = 'metrics:business:applications-processed';
    const data = await cacheService.getOrSet(
      cacheKey,
      async () => ({ count: 0, totalTime: 0, averageTime: 0 }),
      86400 // 24 hours
    );

    data.count++;
    data.totalTime += processingTime;
    data.averageTime = data.totalTime / data.count;

    await cacheService.set(cacheKey, data, 86400);
    logger.info('Application processed', { applicationId, processingTime });
  }

  /**
   * Track user registration
   */
  static async trackRegistration(completed: boolean): Promise<void> {
    const cacheKey = 'metrics:user:registration';
    const data = await cacheService.getOrSet(
      cacheKey,
      async () => ({ started: 0, completed: 0, rate: 0 }),
      86400
    );

    if (completed) {
      data.completed++;
    } else {
      data.started++;
    }

    data.rate = data.completed / (data.started + data.completed) || 0;
    await cacheService.set(cacheKey, data, 86400);
  }

  /**
   * Track application abandonment
   */
  static async trackApplicationAbandonment(step: string, serviceId: string): Promise<void> {
    const cacheKey = `metrics:user:abandonment:${step}`;
    const data = await cacheService.getOrSet(
      cacheKey,
      async () => ({ count: 0 }),
      86400
    );

    data.count++;
    await cacheService.set(cacheKey, data, 86400);
    logger.warn('Application abandoned', { step, serviceId });
  }

  /**
   * Track feature adoption
   */
  static async trackFeatureAdoption(feature: string): Promise<void> {
    const cacheKey = `metrics:user:feature:${feature}`;
    const data = await cacheService.getOrSet(
      cacheKey,
      async () => ({ count: 0 }),
      86400
    );

    data.count++;
    await cacheService.set(cacheKey, data, 86400);
  }

  /**
   * Get technical metrics
   */
  static async getTechnicalMetrics(): Promise<TechnicalMetrics> {
    // Get API response times
    const apiMetrics = await cacheService.get('metrics:api:average') || { average: 0 };
    
    // Get page load times
    const pageMetrics = await cacheService.get('metrics:page:average') || { average: 0 };
    
    // Get error rate (from logs/monitoring)
    const errorRate = await cacheService.get('metrics:error:rate') || 0;
    
    // Get cache hit rate
    const cacheStats = await cacheService.get('metrics:cache:hit-rate') || { rate: 0 };
    
    // Calculate uptime (from health checks)
    const uptime = (await cacheService.get('metrics:uptime') as number) || 100;

    return {
      apiResponseTime: (apiMetrics as any).average || 0,
      pageLoadTime: (pageMetrics as any).average || 0,
      uptime: uptime as number,
      errorRate: errorRate as number,
      cacheHitRate: (cacheStats as any).rate || 0,
    };
  }

  /**
   * Get business metrics
   */
  static async getBusinessMetrics(): Promise<BusinessMetrics> {
    const appData = (await cacheService.get('metrics:business:applications-processed') || {
      count: 0,
      averageTime: 0,
    }) as any;

    const satisfaction = (await cacheService.get('metrics:business:satisfaction') || {
      score: 0,
      count: 0,
    }) as any;

    const visitsReduction = (await cacheService.get('metrics:business:visits-reduction') || 0) as number;

    return {
      applicationsProcessed: (appData as any).count || 0,
      averageProcessingTime: (appData as any).averageTime || 0,
      userSatisfactionScore: (satisfaction as any).score || 0,
      physicalVisitsReduction: visitsReduction as number,
    };
  }

  /**
   * Get user metrics
   */
  static async getUserMetrics(): Promise<UserMetrics> {
    const registration = await cacheService.get('metrics:user:registration') || {
      started: 0,
      completed: 0,
      rate: 0,
    };

    const abandonment = await cacheService.get('metrics:user:abandonment:total') || {
      count: 0,
    };

    const tickets = await cacheService.get('metrics:user:support-tickets') || {
      count: 0,
    };

    // Get feature adoption rates
    const features = ['document_upload', 'payment', 'tracking', 'chatbot'];
    const featureAdoption: Record<string, number> = {};
    
    for (const feature of features) {
      const data = (await cacheService.get(`metrics:user:feature:${feature}`) || { count: 0 }) as any;
      featureAdoption[feature] = (data as any).count || 0;
    }

    return {
      registrationCompletionRate: (registration as any).rate || 0,
      applicationAbandonmentRate: (abandonment as any).count || 0,
      supportTicketVolume: (tickets as any).count || 0,
      featureAdoptionRate: featureAdoption,
    };
  }

  /**
   * Get all metrics
   */
  static async getAllMetrics(): Promise<{
    technical: TechnicalMetrics;
    business: BusinessMetrics;
    user: UserMetrics;
  }> {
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
  static async checkMetricsTargets(): Promise<{
    passed: boolean;
    issues: string[];
  }> {
    const metrics = await this.getAllMetrics();
    const issues: string[] = [];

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

