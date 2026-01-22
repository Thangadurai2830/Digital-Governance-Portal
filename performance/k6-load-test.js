import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');
const loginDuration = new Trend('login_duration');
const applicationCreateDuration = new Trend('application_create_duration');
const paymentDuration = new Trend('payment_duration');

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 1000 },   // Ramp up to 1,000 users
    { duration: '5m', target: 1000 },  // Stay at 1,000 users
    { duration: '2m', target: 5000 }, // Ramp up to 5,000 users
    { duration: '5m', target: 5000 }, // Stay at 5,000 users
    { duration: '2m', target: 10000 }, // Ramp up to 10,000 users
    { duration: '10m', target: 10000 }, // Stay at 10,000 users (peak load)
    { duration: '2m', target: 5000 },  // Ramp down to 5,000 users
    { duration: '2m', target: 1000 },  // Ramp down to 1,000 users
    { duration: '2m', target: 0 },     // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<500', 'p(99)<1000'], // 95% of requests < 500ms, 99% < 1s
    http_req_failed: ['rate<0.01'], // Error rate < 1%
    errors: ['rate<0.01'],
    login_duration: ['p(95)<1000'],
    application_create_duration: ['p(95)<2000'],
    payment_duration: ['p(95)<3000'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';
const API_VERSION = __ENV.API_VERSION || 'v1';

// Test data
const testUsers = [
  { email: 'citizen1@test.gov.in', password: 'Test@1234' },
  { email: 'citizen2@test.gov.in', password: 'Test@1234' },
  { email: 'citizen3@test.gov.in', password: 'Test@1234' },
  // Add more test users as needed
];

const testServices = [
  'SRV-000001',
  'SRV-000002',
  'SRV-000003',
];

// Helper function to get random element
function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Helper function to login and get token
function login(email, password) {
  const loginStart = Date.now();
  const loginRes = http.post(
    `${BASE_URL}/api/${API_VERSION}/auth/login`,
    JSON.stringify({
      email: email,
      password: password,
    }),
    {
      headers: { 'Content-Type': 'application/json' },
      tags: { name: 'Login' },
    }
  );

  const loginTime = Date.now() - loginStart;
  loginDuration.add(loginTime);

  const success = check(loginRes, {
    'login status is 200': (r) => r.status === 200,
    'login has token': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.data && body.data.tokens && body.data.tokens.accessToken;
      } catch (e) {
        return false;
      }
    },
  });

  if (!success) {
    errorRate.add(1);
    return null;
  }

  errorRate.add(0);
  const body = JSON.parse(loginRes.body);
  return body.data.tokens.accessToken;
}

// Helper function to get services
function getServices(token) {
  const res = http.get(
    `${BASE_URL}/api/${API_VERSION}/services`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'GetServices' },
    }
  );

  check(res, {
    'services status is 200': (r) => r.status === 200,
    'services has data': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.data && body.data.services;
      } catch (e) {
        return false;
      }
    },
  });

  return res;
}

// Helper function to create application
function createApplication(token, serviceId) {
  const createStart = Date.now();
  const res = http.post(
    `${BASE_URL}/api/${API_VERSION}/applications/create`,
    JSON.stringify({
      serviceId: serviceId,
      additionalInfo: 'Load test application',
    }),
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'CreateApplication' },
    }
  );

  const createTime = Date.now() - createStart;
  applicationCreateDuration.add(createTime);

  const success = check(res, {
    'create application status is 201': (r) => r.status === 201,
    'create application has ID': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.data && body.data.application && body.data.application.applicationId;
      } catch (e) {
        return false;
      }
    },
  });

  if (!success) {
    errorRate.add(1);
    return null;
  }

  errorRate.add(0);
  const body = JSON.parse(res.body);
  return body.data.application.applicationId;
}

// Helper function to get applications
function getApplications(token) {
  const res = http.get(
    `${BASE_URL}/api/${API_VERSION}/applications`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'GetApplications' },
    }
  );

  check(res, {
    'applications status is 200': (r) => r.status === 200,
  });

  return res;
}

// Helper function to get application status
function getApplicationStatus(token, applicationId) {
  const res = http.get(
    `${BASE_URL}/api/${API_VERSION}/applications/${applicationId}/status`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'GetApplicationStatus' },
    }
  );

  check(res, {
    'application status is 200': (r) => r.status === 200,
  });

  return res;
}

// Helper function to initiate payment
function initiatePayment(token, applicationId) {
  const paymentStart = Date.now();
  const res = http.post(
    `${BASE_URL}/api/${API_VERSION}/applications/${applicationId}/pay`,
    JSON.stringify({
      paymentMethod: 'online',
    }),
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      tags: { name: 'InitiatePayment' },
    }
  );

  const paymentTime = Date.now() - paymentStart;
  paymentDuration.add(paymentTime);

  const success = check(res, {
    'payment status is 200': (r) => r.status === 200,
    'payment has payment ID': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.data && body.data.paymentId;
      } catch (e) {
        return false;
      }
    },
  });

  if (!success) {
    errorRate.add(1);
  } else {
    errorRate.add(0);
  }

  return res;
}

// Main test function
export default function () {
  // Select random test user
  const user = getRandomElement(testUsers);
  
  // Login
  const token = login(user.email, user.password);
  if (!token) {
    sleep(1);
    return;
  }

  sleep(1);

  // Get services
  getServices(token);
  sleep(1);

  // Get applications
  getApplications(token);
  sleep(1);

  // Create application (30% of users)
  if (Math.random() < 0.3) {
    const serviceId = getRandomElement(testServices);
    const applicationId = createApplication(token, serviceId);
    
    if (applicationId) {
      sleep(1);
      
      // Get application status
      getApplicationStatus(token, applicationId);
      sleep(1);
      
      // Initiate payment (20% of applications)
      if (Math.random() < 0.2) {
        initiatePayment(token, applicationId);
        sleep(2);
      }
    }
  }

  sleep(1);
}

// Setup function - runs once before all VUs
export function setup() {
  console.log('🚀 Starting load test...');
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`API Version: ${API_VERSION}`);
  console.log(`Target: 10,000 concurrent users`);
  return {};
}

// Teardown function - runs once after all VUs
export function teardown(data) {
  console.log('✅ Load test completed');
}

