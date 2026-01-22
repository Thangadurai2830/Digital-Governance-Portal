import Bull from 'bull';
import logger from '../config/logger';

/**
 * Queue service for background job processing
 */

// Queue configurations
const queueOptions = {
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD,
  },
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
    removeOnComplete: {
      age: 3600, // Keep completed jobs for 1 hour
      count: 1000, // Keep max 1000 completed jobs
    },
    removeOnFail: {
      age: 86400, // Keep failed jobs for 24 hours
    },
  },
};

// Create queues
export const documentProcessingQueue = new Bull('document-processing', queueOptions);
export const emailQueue = new Bull('email', queueOptions);
export const notificationQueue = new Bull('notification', queueOptions);
export const analyticsQueue = new Bull('analytics', queueOptions);

/**
 * Document processing queue
 */
documentProcessingQueue.process('process-document', async (job) => {
  const { documentId, userId } = job.data;
  
  logger.info('Processing document', { documentId, userId });
  
  try {
    // Simulate document processing (OCR, verification, etc.)
    // In production, this would call actual OCR service
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    logger.info('Document processed successfully', { documentId });
    return { success: true, documentId };
  } catch (error) {
    logger.error('Document processing failed', { documentId, error });
    throw error;
  }
});

/**
 * Email queue
 */
emailQueue.process('send-email', async (job) => {
  const { to, subject, template, data } = job.data;
  
  logger.info('Sending email', { to, subject });
  
  try {
    // In production, this would call email service
    const { sendEmail } = require('./notificationService');
    await sendEmail(to, subject, template, data);
    
    logger.info('Email sent successfully', { to });
    return { success: true };
  } catch (error) {
    logger.error('Email sending failed', { to, error });
    throw error;
  }
});

/**
 * Notification queue
 */
notificationQueue.process('send-notification', async (job) => {
  const { userId, type } = job.data;
  
  logger.info('Sending notification', { userId, type });
  
  try {
    // In production, this would send SMS/push notification
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    logger.info('Notification sent successfully', { userId });
    return { success: true };
  } catch (error) {
    logger.error('Notification sending failed', { userId, error });
    throw error;
  }
});

/**
 * Analytics queue
 */
analyticsQueue.process('track-event', async (job) => {
  const { eventData } = job.data;
  
  try {
    // In production, this would save to analytics database
    const Analytics = require('../models/Analytics').default;
    await Analytics.create(eventData);
    
    return { success: true };
  } catch (error) {
    logger.error('Analytics tracking failed', { error });
    throw error;
  }
});

// Queue event handlers
documentProcessingQueue.on('completed', (job) => {
  logger.info('Document processing job completed', { jobId: job.id });
});

documentProcessingQueue.on('failed', (job, err) => {
  logger.error('Document processing job failed', { jobId: job.id, error: err });
});

emailQueue.on('completed', (job) => {
  logger.info('Email job completed', { jobId: job.id });
});

emailQueue.on('failed', (job, err) => {
  logger.error('Email job failed', { jobId: job.id, error: err });
});

/**
 * Add job to queue
 */
export const queueService = {
  /**
   * Add document processing job
   */
  async processDocument(documentId: string, userId: string): Promise<void> {
    await documentProcessingQueue.add('process-document', {
      documentId,
      userId,
    }, {
      priority: 1,
      delay: 0,
    });
  },

  /**
   * Add email job
   */
  async sendEmail(to: string, subject: string, template: string, data: any): Promise<void> {
    await emailQueue.add('send-email', {
      to,
      subject,
      template,
      data,
    }, {
      priority: 2,
      attempts: 5,
    });
  },

  /**
   * Add notification job
   */
  async sendNotification(userId: string, type: string, message: string, data?: any): Promise<void> {
    await notificationQueue.add('send-notification', {
      userId,
      type,
      message,
      data,
    }, {
      priority: 3,
    });
  },

  /**
   * Add analytics job
   */
  async trackEvent(eventData: any): Promise<void> {
    await analyticsQueue.add('track-event', {
      eventData,
    }, {
      priority: 5, // Low priority
      attempts: 2,
    });
  },

  /**
   * Get queue statistics
   */
  async getQueueStats(): Promise<any> {
    const [docStats, emailStats, notifStats, analyticsStats] = await Promise.all([
      documentProcessingQueue.getJobCounts(),
      emailQueue.getJobCounts(),
      notificationQueue.getJobCounts(),
      analyticsQueue.getJobCounts(),
    ]);

    return {
      documentProcessing: docStats,
      email: emailStats,
      notification: notifStats,
      analytics: analyticsStats,
    };
  },
};

