import { AuditTrail } from '../models';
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
export const auditService = {
  /**
   * Log an audit event
   */
  async log(data: AuditLogData): Promise<void> {
    try {
      await AuditTrail.create({
        entityType: data.resource?.toLowerCase() as any || 'application',
        entityId: data.resourceId || '',
        action: data.action,
        performedBy: data.userId || 'system',
        performedByRole: 'system',
        ipAddress: data.ipAddress,
        userAgent: data.userAgent,
        details: {
          ...data.details,
          status: data.status,
          errorMessage: data.errorMessage,
        },
        timestamp: new Date(),
      });
    } catch (error) {
      // Log to console if database logging fails
      console.error('Failed to create audit log:', error);
      console.error('Audit data:', data);
    }
  },

  /**
   * Log login attempt
   */
  async logLoginAttempt(req: Request, userId: string | null, status: 'success' | 'failure', errorMessage?: string): Promise<void> {
    await this.log({
      userId: userId || undefined,
      action: 'LOGIN_ATTEMPT',
      resource: 'AUTH',
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status,
      errorMessage,
      details: {
        email: req.body?.email,
      },
    });
  },

  /**
   * Log logout
   */
  async logLogout(req: Request, userId: string): Promise<void> {
    await this.log({
      userId,
      action: 'LOGOUT',
      resource: 'AUTH',
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status: 'success',
    });
  },

  /**
   * Log file download
   */
  async logFileDownload(req: Request, userId: string, documentId: string, fileName: string): Promise<void> {
    await this.log({
      userId,
      action: 'FILE_DOWNLOAD',
      resource: 'DOCUMENT',
      resourceId: documentId,
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status: 'success',
      details: {
        fileName,
      },
    });
  },

  /**
   * Log file upload
   */
  async logFileUpload(req: Request, userId: string, documentId: string, fileName: string, fileSize: number): Promise<void> {
    await this.log({
      userId,
      action: 'FILE_UPLOAD',
      resource: 'DOCUMENT',
      resourceId: documentId,
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status: 'success',
      details: {
        fileName,
        fileSize,
      },
    });
  },

  /**
   * Log sensitive operation
   */
  async logSensitiveOperation(
    req: Request,
    userId: string,
    action: string,
    resource: string,
    resourceId?: string,
    details?: Record<string, any>
  ): Promise<void> {
    await this.log({
      userId,
      action,
      resource,
      resourceId,
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status: 'success',
      details,
    });
  },

  /**
   * Log password change
   */
  async logPasswordChange(req: Request, userId: string, status: 'success' | 'failure', errorMessage?: string): Promise<void> {
    await this.log({
      userId,
      action: 'PASSWORD_CHANGE',
      resource: 'AUTH',
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status,
      errorMessage,
    });
  },

  /**
   * Log application submission
   */
  async logApplicationSubmission(req: Request, userId: string, applicationId: string): Promise<void> {
    await this.log({
      userId,
      action: 'APPLICATION_SUBMIT',
      resource: 'APPLICATION',
      resourceId: applicationId,
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status: 'success',
    });
  },

  /**
   * Log payment initiation
   */
  async logPaymentInitiation(req: Request, userId: string, applicationId: string, amount: number, paymentMethod: string): Promise<void> {
    await this.log({
      userId,
      action: 'PAYMENT_INITIATE',
      resource: 'PAYMENT',
      resourceId: applicationId,
      ipAddress: req.ip || req.socket.remoteAddress,
      userAgent: req.get('user-agent'),
      status: 'success',
      details: {
        amount,
        paymentMethod,
      },
    });
  },
};

/**
 * Get audit trail for a resource
 */
export const getAuditTrail = async (resourceId: string, resourceType?: string) => {
  try {
    const query: any = { entityId: resourceId };
    if (resourceType) {
      query.entityType = resourceType.toLowerCase();
    }
    
    const auditLogs = await AuditTrail.find(query)
      .sort({ timestamp: -1 })
      .limit(100);
    
    return auditLogs;
  } catch (error) {
    console.error('Failed to fetch audit trail:', error);
    return [];
  }
};