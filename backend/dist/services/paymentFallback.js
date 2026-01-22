"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.processPaymentWithFallback = processPaymentWithFallback;
exports.retryPayment = retryPayment;
const circuitBreaker_1 = require("../utils/circuitBreaker");
const logger_1 = __importDefault(require("../config/logger"));
/**
 * Primary payment gateway (e.g., Razorpay)
 */
async function primaryPaymentGateway(request) {
    logger_1.default.info('Attempting primary payment gateway', { applicationId: request.applicationId });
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
    return await response.json();
}
/**
 * Fallback payment gateway (e.g., Stripe backup)
 */
async function fallbackPaymentGateway(request) {
    logger_1.default.warn('Using fallback payment gateway', { applicationId: request.applicationId });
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
    return await response.json();
}
/**
 * Offline payment processing (queue for later)
 */
async function queuePaymentForLater(request) {
    logger_1.default.info('Queueing payment for later processing', { applicationId: request.applicationId });
    // Add to queue for processing when gateway is back online
    const { queueService } = require('./queueService');
    await queueService.sendEmail('admin@example.gov.in', 'Payment Queued', 'payment-queued', { applicationId: request.applicationId, amount: request.amount });
    return {
        paymentId: `QUEUED-${Date.now()}`,
        status: 'pending',
        message: 'Payment queued for processing. You will be notified once processed.',
    };
}
/**
 * Process payment with fallback
 */
async function processPaymentWithFallback(request) {
    try {
        // Try primary gateway with circuit breaker
        return await (0, circuitBreaker_1.executeWithFallback)(() => primaryPaymentGateway(request), async () => {
            // If primary fails, try fallback
            try {
                return await fallbackPaymentGateway(request);
            }
            catch (fallbackError) {
                // If fallback also fails, queue for later
                logger_1.default.error('Both payment gateways failed, queueing payment', {
                    applicationId: request.applicationId,
                    error: fallbackError,
                });
                return await queuePaymentForLater(request);
            }
        }, circuitBreaker_1.paymentGatewayBreaker);
    }
    catch (error) {
        logger_1.default.error('Payment processing failed completely', {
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
async function retryPayment(paymentId, request) {
    logger_1.default.info('Retrying payment', { paymentId, applicationId: request.applicationId });
    // Reset circuit breaker if it's been open for a while
    if (circuitBreaker_1.paymentGatewayBreaker.getState() === 'open') {
        circuitBreaker_1.paymentGatewayBreaker.reset();
    }
    return await processPaymentWithFallback(request);
}
//# sourceMappingURL=paymentFallback.js.map