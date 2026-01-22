import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { AuthProvider } from '../../context/AuthContext';
import Register from '../../pages/Register';
import Login from '../../pages/Login';
import { authService } from '../../services/authService';

// Mock authService
jest.mock('../../services/authService');
const mockedAuthService = authService as jest.Mocked<typeof authService>;

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>{component}</BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

describe('User Registration Flow', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should complete user registration flow', async () => {
    // Mock OTP sending
    mockedAuthService.sendRegistrationOTP.mockResolvedValue({
      message: 'OTP sent successfully',
    } as any);

    // Mock registration
    mockedAuthService.register.mockResolvedValue({
      message: 'Registration successful',
      data: {
        user: {
          _id: '1',
          email: 'test@example.com',
          role: 'citizen',
        },
        tokens: {
          accessToken: 'token',
          refreshToken: 'refresh',
          expiresIn: 3600,
        },
      },
    } as any);

    renderWithProviders(<Register />);

    // Fill registration form
    fireEvent.change(screen.getByLabelText(/citizen id/i), {
      target: { value: 'CIT-001' },
    });
    fireEvent.change(screen.getByLabelText(/aadhaar number/i), {
      target: { value: '123456789012' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: 'John' },
    });
    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: 'Doe' },
    });
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { value: '1234567890' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'password123' },
    });
    fireEvent.change(screen.getByLabelText(/confirm password/i), {
      target: { value: 'password123' },
    });

    // Submit form to send OTP
    const sendOtpButton = screen.getByRole('button', { name: /send otp/i });
    fireEvent.click(sendOtpButton);

    // Wait for OTP input to appear
    await waitFor(() => {
      expect(mockedAuthService.sendRegistrationOTP).toHaveBeenCalledWith('test@example.com');
    });

    // Enter OTP
    const otpInputs = screen.getAllByRole('textbox').filter((input) =>
      input.getAttribute('aria-label')?.includes('digit')
    );
    otpInputs.forEach((input, index) => {
      fireEvent.change(input, { target: { value: String(index + 1) } });
    });

    // Submit registration
    const submitButton = screen.getByRole('button', { name: /verify.*register/i });
    fireEvent.click(submitButton);

    // Verify registration was called
    await waitFor(() => {
      expect(mockedAuthService.register).toHaveBeenCalled();
    });
  });
});

describe('User Login Flow', () => {
  it('should complete user login flow', async () => {
    mockedAuthService.login.mockResolvedValue({
      message: 'Login successful',
      data: {
        user: {
          _id: '1',
          email: 'test@example.com',
          role: 'citizen',
        },
        tokens: {
          accessToken: 'token',
          refreshToken: 'refresh',
          expiresIn: 3600,
        },
      },
    } as any);

    renderWithProviders(<Login />);

    // Fill login form
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/password/i), {
      target: { value: 'password123' },
    });

    // Submit form
    const loginButton = screen.getByRole('button', { name: /login/i });
    fireEvent.click(loginButton);

    // Verify login was called
    await waitFor(() => {
      expect(mockedAuthService.login).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });
});

