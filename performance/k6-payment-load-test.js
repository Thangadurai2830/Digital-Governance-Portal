import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Custom metrics
const paymentErrorRate = new Rate('payment_errors');
const paymentSuccessRate = new Rate('payment_success');
const paymentGatewayDuration = new Trend('payment_gateway_duration');
const paymentCallbackDuration = new Trend('payment_callback_duration');

// Test configuration for payment gateway
export const options = {
  stages: [
    { duration: '1m', target: 500 },   // Ramp up to 500 concurrent payments
    { duration: '3m', target: 500 },  // Stay at 500
    { duration: '1m', target: 1000 }, // Ramp up to 1,000
    { duration: '3m', target: 1000 }, // Stay at 1,000
    { duration: '1m', target: 2000 }, // Ramp up to 2,000
    { duration: '5m', target: 2000 }, // Stay at 2,000 (peak payment load)
    { duration: '1m', target: 1000 }, // Ramp down
    { duration: '1m', target: 500 },  // Ramp down
    { duration: '1m', target: 0 },    // Ramp down
  ],
  thresholds: {
    payment_gateway_duration: ['p(95)<2000'], // 95% of payments < 2s
    payment_callback_duration: ['p(95)<1000'], // 95% of callbacks < 1s
    payment_errors: ['rate<0.02'], // Error rate < 2%
    payment_success: ['rate>0.98'], // Success rate > 98%
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';
const API_VERSION = __ENV.API_VERSION || 'v1';

// Test users with valid tokens (pre-authenticated)
const testTokens = [
  'token1',
  'token2',
  'token3',
  // Add pre-authenticated tokens
];

// Test application IDs
const testApplicationIds = [
  'APP-2026-01-0001',
  'APP-2026-01-0002',
  'APP-2026-01-0003',
  // Add test application IDs
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Simulate payment initiation
function initiatePayment(token, applicationId) {
  const startTime = Date.now();
  
  const res = http.post(
    `${BASE_URL}/api/${API_VERSION}/applications/${applicationId}/pay`,
    JSON.stringify({
      paymentMethod: getRandomElement(['upi', 'card', 'netbanking']),
    }),
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'InitiatePayment' },
    }
  );

  const duration = Date.now() - startTime;
  paymentGatewayDuration.add(duration);

  const success = check(res, {
    'payment initiation status is 200': (r) => r.status === 200,
    'payment has payment ID': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.data && body.data.paymentId;
      } catch (e) {
        return false;
      }
    },
  });

  if (success) {
    paymentSuccessRate.add(1);
    paymentErrorRate.add(0);
    
    try {
      const body = JSON.parse(res.body);
      return body.data.paymentId;
    } catch (e) {
      return null;
    }
  } else {
    paymentSuccessRate.add(0);
    paymentErrorRate.add(1);
    return null;
  }
}

// Simulate payment callback (webhook)
function simulatePaymentCallback(paymentId, status) {
  const startTime = Date.now();
  
  // Simulate payment gateway callback
  const res = http.post(
    `${BASE_URL}/api/${API_VERSION}/payments/callback`,
    JSON.stringify({
      paymentId: paymentId,
      status: status, // 'success' or 'failed'
      transactionId: `TXN-${Date.now()}`,
      amount: 1000,
      currency: 'INR',
    }),
    {
      headers: {
        'Content-Type': 'application/json',
        'X-Payment-Gateway': 'test-gateway',
      },
      tags: { name: 'PaymentCallback' },
    }
  );

  const duration = Date.now() - startTime;
  paymentCallbackDuration.add(duration);

  check(res, {
    'callback status is 200': (r) => r.status === 200,
  });
}

export default function () {
  const token = getRandomElement(testTokens);
  const applicationId = getRandomElement(testApplicationIds);
  
  // Initiate payment
  const paymentId = initiatePayment(token, applicationId);
  
  if (paymentId) {
    sleep(0.5);
    
    // Simulate successful payment callback (90% success rate)
    if (Math.random() < 0.9) {
      simulatePaymentCallback(paymentId, 'success');
    } else {
      simulatePaymentCallback(paymentId, 'failed');
    }
  }
  
  sleep(1);
}

export function setup() {
  console.log('💳 Starting payment gateway load test...');
  console.log(`Target: 2,000 concurrent payments`);
  return {};
}

export function teardown(data) {
  console.log('✅ Payment load test completed');
}

