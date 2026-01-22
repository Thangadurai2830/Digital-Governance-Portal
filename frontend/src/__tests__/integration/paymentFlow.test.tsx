import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { PaymentGateway } from '../../components/Payment/PaymentGateway';
import { paymentService } from '../../services/paymentService';

// Mock payment service
jest.mock('../../services/paymentService');
const mockedPaymentService = paymentService as jest.Mocked<typeof paymentService>;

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
        <BrowserRouter>{component}</BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

describe('Payment Processing Flow', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockedPaymentService.getPaymentOptions.mockResolvedValue([
      { method: 'upi', label: 'UPI', icon: '📱', enabled: true },
      { method: 'card', label: 'Credit/Debit Card', icon: '💳', enabled: true },
      { method: 'netbanking', label: 'Net Banking', icon: '🏦', enabled: true },
    ]);
  });

  it('should complete UPI payment flow', async () => {
    const onPaymentSuccess = jest.fn();
    const onPaymentCancel = jest.fn();

    mockedPaymentService.initiatePayment.mockResolvedValue({
      paymentId: 'PAY-001',
      status: 'completed',
      amount: 5000,
      currency: 'INR',
      paymentMethod: 'upi',
      transactionId: 'TXN-001',
      createdAt: new Date().toISOString(),
    });

    renderWithProviders(
      <PaymentGateway
        applicationId="APP-001"
        amount={5000}
        onPaymentSuccess={onPaymentSuccess}
        onPaymentCancel={onPaymentCancel}
      />
    );

    // Wait for payment options to load
    await waitFor(() => {
      expect(screen.getByText(/upi/i)).toBeInTheDocument();
    });

    // Select UPI payment method
    const upiButton = screen.getByText(/upi/i).closest('button');
    if (upiButton) {
      fireEvent.click(upiButton);
    }

    // Enter UPI ID
    const upiInput = screen.getByLabelText(/upi id/i);
    fireEvent.change(upiInput, { target: { value: 'test@upi' } });

    // Submit payment
    const payButton = screen.getByRole('button', { name: /pay/i });
    fireEvent.click(payButton);

    // Verify payment was initiated
    await waitFor(() => {
      expect(mockedPaymentService.initiatePayment).toHaveBeenCalledWith(
        expect.objectContaining({
          applicationId: 'APP-001',
          amount: 5000,
          paymentMethod: 'upi',
          upiId: 'test@upi',
        })
      );
    });
  });

  it('should complete card payment flow', async () => {
    const onPaymentSuccess = jest.fn();

    mockedPaymentService.initiatePayment.mockResolvedValue({
      paymentId: 'PAY-001',
      status: 'completed',
      amount: 5000,
      currency: 'INR',
      paymentMethod: 'card',
      transactionId: 'TXN-001',
      createdAt: new Date().toISOString(),
    });

    renderWithProviders(
      <PaymentGateway
        applicationId="APP-001"
        amount={5000}
        onPaymentSuccess={onPaymentSuccess}
        onPaymentCancel={jest.fn()}
      />
    );

    await waitFor(() => {
      expect(screen.getByText(/card/i)).toBeInTheDocument();
    });

    // Select card payment
    const cardButton = screen.getByText(/card/i).closest('button');
    if (cardButton) {
      fireEvent.click(cardButton);
    }

    // Fill card details
    fireEvent.change(screen.getByLabelText(/card number/i), {
      target: { value: '1234567890123456' },
    });
    fireEvent.change(screen.getByLabelText(/expiry/i), {
      target: { value: '12/25' },
    });
    fireEvent.change(screen.getByLabelText(/cvv/i), {
      target: { value: '123' },
    });
    fireEvent.change(screen.getByLabelText(/cardholder name/i), {
      target: { value: 'John Doe' },
    });

    // Submit payment
    const payButton = screen.getByRole('button', { name: /pay/i });
    fireEvent.click(payButton);

    await waitFor(() => {
      expect(mockedPaymentService.initiatePayment).toHaveBeenCalled();
    });
  });
});

