"use strict";
/**
 * Circuit Breaker implementation for external service calls
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ocrServiceBreaker = exports.emailServiceBreaker = exports.documentVerificationBreaker = exports.paymentGatewayBreaker = exports.CircuitState = void 0;
exports.executeWithFallback = executeWithFallback;
var CircuitState;
(function (CircuitState) {
    CircuitState["CLOSED"] = "closed";
    CircuitState["OPEN"] = "open";
    CircuitState["HALF_OPEN"] = "half-open";
})(CircuitState || (exports.CircuitState = CircuitState = {}));
class CircuitBreaker {
    constructor(options) {
        this.state = CircuitState.CLOSED;
        this.failureCount = 0;
        this.lastFailureTime = 0;
        this.successCount = 0;
        this.options = options;
    }
    /**
     * Execute function with circuit breaker protection
     */
    async execute(fn) {
        // Check if circuit should transition
        this.checkState();
        if (this.state === CircuitState.OPEN) {
            throw new Error('Circuit breaker is OPEN - service unavailable');
        }
        try {
            const result = await fn();
            this.onSuccess();
            return result;
        }
        catch (error) {
            this.onFailure();
            throw error;
        }
    }
    /**
     * Check and update circuit state
     */
    checkState() {
        const now = Date.now();
        if (this.state === CircuitState.OPEN) {
            // Check if reset timeout has passed
            if (now - this.lastFailureTime >= this.options.resetTimeout) {
                this.state = CircuitState.HALF_OPEN;
                this.successCount = 0;
                console.log('Circuit breaker: Transitioning to HALF_OPEN');
            }
        }
        else if (this.state === CircuitState.HALF_OPEN) {
            // If we've had enough successes, close the circuit
            if (this.successCount >= 3) {
                this.state = CircuitState.CLOSED;
                this.failureCount = 0;
                console.log('Circuit breaker: Transitioning to CLOSED');
            }
        }
    }
    /**
     * Handle successful request
     */
    onSuccess() {
        if (this.state === CircuitState.HALF_OPEN) {
            this.successCount++;
        }
        else {
            // Reset failure count on success
            this.failureCount = 0;
        }
    }
    /**
     * Handle failed request
     */
    onFailure() {
        this.failureCount++;
        this.lastFailureTime = Date.now();
        if (this.failureCount >= this.options.failureThreshold) {
            this.state = CircuitState.OPEN;
            console.error(`Circuit breaker: OPENED after ${this.failureCount} failures`);
        }
    }
    /**
     * Get current state
     */
    getState() {
        return this.state;
    }
    /**
     * Reset circuit breaker
     */
    reset() {
        this.state = CircuitState.CLOSED;
        this.failureCount = 0;
        this.successCount = 0;
        this.lastFailureTime = 0;
    }
}
// Circuit breakers for different services
exports.paymentGatewayBreaker = new CircuitBreaker({
    failureThreshold: 5,
    resetTimeout: 60000, // 1 minute
    monitoringPeriod: 60000,
});
exports.documentVerificationBreaker = new CircuitBreaker({
    failureThreshold: 3,
    resetTimeout: 30000, // 30 seconds
    monitoringPeriod: 60000,
});
exports.emailServiceBreaker = new CircuitBreaker({
    failureThreshold: 5,
    resetTimeout: 60000,
    monitoringPeriod: 60000,
});
exports.ocrServiceBreaker = new CircuitBreaker({
    failureThreshold: 3,
    resetTimeout: 30000,
    monitoringPeriod: 60000,
});
/**
 * Execute with circuit breaker and fallback
 */
async function executeWithFallback(fn, fallback, breaker) {
    try {
        return await breaker.execute(fn);
    }
    catch (error) {
        console.warn('Primary service failed, using fallback:', error);
        try {
            return await fallback();
        }
        catch (fallbackError) {
            console.error('Fallback also failed:', fallbackError);
            throw fallbackError;
        }
    }
}
//# sourceMappingURL=circuitBreaker.js.map