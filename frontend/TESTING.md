# Testing Documentation

## ✅ Complete Testing Setup

Comprehensive testing suite with unit tests, integration tests, E2E tests, and performance testing.

---

## 🧪 Unit Tests (Jest)

### Setup

**Configuration:** `jest.config.js`
- Test environment: jsdom
- Coverage threshold: 70%
- TypeScript support via ts-jest

**Test Files:**
- `src/utils/__tests__/tokenService.test.ts` - Token management utilities
- `src/components/GovDesignSystem/Button/__tests__/PrimaryButton.test.tsx` - Button component
- `src/services/__tests__/authService.test.ts` - Authentication service

### Running Tests

```bash
# Run all tests
npm test

# Run in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage

# Run in CI mode
npm run test:ci
```

### Test Examples

**Utility Tests:**
```typescript
describe('tokenService', () => {
  it('should store and retrieve tokens', () => {
    tokenService.setTokens('token', 'refresh', 3600);
    expect(tokenService.getAccessToken()).toBe('token');
  });
});
```

**Component Tests:**
```typescript
describe('PrimaryButton', () => {
  it('should render and handle clicks', () => {
    const handleClick = jest.fn();
    render(<PrimaryButton onClick={handleClick}>Click</PrimaryButton>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalled();
  });
});
```

**Service Tests:**
```typescript
describe('authService', () => {
  it('should login user', async () => {
    mockedApiClient.post.mockResolvedValue(mockResponse);
    const result = await authService.login(credentials);
    expect(result).toEqual(mockResponse.data);
  });
});
```

---

## 🔗 Integration Tests

### Test Files

- `src/__tests__/integration/authFlow.test.tsx` - User registration and login flows
- `src/__tests__/integration/applicationFlow.test.tsx` - Application submission flow
- `src/__tests__/integration/paymentFlow.test.tsx` - Payment processing flow

### Running Integration Tests

```bash
npm test -- --testPathPattern=integration
```

### Test Coverage

**Auth Flow:**
- ✅ User registration with OTP
- ✅ User login
- ✅ Form validation
- ✅ Error handling

**Application Flow:**
- ✅ Service selection
- ✅ Form filling
- ✅ Document upload
- ✅ Application submission

**Payment Flow:**
- ✅ UPI payment
- ✅ Card payment
- ✅ Payment verification
- ✅ Receipt download

---

## 🎭 E2E Tests (Cypress)

### Setup

**Configuration:** `cypress.config.ts`
- Base URL: http://localhost:3000
- Viewport: 1280x720
- Video recording: Enabled
- Screenshots on failure: Enabled

### Custom Commands

Located in `cypress/support/commands.ts`:

- `cy.login(email, password)` - Login user
- `cy.selectService(serviceName)` - Select a service
- `cy.fillApplicationForm(formData)` - Fill application form
- `cy.uploadDocuments(files)` - Upload documents
- `cy.makePayment(method, paymentData)` - Make payment
- `cy.verifySubmission()` - Verify application submission

### Test Files

- `cypress/e2e/complete-application-flow.cy.ts` - Complete application flow
- `cypress/e2e/user-registration-flow.cy.ts` - User registration flow
- `cypress/e2e/payment-processing-flow.cy.ts` - Payment processing flow

### Running E2E Tests

```bash
# Open Cypress Test Runner
npm run cypress:open

# Run tests headlessly
npm run cypress:run

# Run in CI mode
npm run test:e2e
```

### E2E Test Example

```typescript
describe('Complete Application Flow', () => {
  it('should apply for trade license', () => {
    cy.login('test@example.com', 'password123');
    cy.selectService('Trade License');
    cy.fillApplicationForm({
      businessName: 'Test Business',
      businessAddress: '123 Main Street',
    });
    cy.uploadDocuments(['aadhaar.pdf', 'address.pdf']);
    cy.makePayment('UPI', { upiId: 'test@upi' });
    cy.verifySubmission();
  });
});
```

