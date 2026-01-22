/**
 * API Response Time Monitoring Script
 * 
 * This script monitors API response times and logs slow endpoints
 * Run with: node performance/api-monitoring.js
 */

const axios = require('axios');

const API_BASE_URL = process.env.API_URL || 'http://localhost:5000/api/v1';
const SLOW_THRESHOLD = 1000; // 1 second

const endpoints = [
  { method: 'GET', path: '/health', name: 'Health Check' },
  { method: 'GET', path: '/services', name: 'Get Services', requiresAuth: true },
  { method: 'GET', path: '/applications', name: 'Get Applications', requiresAuth: true },
  { method: 'POST', path: '/auth/login', name: 'Login', body: { email: 'test@example.com', password: 'password123' } },
];

let authToken = null;

async function login() {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'test@example.com',
      password: 'password123',
    });
    authToken = response.data.data.tokens.accessToken;
    return authToken;
  } catch (error) {
    console.error('Failed to login:', error.message);
    return null;
  }
}

async function testEndpoint(endpoint) {
  const startTime = Date.now();
  const config = {
    method: endpoint.method,
    url: `${API_BASE_URL}${endpoint.path}`,
    headers: {},
  };

  if (endpoint.requiresAuth && authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }

  if (endpoint.body) {
    config.data = endpoint.body;
    config.headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await axios(config);
    const duration = Date.now() - startTime;
    
    const status = duration > SLOW_THRESHOLD ? '⚠️  SLOW' : '✅ OK';
    console.log(`${status} ${endpoint.name}: ${duration}ms (Status: ${response.status})`);
    
    return {
      name: endpoint.name,
      duration,
      status: response.status,
      slow: duration > SLOW_THRESHOLD,
    };
  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`❌ ERROR ${endpoint.name}: ${duration}ms - ${error.message}`);
    return {
      name: endpoint.name,
      duration,
      status: error.response?.status || 'ERROR',
      error: error.message,
    };
  }
}

async function runMonitoring() {
  console.log('🚀 Starting API Response Time Monitoring...\n');
  console.log(`Base URL: ${API_BASE_URL}`);
  console.log(`Slow Threshold: ${SLOW_THRESHOLD}ms\n`);

  // Login first
  if (endpoints.some((e) => e.requiresAuth)) {
    console.log('🔐 Logging in...');
    await login();
    console.log('');
  }

  const results = [];

  for (const endpoint of endpoints) {
    const result = await testEndpoint(endpoint);
    results.push(result);
    await new Promise((resolve) => setTimeout(resolve, 500)); // Wait 500ms between requests
  }

  // Summary
  console.log('\n📊 Summary:');
  console.log('─'.repeat(50));
  const avgDuration = results.reduce((sum, r) => sum + r.duration, 0) / results.length;
  const slowEndpoints = results.filter((r) => r.slow);
  const errors = results.filter((r) => r.error);

  console.log(`Average Response Time: ${avgDuration.toFixed(2)}ms`);
  console.log(`Slow Endpoints (>${SLOW_THRESHOLD}ms): ${slowEndpoints.length}`);
  console.log(`Errors: ${errors.length}`);

  if (slowEndpoints.length > 0) {
    console.log('\n⚠️  Slow Endpoints:');
    slowEndpoints.forEach((endpoint) => {
      console.log(`  - ${endpoint.name}: ${endpoint.duration}ms`);
    });
  }

  if (errors.length > 0) {
    console.log('\n❌ Errors:');
    errors.forEach((endpoint) => {
      console.log(`  - ${endpoint.name}: ${endpoint.error}`);
    });
  }
}

// Run monitoring
runMonitoring().catch(console.error);

