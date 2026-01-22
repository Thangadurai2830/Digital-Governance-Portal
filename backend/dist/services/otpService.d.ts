/**
 * Generate a random 6-digit OTP
 */
export declare const generateOTP: () => string;
/**
 * Send OTP via email
 */
export declare const sendOTPEmail: (email: string, otp: string, type: "registration" | "password_reset" | "email_verification") => Promise<void>;
/**
 * Create and send OTP
 */
export declare const createAndSendOTP: (email: string, type: "registration" | "password_reset" | "email_verification") => Promise<string>;
/**
 * Verify OTP
 */
export declare const verifyOTP: (email: string, otp: string, type: "registration" | "password_reset" | "email_verification") => Promise<boolean>;
/**
 * Check if OTP exists and is valid
 */
export declare const checkOTP: (email: string, type: "registration" | "password_reset" | "email_verification") => Promise<boolean>;