---

## ⚡ Performance Testing

### 1. Lighthouse Audits

**Configuration:** `performance/lighthouse.config.js`

**Metrics:**
- Performance: Min score 0.8
- Accessibility: Min score 0.9
- Best Practices: Min score 0.9
- SEO: Min score 0.8

**Running Lighthouse:**

```bash
# Install Lighthouse CI
npm install -g @lhci/cli

# Run audit
lhci autorun --config=performance/lighthouse.config.js
```

### 2. Load Testing (k6)

**Script:** `performance/k6-load-test.js`

**Test Scenarios:**
- Ramp up to 20 users (30s)
- Stay at 20 users (1m)
- Ramp up to 50 users (30s)
- Stay at 50 users (1m)
- Ramp down to 0 users (30s)

**Thresholds:**
- 95% of requests < 500ms
- Error rate < 1%

**Running k6:**

```bash
# Install k6
# Windows: choco install k6
# Mac: brew install k6
# Linux: See https://k6.io/docs/getting-started/installation/

# Run load test
k6 run performance/k6-load-test.js

# With custom base URL
BASE_URL=http://localhost:5000/api/v1 k6 run performance/k6-load-test.js
```

### 3. API Response Time Monitoring

**Script:** `performance/api-monitoring.js`

**Features:**
- Monitors all API endpoints
- Logs slow endpoints (>1s)
- Provides summary statistics
- Error tracking

**Running:**

```bash
# Install dependencies
npm install axios

# Run monitoring
node performance/api-monitoring.js

# With custom API URL
API_URL=http://localhost:5000/api/v1 node performance/api-monitoring.js
```

---

## 📊 Test Coverage

### Coverage Thresholds

- Branches: 70%
- Functions: 70%
- Lines: 70%
- Statements: 70%

### Viewing Coverage

```bash
npm run test:coverage
```

Coverage report will be generated in `coverage/` directory.

---

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:ci
      - run: npm run test:e2e
      - uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
```

---

## 📝 Test Best Practices

### 1. Unit Tests
- Test one thing at a time
- Use descriptive test names
- Mock external dependencies
- Test edge cases and error scenarios

### 2. Integration Tests
- Test complete user flows
- Use real API mocks
- Test error handling
- Verify state changes

### 3. E2E Tests
- Test critical user paths
- Use data attributes for selectors
- Keep tests independent
- Clean up test data

### 4. Performance Tests
- Run regularly
- Monitor trends
- Set realistic thresholds
- Test under load

---

## 🐛 Debugging Tests

### Jest Debugging

```bash
# Run specific test file
npm test -- tokenService.test.ts

# Run tests matching pattern
npm test -- --testNamePattern="should login"

# Debug mode
node --inspect-brk node_modules/.bin/jest --runInBand
```

### Cypress Debugging

```bash
# Open Cypress with debug
npm run cypress:open

# Run specific test
npm run cypress:run -- --spec "cypress/e2e/complete-application-flow.cy.ts"
```

---

## ✅ Test Checklist

- [x] Unit tests for utilities
- [x] Unit tests for components
- [x] Unit tests for services
- [x] Integration tests for auth flow
- [x] Integration tests for application flow
- [x] Integration tests for payment flow
- [x] E2E tests for complete flows
- [x] E2E tests for registration
- [x] E2E tests for payment
- [x] Lighthouse audits
- [x] Load testing with k6
- [x] API monitoring

---

## 📈 Performance Benchmarks

### API Response Times (Target)

- Health Check: < 50ms
- Login: < 200ms
- Get Services: < 100ms
- Get Applications: < 150ms
- Create Application: < 300ms
- Submit Application: < 500ms

### Frontend Metrics (Target)

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.5s
- Cumulative Layout Shift: < 0.1

---

*Last Updated: January 17, 2026*
*Status: Complete ✅*

