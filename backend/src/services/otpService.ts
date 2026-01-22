import nodemailer from 'nodemailer';
import OTP from '../models/OTP';

// Email transporter configuration
const createTransporter = () => {
  // For development, use Gmail or configure SMTP
  // In production, use proper SMTP service like SendGrid, AWS SES, etc.
  return nodemailer.createTransport({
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
export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send OTP via email
 */
export const sendOTPEmail = async (
  email: string,
  otp: string,
  type: 'registration' | 'password_reset' | 'email_verification'
): Promise<void> => {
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
  } catch (error) {
    console.error('Error sending OTP email:', error);
    // In development, log OTP to console
    if (process.env.NODE_ENV === 'development') {
      console.log(`OTP for ${email}: ${otp}`);
    }
    throw new Error('Failed to send OTP email');
  }
};

/**
 * Create and send OTP
 */
export const createAndSendOTP = async (
  email: string,
  type: 'registration' | 'password_reset' | 'email_verification'
): Promise<string> => {
  // Delete any existing unverified OTPs for this email and type
  await OTP.deleteMany({ email, type, verified: false });

  // Generate new OTP
  const otp = generateOTP();

  // Set expiration (10 minutes)
  const expiresAt = new Date();
  expiresAt.setMinutes(expiresAt.getMinutes() + 10);

  // Save OTP to database
  await OTP.create({
    email,
    otp,
    type,
    expiresAt,
    verified: false,
  });

  // Send OTP via email
  try {
    await sendOTPEmail(email, otp, type);
  } catch (error) {
    // If email fails, still save OTP (for development)
    console.error('Email sending failed, but OTP saved:', error);
  }

  return otp;
};

/**
 * Verify OTP
 */
export const verifyOTP = async (
  email: string,
  otp: string,
  type: 'registration' | 'password_reset' | 'email_verification'
): Promise<boolean> => {
  const otpRecord = await OTP.findOne({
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

/**
 * Check if OTP exists and is valid
 */
export const checkOTP = async (
  email: string,
  type: 'registration' | 'password_reset' | 'email_verification'
): Promise<boolean> => {
  const otpRecord = await OTP.findOne({
    email: email.toLowerCase(),
    type,
    verified: false,
    expiresAt: { $gt: new Date() },
  });

  return !!otpRecord;
};

