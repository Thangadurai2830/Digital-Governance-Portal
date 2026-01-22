import { authService } from '../authService';
import apiClient from '../apiClient';
import { tokenService } from '../apiClient';

jest.mock('../apiClient');
jest.mock('../apiClient', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
    get: jest.fn(),
  },
  tokenService: {
    setTokens: jest.fn(),
    clearTokens: jest.fn(),
    getAccessToken: jest.fn(),
    getRefreshToken: jest.fn(),
  },
}));

const mockedApiClient = apiClient as jest.Mocked<typeof apiClient>;
const mockedTokenService = tokenService as jest.Mocked<typeof tokenService>;

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should login user and store tokens', async () => {
      const mockResponse = {
        data: {
          message: 'Login successful',
          data: {
            user: {
              _id: '1',
              email: 'test@example.com',
              role: 'citizen',
            },
            tokens: {
              accessToken: 'access-token',
              refreshToken: 'refresh-token',
              expiresIn: 3600,
            },
          },
        },
      };

      mockedApiClient.post.mockResolvedValue(mockResponse as any);

      const result = await authService.login({
        email: 'test@example.com',
        password: 'password123',
      });

      expect(mockedApiClient.post).toHaveBeenCalledWith('/auth/login', {
        email: 'test@example.com',
        password: 'password123',
      });
      expect(mockedTokenService.setTokens).toHaveBeenCalledWith(
        'access-token',
        'refresh-token',
        3600
      );
      expect(result).toEqual(mockResponse.data);
    });

    it('should handle login errors', async () => {
      const error = new Error('Invalid credentials');
      mockedApiClient.post.mockRejectedValue(error);

      await expect(
        authService.login({
          email: 'test@example.com',
          password: 'wrong-password',
        })
      ).rejects.toThrow('Invalid credentials');
    });
  });

  describe('register', () => {
    it('should register user and store tokens', async () => {
      const mockResponse = {
        data: {
          message: 'Registration successful',
          data: {
            user: {
              _id: '1',
              email: 'test@example.com',
            },
            tokens: {
              accessToken: 'access-token',
              refreshToken: 'refresh-token',
              expiresIn: 3600,
            },
          },
        },
      };

      mockedApiClient.post.mockResolvedValue(mockResponse as any);

      const registerData = {
        citizenId: 'CIT-001',
        aadhaarNumber: '123456789012',
        email: 'test@example.com',
        password: 'password123',
        otp: '123456',
        profile: {
          firstName: 'John',
          lastName: 'Doe',
          dateOfBirth: '1990-01-01',
          gender: 'male' as const,
          phone: '1234567890',
          address: {
            street: '123 Main St',
            city: 'City',
            state: 'State',
            pincode: '123456',
            country: 'India',
          },
        },
      };

      const result = await authService.register(registerData);

      expect(mockedApiClient.post).toHaveBeenCalledWith('/auth/register', registerData);
      expect(mockedTokenService.setTokens).toHaveBeenCalled();
      expect(result).toEqual(mockResponse.data);
    });
  });

  describe('logout', () => {
    it('should logout user and clear tokens', async () => {
      mockedApiClient.post.mockResolvedValue({ data: { message: 'Logged out' } } as any);

      await authService.logout();

      expect(mockedApiClient.post).toHaveBeenCalledWith('/auth/logout');
      expect(mockedTokenService.clearTokens).toHaveBeenCalled();
    });

    it('should clear tokens even if API call fails', async () => {
      mockedApiClient.post.mockRejectedValue(new Error('Network error'));

      await authService.logout();

      expect(mockedTokenService.clearTokens).toHaveBeenCalled();
    });
  });

  describe('getProfile', () => {
    it('should fetch user profile', async () => {
      const mockResponse = {
        data: {
          message: 'Profile retrieved',
          data: {
            user: {
              _id: '1',
              email: 'test@example.com',
              role: 'citizen',
            },
          },
        },
      };

      mockedApiClient.get.mockResolvedValue(mockResponse as any);

      const result = await authService.getProfile();

      expect(mockedApiClient.get).toHaveBeenCalledWith('/auth/profile');
      expect(result).toEqual(mockResponse.data.data.user);
    });
  });
});

