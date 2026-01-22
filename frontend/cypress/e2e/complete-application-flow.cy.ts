describe('Complete Application Flow', () => {
  beforeEach(() => {
    // Mock API responses
    cy.intercept('POST', '**/api/v1/auth/login', {
      statusCode: 200,
      body: {
        message: 'Login successful',
        data: {
          user: {
            _id: '1',
            email: 'test@example.com',
            role: 'citizen',
          },
          tokens: {
            accessToken: 'mock-token',
            refreshToken: 'mock-refresh',
            expiresIn: 3600,
          },
        },
      },
    }).as('login');

    cy.intercept('GET', '**/api/v1/services', {
      statusCode: 200,
      body: {
        services: [
          {
            _id: '1',
            serviceId: 'SRV-001',
            name: 'Trade License',
            department: 'Municipal Corporation',
            fees: 5000,
          },
        ],
      },
    }).as('getServices');

    cy.intercept('GET', '**/api/v1/services/SRV-001', {
      statusCode: 200,
      body: {
        service: {
          _id: '1',
          serviceId: 'SRV-001',
          name: 'Trade License',
          department: 'Municipal Corporation',
          requiredDocuments: [
            { docName: 'Aadhaar Card', mandatory: true },
            { docName: 'Address Proof', mandatory: true },
          ],
        },
      },
    }).as('getServiceDetails');

    cy.intercept('GET', '**/api/v1/services/SRV-001/application-form', {
      statusCode: 200,
      body: {
        formSchema: [
          {
            name: 'businessName',
            label: 'Business Name',
            type: 'text',
            required: true,
          },
          {
            name: 'businessAddress',
            label: 'Business Address',
            type: 'text',
            required: true,
          },
        ],
      },
    }).as('getFormSchema');

    cy.intercept('POST', '**/api/v1/applications/create', {
      statusCode: 201,
      body: {
        message: 'Application created',
        data: {
          application: {
            _id: '1',
            applicationId: 'APP-2026-01-0001',
          },
        },
      },
    }).as('createApplication');

    cy.intercept('PUT', '**/api/v1/applications/*/submit', {
      statusCode: 200,
      body: {
        message: 'Application submitted successfully',
      },
    }).as('submitApplication');

    cy.intercept('POST', '**/api/v1/payments/initiate', {
      statusCode: 200,
      body: {
        paymentId: 'PAY-001',
        status: 'completed',
        amount: 5000,
        transactionId: 'TXN-001',
      },
    }).as('initiatePayment');
  });

  it('should apply for trade license', () => {
    // Step 1: Login
    cy.login('test@example.com', 'password123');
    cy.wait('@login');

    // Step 2: Select Service
    cy.selectService('Trade License');
    cy.wait(['@getServiceDetails', '@getFormSchema']);

    // Step 3: Fill Application Form
    cy.fillApplicationForm({
      businessName: 'Test Business',
      businessAddress: '123 Main Street, City, State 123456',
    });

    // Move to documents step
    cy.get('button').contains(/next|continue/i).click();

    // Step 4: Upload Documents
    cy.uploadDocuments(['aadhaar.pdf', 'address.pdf']);

    // Move to review step
    cy.get('button').contains(/next|continue/i).click();

    // Step 5: Review and Submit
    cy.get('button').contains(/submit.*application/i).click();
    cy.wait(['@createApplication', '@submitApplication']);

    // Step 6: Make Payment
    cy.makePayment('UPI', { upiId: 'test@upi' });
    cy.wait('@initiatePayment');

    // Step 7: Verify Submission
    cy.verifySubmission();
  });

  it('should handle application with card payment', () => {
    cy.login();
    cy.selectService('Trade License');
    cy.wait(['@getServiceDetails', '@getFormSchema']);

    cy.fillApplicationForm({
      businessName: 'Test Business',
      businessAddress: '123 Main Street',
    });

    cy.get('button').contains(/next/i).click();
    cy.get('button').contains(/next/i).click();
    cy.get('button').contains(/submit/i).click();
    cy.wait(['@createApplication', '@submitApplication']);

    // Use card payment
    cy.makePayment('card', {
      cardNumber: '4111111111111111',
      expiry: '12/25',
      cvv: '123',
      name: 'Test User',
    });
    cy.wait('@initiatePayment');

    cy.verifySubmission();
  });

  it('should track application status', () => {
    cy.login();

    cy.intercept('GET', '**/api/v1/applications/*', {
      statusCode: 200,
      body: {
        application: {
          _id: '1',
          applicationId: 'APP-2026-01-0001',
          status: 'in-review',
          workflowHistory: [
            {
              stepName: 'Document Verification',
              status: 'completed',
              completedAt: new Date().toISOString(),
            },
            {
              stepName: 'Department Review',
              status: 'in-progress',
              startedAt: new Date().toISOString(),
            },
          ],
        },
      },
    }).as('getApplication');

    cy.visit('/applications/APP-2026-01-0001/track');
    cy.wait('@getApplication');

    cy.contains(/in-review|processing/i).should('be.visible');
    cy.contains(/document verification/i).should('be.visible');
    cy.contains(/department review/i).should('be.visible');
  });
});

