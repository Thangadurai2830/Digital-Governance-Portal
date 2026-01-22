"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.queueService = exports.analyticsQueue = exports.notificationQueue = exports.emailQueue = exports.documentProcessingQueue = void 0;
const bull_1 = __importDefault(require("bull"));
const logger_1 = __importDefault(require("../config/logger"));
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
exports.documentProcessingQueue = new bull_1.default('document-processing', queueOptions);
exports.emailQueue = new bull_1.default('email', queueOptions);
exports.notificationQueue = new bull_1.default('notification', queueOptions);
exports.analyticsQueue = new bull_1.default('analytics', queueOptions);
/**
 * Document processing queue
 */
exports.documentProcessingQueue.process('process-document', async (job) => {
    const { documentId, userId } = job.data;
    logger_1.default.info('Processing document', { documentId, userId });
    try {
        // Simulate document processing (OCR, verification, etc.)
        // In production, this would call actual OCR service
        await new Promise((resolve) => setTimeout(resolve, 2000));
        logger_1.default.info('Document processed successfully', { documentId });
        return { success: true, documentId };
    }
    catch (error) {
        logger_1.default.error('Document processing failed', { documentId, error });
        throw error;
    }
});
/**
 * Email queue
 */
exports.emailQueue.process('send-email', async (job) => {
    const { to, subject, template, data } = job.data;
    logger_1.default.info('Sending email', { to, subject });
    try {
        // In production, this would call email service
        const { sendEmail } = require('./notificationService');
        await sendEmail(to, subject, template, data);
        logger_1.default.info('Email sent successfully', { to });
        return { success: true };
    }
    catch (error) {
        logger_1.default.error('Email sending failed', { to, error });
        throw error;
    }
});
/**
 * Notification queue
 */
exports.notificationQueue.process('send-notification', async (job) => {
    const { userId, type } = job.data;
    logger_1.default.info('Sending notification', { userId, type });
    try {
        // In production, this would send SMS/push notification
        await new Promise((resolve) => setTimeout(resolve, 1000));
        logger_1.default.info('Notification sent successfully', { userId });
        return { success: true };
    }
    catch (error) {
        logger_1.default.error('Notification sending failed', { userId, error });
        throw error;
    }
});
/**
 * Analytics queue
 */
exports.analyticsQueue.process('track-event', async (job) => {
    const { eventData } = job.data;
    try {
        // In production, this would save to analytics database
        const Analytics = require('../models/Analytics').default;
        await Analytics.create(eventData);
        return { success: true };
    }
    catch (error) {
        logger_1.default.error('Analytics tracking failed', { error });
        throw error;
    }
});
// Queue event handlers
exports.documentProcessingQueue.on('completed', (job) => {
    logger_1.default.info('Document processing job completed', { jobId: job.id });
});
exports.documentProcessingQueue.on('failed', (job, err) => {
    logger_1.default.error('Document processing job failed', { jobId: job.id, error: err });
});
exports.emailQueue.on('completed', (job) => {
    logger_1.default.info('Email job completed', { jobId: job.id });
});
exports.emailQueue.on('failed', (job, err) => {
    logger_1.default.error('Email job failed', { jobId: job.id, error: err });
});
/**
 * Add job to queue
 */
exports.queueService = {
    /**
     * Add document processing job
     */
    async processDocument(documentId, userId) {
        await exports.documentProcessingQueue.add('process-document', {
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
    async sendEmail(to, subject, template, data) {
        await exports.emailQueue.add('send-email', {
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
    async sendNotification(userId, type, message, data) {
        await exports.notificationQueue.add('send-notification', {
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
    async trackEvent(eventData) {
        await exports.analyticsQueue.add('track-event', {
            eventData,
        }, {
            priority: 5, // Low priority
            attempts: 2,
        });
    },
    /**
     * Get queue statistics
     */
    async getQueueStats() {
        const [docStats, emailStats, notifStats, analyticsStats] = await Promise.all([
            exports.documentProcessingQueue.getJobCounts(),
            exports.emailQueue.getJobCounts(),
            exports.notificationQueue.getJobCounts(),
            exports.analyticsQueue.getJobCounts(),
        ]);
        return {
            documentProcessing: docStats,
            email: emailStats,
            notification: notifStats,
            analytics: analyticsStats,
        };
    },
};
//# sourceMappingURL=queueService.js.map