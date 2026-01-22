import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { paymentService, PaymentRequest, PaymentResponse } from '../services/paymentService';

export const usePaymentOptions = () => {
  return useQuery({
    queryKey: ['payment-options'],
    queryFn: () => paymentService.getPaymentOptions(),
    staleTime: 60 * 60 * 1000, // 1 hour - payment options don't change often
  });
};

export const usePaymentStatus = (paymentId: string) => {
  return useQuery({
    queryKey: ['payment-status', paymentId],
    queryFn: () => paymentService.getPaymentStatus(paymentId),
    select: (response) => response,
    enabled: !!paymentId,
    refetchInterval: 5000, // Poll every 5 seconds for payment status
  });
};

// Note: useInitiatePayment is exported from useApplications for application payments
// This hook is for direct payment service payments
export const useInitiatePaymentFromService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: PaymentRequest) => paymentService.initiatePayment(request),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['payment-status', variables.applicationId] });
    },
  });
};

export const useVerifyPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, transactionId }: { paymentId: string; transactionId: string }) =>
      paymentService.verifyPayment(paymentId, transactionId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['payment-status', variables.paymentId] });
    },
  });
};

export const usePaymentHistory = (applicationId?: string) => {
  return useQuery({
    queryKey: ['payment-history', applicationId],
    queryFn: () => paymentService.getPaymentHistory(applicationId),
    select: (response) => response,
  });
};

export const useDownloadReceipt = () => {
  return useMutation({
    mutationFn: (paymentId: string) => paymentService.downloadReceipt(paymentId),
  });
};

