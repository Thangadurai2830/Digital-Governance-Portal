describe('Payment Processing Flow', () => {
  beforeEach(() => {
    cy.login();

    cy.intercept('GET', '**/api/v1/applications/*', {
      statusCode: 200,
      body: {
        application: {
          _id: '1',
          applicationId: 'APP-001',
          status: 'submitted',
          paymentDetails: {
            amount: 5000,
            paymentStatus: 'pending',
          },
        },
      },
    }).as('getApplication');

    cy.intercept('POST', '**/api/v1/payments/initiate', {
      statusCode: 200,
      body: {
        paymentId: 'PAY-001',
        status: 'pending',
        amount: 5000,
        paymentMethod: 'upi',
      },
    }).as('initiatePayment');

    cy.intercept('GET', '**/api/v1/payments/*/status', {
      statusCode: 200,
      body: {
        paymentId: 'PAY-001',
        status: 'completed',
        transactionId: 'TXN-001',
      },
    }).as('getPaymentStatus');
  });

  it('should process UPI payment successfully', () => {
    cy.visit('/applications/APP-001/payment');
    cy.wait('@getApplication');

    cy.contains(/upi/i).click();
    cy.get('input[placeholder*="UPI"]').type('test@upi');
    cy.get('button').contains(/pay|submit/i).click();

    cy.wait('@initiatePayment');
    cy.wait('@getPaymentStatus');

    cy.contains(/success|completed/i).should('be.visible');
    cy.contains(/transaction.*id/i).should('be.visible');
  });

  it('should process card payment successfully', () => {
    cy.visit('/applications/APP-001/payment');
    cy.wait('@getApplication');

    cy.contains(/card/i).click();
    cy.get('input[placeholder*="Card Number"]').type('4111111111111111');
    cy.get('input[placeholder*="Expiry"]').type('12/25');
    cy.get('input[placeholder*="CVV"]').type('123');
    cy.get('input[placeholder*="Name"]').type('Test User');
    cy.get('button').contains(/pay|submit/i).click();

    cy.wait('@initiatePayment');
    cy.wait('@getPaymentStatus');

    cy.contains(/success|completed/i).should('be.visible');
  });

  it('should download payment receipt', () => {
    cy.intercept('GET', '**/api/v1/payments/*/receipt', {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/pdf',
      },
      body: 'PDF content',
    }).as('downloadReceipt');

    cy.visit('/applications/APP-001/payment');
    cy.wait('@getApplication');

    cy.get('button').contains(/download.*receipt/i).click();
    cy.wait('@downloadReceipt');
  });
});

