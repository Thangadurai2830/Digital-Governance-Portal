"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkOTP = exports.verifyOTP = exports.createAndSendOTP = exports.sendOTPEmail = exports.generateOTP = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const OTP_1 = __importDefault(require("../models/OTP"));
// Email transporter configuration
const createTransporter = () => {
    // For development, use Gmail or configure SMTP
    // In production, use proper SMTP service like SendGrid, AWS SES, etc.
    return nodemailer_1.default.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER || '',
            pass: process.env.SMTP_PASS || '',
        },
    });
};
/**
 * Generate a random 6-digit OTP
 */
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};
exports.generateOTP = generateOTP;
/**
 * Send OTP via email
 */
const sendOTPEmail = async (email, otp, type) => {
    try {
        const transporter = createTransporter();
        let subject = '';
        let html = '';
        switch (type) {
            case 'registration':
                subject = 'Verify Your Email - Digital Governance Portal';
                html = `
          <h2>Email Verification</h2>
          <p>Thank you for registering with Digital Governance Portal.</p>
          <p>Your OTP for email verification is: <strong>${otp}</strong></p>
          <p>This OTP will expire in 10 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
        `;
                break;
            case 'password_reset':
                subject = 'Password Reset - Digital Governance Portal';
                html = `
          <h2>Password Reset Request</h2>
          <p>You have requested to reset your password.</p>
          <p>Your OTP is: <strong>${otp}</strong></p>
          <p>This OTP will expire in 10 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
        `;
                break;
            case 'email_verification':
                subject = 'Verify Your Email - Digital Governance Portal';
                html = `
          <h2>Email Verification</h2>
          <p>Your verification OTP is: <strong>${otp}</strong></p>
          <p>This OTP will expire in 10 minutes.</p>
        `;
                break;
        }
        const mailOptions = {
            from: process.env.SMTP_FROM || 'noreply@governance-portal.gov.in',
            to: email,
            subject,
            html,
        };
        await transporter.sendMail(mailOptions);
    }
    catch (error) {
        console.error('Error sending OTP email:', error);
        // In development, log OTP to console
        if (process.env.NODE_ENV === 'development') {
            console.log(`OTP for ${email}: ${otp}`);
        }
        throw new Error('Failed to send OTP email');
    }
};
exports.sendOTPEmail = sendOTPEmail;
/**
 * Create and send OTP
 */
const createAndSendOTP = async (email, type) => {
    // Delete any existing unverified OTPs for this email and type
    await OTP_1.default.deleteMany({ email, type, verified: false });
    // Generate new OTP
    const otp = (0, exports.generateOTP)();
    // Set expiration (10 minutes)
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);
    // Save OTP to database
    await OTP_1.default.create({
        email,
        otp,
        type,
        expiresAt,
        verified: false,
    });
    // Send OTP via email
    try {
        await (0, exports.sendOTPEmail)(email, otp, type);
    }
    catch (error) {
        // If email fails, still save OTP (for development)
        console.error('Email sending failed, but OTP saved:', error);
    }
    return otp;
};
exports.createAndSendOTP = createAndSendOTP;
/**
 * Verify OTP
 */
const verifyOTP = async (email, otp, type) => {
    const otpRecord = await OTP_1.default.findOne({
        email: email.toLowerCase(),
        otp,
        type,
        verified: false,
        expiresAt: { $gt: new Date() },
    });
    if (!otpRecord) {
        return false;
    }
    // Mark OTP as verified
    otpRecord.verified = true;
    await otpRecord.save();
    return true;
};
exports.verifyOTP = verifyOTP;
/**
 * Check if OTP exists and is valid
 */
const checkOTP = async (email, type) => {
    const otpRecord = await OTP_1.default.findOne({
        email: email.toLowerCase(),
        type,
        verified: false,
        expiresAt: { $gt: new Date() },
    });
    return !!otpRecord;
};
exports.checkOTP = checkOTP;
//# sourceMappingURL=otpService.js.map