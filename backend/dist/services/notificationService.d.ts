export interface NotificationData {
    to: string | string[];
    subject: string;
    html: string;
    type?: 'email' | 'sms';
}
/**
 * Send email notification
 */
export declare const sendEmailNotification: (data: NotificationData) => Promise<void>;
/**
 * Send notification to user
 */
export declare const notifyUser: (userId: string, subject: string, message: string) => Promise<void>;
/**
 * Send application status update notification
 */
export declare const notifyApplicationStatusUpdate: (userId: string, applicationId: string, status: string, message?: string) => Promise<void>;
/**
 * Send workflow step notification
 */
export declare const notifyWorkflowStep: (userId: string, applicationId: string, stepName: string, department: string, status: string) => Promise<void>;
/**
 * Send SLA escalation notification
 */
export declare const notifySLAEscalation: (userId: string, applicationId: string, daysDelayed: number) => Promise<void>;
