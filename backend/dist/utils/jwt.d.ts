import { UserRole } from '../types/models';
export interface TokenPayload {
    userId: string;
    email: string;
    role: UserRole;
    citizenId: string;
}
export interface TokenResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}
/**
 * Generate access token
 */
export declare const generateAccessToken: (payload: TokenPayload) => string;
/**
 * Generate refresh token
 */
export declare const generateRefreshToken: (payload: TokenPayload) => string;
/**
 * Generate both access and refresh tokens
 */
export declare const generateTokens: (payload: TokenPayload) => TokenResponse;
/**
 * Verify access token
 */
export declare const verifyAccessToken: (token: string) => TokenPayload;
/**
 * Verify refresh token
 */
export declare const verifyRefreshToken: (token: string) => TokenPayload;
/**
 * Decode token without verification (for debugging)
 */
export declare const decodeToken: (token: string) => TokenPayload | null;
