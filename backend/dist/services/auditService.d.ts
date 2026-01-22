import { Request } from 'express';
export interface AuditLogData {
    userId?: string;
    action: string;
    resource: string;
    resourceId?: string;
    ipAddress?: string;
    userAgent?: string;
    details?: Record<string, any>;
    status: 'success' | 'failure';
    errorMessage?: string;
}
/**
 * Audit logging service
 */
export declare const auditService: {
    /**
     * Log an audit event
     */
    log(data: AuditLogData): Promise<void>;
    /**
     * Log login attempt
     */
    logLoginAttempt(req: Request, userId: string | null, status: "success" | "failure", errorMessage?: string): Promise<void>;
    /**
     * Log logout
     */
    logLogout(req: Request, userId: string): Promise<void>;
    /**
     * Log file download
     */
    logFileDownload(req: Request, userId: string, documentId: string, fileName: string): Promise<void>;
    /**
     * Log file upload
     */
    logFileUpload(req: Request, userId: string, documentId: string, fileName: string, fileSize: number): Promise<void>;
    /**
     * Log sensitive operation
     */
    logSensitiveOperation(req: Request, userId: string, action: string, resource: string, resourceId?: string, details?: Record<string, any>): Promise<void>;
    /**
     * Log password change
     */
    logPasswordChange(req: Request, userId: string, status: "success" | "failure", errorMessage?: string): Promise<void>;
    /**
     * Log application submission
     */
    logApplicationSubmission(req: Request, userId: string, applicationId: string): Promise<void>;
    /**
     * Log payment initiation
     */
    logPaymentInitiation(req: Request, userId: string, applicationId: string, amount: number, paymentMethod: string): Promise<void>;
};
/**
 * Get audit trail for a resource
 */
export declare const getAuditTrail: (resourceId: string, resourceType?: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models/AuditTrail").IAuditTrail, {}, import("mongoose").DefaultSchemaOptions> & import("../models/AuditTrail").IAuditTrail & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
})[]>;
