import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');

// Test configuration
export const options = {
  stages: [
    { duration: '30s', target: 20 }, // Ramp up to 20 users
    { duration: '1m', target: 20 },  // Stay at 20 users
    { duration: '30s', target: 50 },  // Ramp up to 50 users
    { duration: '1m', target: 50 },   // Stay at 50 users
    { duration: '30s', target: 0 },   // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests should be below 500ms
    http_req_failed: ['rate<0.01'],   // Error rate should be less than 1%
    errors: ['rate<0.01'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000/api/v1';

// Test data
const testUser = {
  email: 'loadtest@example.com',
  password: 'password123',
};

export default function () {
  // Test 1: Health check
  let res = http.get(`${BASE_URL}/health`);
  check(res, {
    'health check status is 200': (r) => r.status === 200,
  }) || errorRate.add(1);

  sleep(1);

  // Test 2: Login
  res = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email: testUser.email,
      password: testUser.password,
    }),
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  
  const loginSuccess = check(res, {
    'login status is 200': (r) => r.status === 200,
    'login has token': (r) => {
      const body = JSON.parse(r.body);
      return body.data && body.data.tokens && body.data.tokens.accessToken;
    },
  });

  if (!loginSuccess) {
    errorRate.add(1);
    return;
  }

  const token = JSON.parse(res.body).data.tokens.accessToken;

  sleep(1);

  // Test 3: Get services
  res = http.get(`${BASE_URL}/services`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  check(res, {
    'get services status is 200': (r) => r.status === 200,
    'get services has data': (r) => {
      const body = JSON.parse(r.body);
      return body.data && body.data.services;
    },
  }) || errorRate.add(1);

  sleep(1);

  // Test 4: Get user applications
  res = http.get(`${BASE_URL}/applications`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  check(res, {
    'get applications status is 200': (r) => r.status === 200,
  }) || errorRate.add(1);

  sleep(1);
}

export function handleSummary(data) {
  return {
    'stdout': JSON.stringify(data),
    'summary.json': JSON.stringify(data),
  };
}

