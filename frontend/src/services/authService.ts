import apiClient, { tokenService } from './apiClient';

export interface User {
  _id: string;
  citizenId: string;
  aadhaarNumber: string;
  email: string;
  role: 'citizen' | 'department_officer' | 'admin' | 'system';
  profile: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: 'male' | 'female' | 'other';
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    };
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  citizenId: string;
  aadhaarNumber: string;
  email: string;
  password: string;
  otp: string;
  profile: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    gender: 'male' | 'female' | 'other';
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    };
  };
}

export interface AuthResponse {
  message: string;
  data: {
    user: User;
    tokens: AuthTokens;
  };
}

// Export tokenService for use in other files
export { tokenService };

/**
 * Authentication service
 */
export const authService = {
  /**
   * Send OTP for registration
   */
  sendRegistrationOTP: async (email: string) => {
    const response = await apiClient.post('/auth/send-otp', { email });
    return response.data;
  },

  /**
   * Register a new user with OTP
   */
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    if (response.data.data.tokens) {
      const { accessToken, refreshToken, expiresIn } = response.data.data.tokens;
      tokenService.setTokens(accessToken, refreshToken, expiresIn);
    }
    return response.data;
  },

  /**
   * Send OTP for password reset
   */
  sendPasswordResetOTP: async (email: string) => {
    const response = await apiClient.post('/auth/forgot-password', { email });
    return response.data;
  },

  /**
   * Reset password with OTP
   */
  resetPassword: async (email: string, otp: string, newPassword: string) => {
    const response = await apiClient.post('/auth/reset-password', {
      email,
      otp,
      newPassword,
    });
    return response.data;
  },

  /**
   * Login user
   */
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    if (response.data.data.tokens) {
      const { accessToken, refreshToken, expiresIn } = response.data.data.tokens;
      tokenService.setTokens(accessToken, refreshToken, expiresIn);
    }
    return response.data;
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      tokenService.clearTokens();
    }
  },

  /**
   * Get current user profile
   */
  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<{ message: string; data: { user: User } }>('/auth/profile');
    return response.data.data.user;
  },

  /**
   * Refresh access token
   */
  refreshToken: async (): Promise<AuthTokens> => {
    const refreshToken = tokenService.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    const response = await apiClient.post<{ message: string; data: { tokens: AuthTokens } }>(
      '/auth/refresh-token',
      { refreshToken }
    );
    const { accessToken, refreshToken: newRefreshToken, expiresIn } = response.data.data.tokens;
    tokenService.setTokens(accessToken, newRefreshToken, expiresIn);
    return response.data.data.tokens;
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: (): boolean => {
    const token = tokenService.getAccessToken();
    return !!token && !tokenService.isTokenExpired();
  },
};

export default apiClient;

