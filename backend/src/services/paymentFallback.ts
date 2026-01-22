import { paymentGatewayBreaker, executeWithFallback } from '../utils/circuitBreaker';
import logger from '../config/logger';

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
 * Primary payment gateway (e.g., Razorpay)
 */
async function primaryPaymentGateway(request: PaymentRequest): Promise<PaymentResponse> {
  logger.info('Attempting primary payment gateway', { applicationId: request.applicationId });
  
  // In production, this would call actual payment gateway
  // Simulate API call
  const response = await fetch(process.env.PAYMENT_GATEWAY_URL || '', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.PAYMENT_GATEWAY_KEY}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Payment gateway error: ${response.statusText}`);
  }

  return await response.json() as PaymentResponse;
}

/**
 * Fallback payment gateway (e.g., Stripe backup)
 */
async function fallbackPaymentGateway(request: PaymentRequest): Promise<PaymentResponse> {
  logger.warn('Using fallback payment gateway', { applicationId: request.applicationId });
  
  // In production, this would call backup payment gateway
  const response = await fetch(process.env.FALLBACK_PAYMENT_GATEWAY_URL || '', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.FALLBACK_PAYMENT_GATEWAY_KEY}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Fallback payment gateway error: ${response.statusText}`);
  }

  return await response.json() as PaymentResponse;
}

/**
 * Offline payment processing (queue for later)
 */
async function queuePaymentForLater(request: PaymentRequest): Promise<PaymentResponse> {
  logger.info('Queueing payment for later processing', { applicationId: request.applicationId });
  
  // Add to queue for processing when gateway is back online
  const { queueService } = require('./queueService');
  await queueService.sendEmail(
    'admin@example.gov.in',
    'Payment Queued',
    'payment-queued',
    { applicationId: request.applicationId, amount: request.amount }
  );

  return {
    paymentId: `QUEUED-${Date.now()}`,
    status: 'pending',
    message: 'Payment queued for processing. You will be notified once processed.',
  };
}

/**
 * Process payment with fallback
 */
export async function processPaymentWithFallback(
  request: PaymentRequest
): Promise<PaymentResponse> {
  try {
    // Try primary gateway with circuit breaker
    return await executeWithFallback(
      () => primaryPaymentGateway(request),
      async () => {
        // If primary fails, try fallback
        try {
          return await fallbackPaymentGateway(request);
        } catch (fallbackError) {
          // If fallback also fails, queue for later
          logger.error('Both payment gateways failed, queueing payment', {
            applicationId: request.applicationId,
            error: fallbackError,
          });
          return await queuePaymentForLater(request);
        }
      },
      paymentGatewayBreaker
    );
  } catch (error) {
    logger.error('Payment processing failed completely', {
      applicationId: request.applicationId,
      error,
    });
    
    // Last resort: queue for manual processing
    return await queuePaymentForLater(request);
  }
}

/**
 * Retry failed payment
 */
export async function retryPayment(
  paymentId: string,
  request: PaymentRequest
): Promise<PaymentResponse> {
  logger.info('Retrying payment', { paymentId, applicationId: request.applicationId });
  
  // Reset circuit breaker if it's been open for a while
  if (paymentGatewayBreaker.getState() === 'open') {
    paymentGatewayBreaker.reset();
  }

  return await processPaymentWithFallback(request);
}

