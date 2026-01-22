"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifySLAEscalation = exports.notifyWorkflowStep = exports.notifyApplicationStatusUpdate = exports.notifyUser = exports.sendEmailNotification = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
// Temporarily disabled - unused imports
// import { emailServiceBreaker, executeWithFallback } from '../utils/circuitBreaker';
// import { queueService } from './queueService';
const User_1 = __importDefault(require("../models/User"));
// Email transporter (reuse from OTP service)
const createTransporter = () => {
    return nodemailer_1.default.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
            user: process.env.SMTP_USER || '',
            pass: process.env.SMTP_PASS || '',
        },
    });
};
/**
 * Send email notification
 */
const sendEmailNotification = async (data) => {
    try {
        const transporter = createTransporter();
        const mailOptions = {
            from: process.env.SMTP_FROM || 'noreply@governance-portal.gov.in',
            to: Array.isArray(data.to) ? data.to.join(', ') : data.to,
            subject: data.subject,
            html: data.html,
        };
        await transporter.sendMail(mailOptions);
    }
    catch (error) {
        console.error('Failed to send email notification:', error);
        // In development, log to console
        if (process.env.NODE_ENV === 'development') {
            console.log('Email notification:', data);
        }
    }
};
exports.sendEmailNotification = sendEmailNotification;
/**
 * Send notification to user
 */
const notifyUser = async (userId, subject, message) => {
    try {
        const user = await User_1.default.findById(userId);
        if (!user || !user.email) {
            return;
        }
        await (0, exports.sendEmailNotification)({
            to: user.email,
            subject,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">${subject}</h2>
          <p style="color: #666; line-height: 1.6;">${message}</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">
            This is an automated notification from Digital Governance Portal.
          </p>
        </div>
      `,
        });
    }
    catch (error) {
        console.error('Failed to notify user:', error);
    }
};
exports.notifyUser = notifyUser;
/**
 * Send application status update notification
 */
const notifyApplicationStatusUpdate = async (userId, applicationId, status, message) => {
    const statusMessages = {
        submitted: 'Your application has been submitted successfully and is under review.',
        'in-review': 'Your application is currently being reviewed by the department.',
        approved: 'Congratulations! Your application has been approved.',
        rejected: 'Your application has been rejected. Please check the details.',
    };
    const subject = `Application ${status.charAt(0).toUpperCase() + status.slice(1)} - ${applicationId}`;
    const notificationMessage = message || statusMessages[status] || 'Your application status has been updated.';
    await (0, exports.notifyUser)(userId, subject, `
    <p>Application ID: <strong>${applicationId}</strong></p>
    <p>Status: <strong>${status}</strong></p>
    <p>${notificationMessage}</p>
    <p>You can track your application status by logging into the portal.</p>
  `);
};
exports.notifyApplicationStatusUpdate = notifyApplicationStatusUpdate;
/**
 * Send workflow step notification
 */
const notifyWorkflowStep = async (userId, applicationId, stepName, department, status) => {
    const subject = `Workflow Update - ${applicationId}`;
    const message = `
    <p>Your application <strong>${applicationId}</strong> has moved to the next step:</p>
    <ul>
      <li><strong>Step:</strong> ${stepName}</li>
      <li><strong>Department:</strong> ${department}</li>
      <li><strong>Status:</strong> ${status}</li>
    </ul>
    <p>We will notify you once this step is completed.</p>
  `;
    await (0, exports.notifyUser)(userId, subject, message);
};
exports.notifyWorkflowStep = notifyWorkflowStep;
/**
 * Send SLA escalation notification
 */
const notifySLAEscalation = async (userId, applicationId, daysDelayed) => {
    const subject = `SLA Alert - Application ${applicationId}`;
    const message = `
    <p>Your application <strong>${applicationId}</strong> has exceeded the estimated processing time.</p>
    <p><strong>Days Delayed:</strong> ${daysDelayed}</p>
    <p>The application has been escalated to ensure timely processing.</p>
    <p>We apologize for the delay and will keep you updated.</p>
  `;
    await (0, exports.notifyUser)(userId, subject, message);
};
exports.notifySLAEscalation = notifySLAEscalation;
//# sourceMappingURL=notificationService.js.map