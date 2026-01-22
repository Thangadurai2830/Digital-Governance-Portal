"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAuditTrail = exports.auditService = void 0;
const models_1 = require("../models");
/**
 * Audit logging service
 */
exports.auditService = {
    /**
     * Log an audit event
     */
    async log(data) {
        try {
            await models_1.AuditTrail.create({
                entityType: data.resource?.toLowerCase() || 'application',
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
        }
        catch (error) {
            // Log to console if database logging fails
            console.error('Failed to create audit log:', error);
            console.error('Audit data:', data);
        }
    },
    /**
     * Log login attempt
     */
    async logLoginAttempt(req, userId, status, errorMessage) {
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
    async logLogout(req, userId) {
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
    async logFileDownload(req, userId, documentId, fileName) {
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
    async logFileUpload(req, userId, documentId, fileName, fileSize) {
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
    async logSensitiveOperation(req, userId, action, resource, resourceId, details) {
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
    async logPasswordChange(req, userId, status, errorMessage) {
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
    async logApplicationSubmission(req, userId, applicationId) {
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
    async logPaymentInitiation(req, userId, applicationId, amount, paymentMethod) {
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
const getAuditTrail = async (resourceId, resourceType) => {
    try {
        const query = { entityId: resourceId };
        if (resourceType) {
            query.entityType = resourceType.toLowerCase();
        }
        const auditLogs = await models_1.AuditTrail.find(query)
            .sort({ timestamp: -1 })
            .limit(100);
        return auditLogs;
    }
    catch (error) {
        console.error('Failed to fetch audit trail:', error);
        return [];
    }
};
exports.getAuditTrail = getAuditTrail;
//# sourceMappingURL=auditService.js.map