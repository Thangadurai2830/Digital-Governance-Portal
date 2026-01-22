import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend, Rate } from 'k6/metrics';

// Custom metrics
const queryDuration = new Trend('query_duration');
const queryErrorRate = new Rate('query_errors');
const cacheHitRate = new Rate('cache_hits');

export const options = {
  stages: [
    { duration: '2m', target: 5000 },  // Ramp up to 5,000 concurrent queries
    { duration: '5m', target: 5000 }, // Stay at 5,000
    { duration: '2m', target: 10000 }, // Ramp up to 10,000
    { duration: '10m', target: 10000 }, // Stay at 10,000 (peak)
    { duration: '2m', target: 5000 },  // Ramp down
    { duration: '2m', target: 0 },     // Ramp down
  ],
  thresholds: {
    query_duration: ['p(95)<100', 'p(99)<200'], // 95% < 100ms, 99% < 200ms
    query_errors: ['rate<0.01'], // Error rate < 1%
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:5000';
const API_VERSION = __ENV.API_VERSION || 'v1';

// Test tokens
const testTokens = ['token1', 'token2', 'token3'];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Test database queries
function testServiceListQuery(token) {
  const startTime = Date.now();
  
  const res = http.get(
    `${BASE_URL}/api/${API_VERSION}/services`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      tags: { name: 'ServiceListQuery' },
    }
  );

  const duration = Date.now() - startTime;
  queryDuration.add(duration);

  const success = check(res, {
    'service list status is 200': (r) => r.status === 200,
    'service list response time < 200ms': (r) => duration < 200,
  });

  // Check cache header
  const cacheHeader = res.headers['X-Cache'];
  if (cacheHeader === 'HIT') {
    cacheHitRate.add(1);
  } else {
    cacheHitRate.add(0);
  }

  if (!success) {
    queryErrorRate.add(1);
  } else {
    queryErrorRate.add(0);
  }
}

function testServiceDetailQuery(token, serviceId) {
  const startTime = Date.now();
  
  const res = http.get(
    `${BASE_URL}/api/${API_VERSION}/services/${serviceId}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      tags: { name: 'ServiceDetailQuery' },
    }
  );

  const duration = Date.now() - startTime;
  queryDuration.add(duration);

  check(res, {
    'service detail status is 200': (r) => r.status === 200,
    'service detail response time < 150ms': (r) => duration < 150,
  });
}

function testApplicationListQuery(token) {
  const startTime = Date.now();
  
  const res = http.get(
    `${BASE_URL}/api/${API_VERSION}/applications`,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      tags: { name: 'ApplicationListQuery' },
    }
  );

  const duration = Date.now() - startTime;
  queryDuration.add(duration);

  check(res, {
    'application list status is 200': (r) => r.status === 200,
    'application list response time < 300ms': (r) => duration < 300,
  });
}

export default function () {
  const token = getRandomElement(testTokens);
  
  // Mix of different query types
  const queryType = Math.random();
  
  if (queryType < 0.4) {
    // 40% - Service list (should be cached)
    testServiceListQuery(token);
  } else if (queryType < 0.7) {
    // 30% - Service detail (should be cached)
    testServiceDetailQuery(token, 'SRV-000001');
  } else {
    // 30% - Application list
    testApplicationListQuery(token);
  }
  
  sleep(0.5);
}

export function setup() {
  console.log('🗄️  Starting database load test...');
  console.log(`Target: 10,000 concurrent queries`);
  return {};
}

export function teardown(data) {
  console.log('✅ Database load test completed');
}

