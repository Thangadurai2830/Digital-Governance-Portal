/**
 * Payment gateway fallback mechanisms
 */
interface PaymentRequest {
    applicationId: string;
    amount: number;
    currency: string;
    paymentMethod: string;
}
interface PaymentResponse {
    paymentId: string;
    status: 'success' | 'failed' | 'pending';
    transactionId?: string;
    message?: string;
}
/**
 * Process payment with fallback
 */
export declare function processPaymentWithFallback(request: PaymentRequest): Promise<PaymentResponse>;
/**
 * Retry failed payment
 */
export declare function retryPayment(paymentId: string, request: PaymentRequest): Promise<PaymentResponse>;
export {};
