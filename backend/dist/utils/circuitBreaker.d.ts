/**
 * Circuit Breaker implementation for external service calls
 */
export interface CircuitBreakerOptions {
    failureThreshold: number;
    resetTimeout: number;
    monitoringPeriod: number;
}
export declare enum CircuitState {
    CLOSED = "closed",// Normal operation
    OPEN = "open",// Failing, reject requests
    HALF_OPEN = "half-open"
}
declare class CircuitBreaker {
    private state;
    private failureCount;
    private lastFailureTime;
    private successCount;
    private options;
    constructor(options: CircuitBreakerOptions);
    /**
     * Execute function with circuit breaker protection
     */
    execute<T>(fn: () => Promise<T>): Promise<T>;
    /**
     * Check and update circuit state
     */
    private checkState;
    /**
     * Handle successful request
     */
    private onSuccess;
    /**
     * Handle failed request
     */
    private onFailure;
    /**
     * Get current state
     */
    getState(): CircuitState;
    /**
     * Reset circuit breaker
     */
    reset(): void;
}
export declare const paymentGatewayBreaker: CircuitBreaker;
export declare const documentVerificationBreaker: CircuitBreaker;
export declare const emailServiceBreaker: CircuitBreaker;
export declare const ocrServiceBreaker: CircuitBreaker;
/**
 * Execute with circuit breaker and fallback
 */
export declare function executeWithFallback<T>(fn: () => Promise<T>, fallback: () => Promise<T>, breaker: CircuitBreaker): Promise<T>;
export {};
