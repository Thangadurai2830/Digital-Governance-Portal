import Bull from 'bull';
export declare const documentProcessingQueue: Bull.Queue<any>;
export declare const emailQueue: Bull.Queue<any>;
export declare const notificationQueue: Bull.Queue<any>;
export declare const analyticsQueue: Bull.Queue<any>;
/**
 * Add job to queue
 */
export declare const queueService: {
    /**
     * Add document processing job
     */
    processDocument(documentId: string, userId: string): Promise<void>;
    /**
     * Add email job
     */
    sendEmail(to: string, subject: string, template: string, data: any): Promise<void>;
    /**
     * Add notification job
     */
    sendNotification(userId: string, type: string, message: string, data?: any): Promise<void>;
    /**
     * Add analytics job
     */
    trackEvent(eventData: any): Promise<void>;
    /**
     * Get queue statistics
     */
    getQueueStats(): Promise<any>;
};
