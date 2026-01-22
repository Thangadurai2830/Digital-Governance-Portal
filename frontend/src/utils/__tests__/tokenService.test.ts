import { tokenService } from '../../services/apiClient';

// Mock localStorage
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('tokenService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('getAccessToken', () => {
    it('should return null when no token is stored', () => {
      expect(tokenService.getAccessToken()).toBeNull();
    });

    it('should return stored access token', () => {
      localStorage.setItem('accessToken', 'test-token');
      expect(tokenService.getAccessToken()).toBe('test-token');
    });
  });

  describe('getRefreshToken', () => {
    it('should return null when no refresh token is stored', () => {
      expect(tokenService.getRefreshToken()).toBeNull();
    });

    it('should return stored refresh token', () => {
      localStorage.setItem('refreshToken', 'refresh-token');
      expect(tokenService.getRefreshToken()).toBe('refresh-token');
    });
  });

  describe('setTokens', () => {
    it('should store access token, refresh token, and expiry', () => {
      tokenService.setTokens('access-token', 'refresh-token', 3600);

      expect(localStorage.getItem('accessToken')).toBe('access-token');
      expect(localStorage.getItem('refreshToken')).toBe('refresh-token');
      expect(localStorage.getItem('tokenExpiry')).toBeTruthy();
    });

    it('should calculate expiry time correctly', () => {
      const now = Date.now();
      jest.spyOn(Date, 'now').mockReturnValue(now);

      tokenService.setTokens('access-token', 'refresh-token', 3600);

      const expiryTime = parseInt(localStorage.getItem('tokenExpiry') || '0', 10);
      expect(expiryTime).toBe(now + 3600 * 1000);
    });
  });

  describe('clearTokens', () => {
    it('should remove all tokens from storage', () => {
      localStorage.setItem('accessToken', 'token');
      localStorage.setItem('refreshToken', 'refresh');
      localStorage.setItem('tokenExpiry', '123456');

      tokenService.clearTokens();

      expect(localStorage.getItem('accessToken')).toBeNull();
      expect(localStorage.getItem('refreshToken')).toBeNull();
      expect(localStorage.getItem('tokenExpiry')).toBeNull();
    });
  });

  describe('isTokenExpired', () => {
    it('should return true when no expiry time is stored', () => {
      expect(tokenService.isTokenExpired()).toBe(true);
    });

    it('should return true when token is expired', () => {
      const pastTime = Date.now() - 1000;
      localStorage.setItem('tokenExpiry', pastTime.toString());
      expect(tokenService.isTokenExpired()).toBe(true);
    });

    it('should return false when token is not expired', () => {
      const futureTime = Date.now() + 3600000;
      localStorage.setItem('tokenExpiry', futureTime.toString());
      expect(tokenService.isTokenExpired()).toBe(false);
    });
  });
});

