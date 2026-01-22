import apiClient from './apiClient';

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet';

export interface PaymentOption {
  method: PaymentMethod;
  label: string;
  icon: string;
  enabled: boolean;
}

export interface PaymentRequest {
  applicationId: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  upiId?: string;
  cardDetails?: {
    number: string;
    expiry: string;
    cvv: string;
    name: string;
  };
  netbankingDetails?: {
    bank: string;
  };
}

export interface PaymentResponse {
  paymentId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  paymentUrl?: string;
  receiptUrl?: string;
  createdAt: string;
}

export interface PaymentReceipt {
  receiptId: string;
  paymentId: string;
  applicationId: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethod;
  transactionId: string;
  paidAt: string;
  receiptUrl: string;
}

export const paymentService = {
  /**
   * Get available payment options
   */
  getPaymentOptions: async (): Promise<PaymentOption[]> => {
    // In production, fetch from API
    return [
      { method: 'upi', label: 'UPI', icon: '📱', enabled: true },
      { method: 'card', label: 'Credit/Debit Card', icon: '💳', enabled: true },
      { method: 'netbanking', label: 'Net Banking', icon: '🏦', enabled: true },
      { method: 'wallet', label: 'Wallet', icon: '👛', enabled: false },
    ];
  },

  /**
   * Initiate payment
   */
  initiatePayment: async (request: PaymentRequest): Promise<PaymentResponse> => {
    const response = await apiClient.post('/payments/initiate', request);
    return response.data.data;
  },

  /**
   * Get payment status
   */
  getPaymentStatus: async (paymentId: string): Promise<PaymentResponse> => {
    const response = await apiClient.get(`/payments/${paymentId}/status`);
    return response.data.data;
  },

  /**
   * Verify payment
   */
  verifyPayment: async (paymentId: string, transactionId: string): Promise<PaymentResponse> => {
    const response = await apiClient.post(`/payments/${paymentId}/verify`, { transactionId });
    return response.data.data;
  },

  /**
   * Download receipt
   */
  downloadReceipt: async (paymentId: string): Promise<Blob> => {
    const response = await apiClient.get(`/payments/${paymentId}/receipt`, {
      responseType: 'blob',
    });
    return response.data;
  },

  /**
   * Get payment history
   */
  getPaymentHistory: async (applicationId?: string): Promise<PaymentReceipt[]> => {
    const params = applicationId ? { applicationId } : {};
    const response = await apiClient.get('/payments/history', { params });
    return response.data.data.payments || [];
  },
};

