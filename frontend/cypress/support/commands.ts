/// <reference types="cypress" />
/// <reference types="cypress-file-upload" />

import 'cypress-file-upload';

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login a user
       * @example cy.login('test@example.com', 'password123')
       */
      login(email?: string, password?: string): Chainable<void>;

      /**
       * Custom command to select a service
       * @example cy.selectService('Trade License')
       */
      selectService(serviceName: string): Chainable<void>;

      /**
       * Custom command to fill application form
       * @example cy.fillApplicationForm({ propertyAddress: '123 Main St' })
       */
      fillApplicationForm(formData: Record<string, any>): Chainable<void>;

      /**
       * Custom command to upload documents
       * @example cy.uploadDocuments(['aadhaar.pdf', 'address.pdf'])
       */
      uploadDocuments(files: string[]): Chainable<void>;

      /**
       * Custom command to make payment
       * @example cy.makePayment('upi', { upiId: 'test@upi' })
       */
      makePayment(method: string, paymentData?: Record<string, any>): Chainable<void>;

      /**
       * Custom command to verify submission
       * @example cy.verifySubmission()
       */
      verifySubmission(): Chainable<void>;
    }
  }
}

// Login command
Cypress.Commands.add('login', (email = 'test@example.com', password = 'password123') => {
  cy.visit('/login');
  cy.get('input[type="email"]').type(email);
  cy.get('input[type="password"]').type(password);
  cy.get('button[type="submit"]').contains(/login/i).click();
  cy.url().should('include', '/dashboard');
});

// Select service command
Cypress.Commands.add('selectService', (serviceName: string) => {
  cy.visit('/services');
  cy.contains(serviceName).click();
  cy.url().should('include', '/apply/');
});

// Fill application form command
Cypress.Commands.add('fillApplicationForm', (formData: Record<string, any>) => {
  Object.keys(formData).forEach((key) => {
    const value = formData[key];
    cy.get(`input[name="${key}"], select[name="${key}"], textarea[name="${key}"]`).type(value);
  });
});

// Upload documents command
Cypress.Commands.add('uploadDocuments', (files: string[]) => {
  files.forEach((file) => {
    cy.get('input[type="file"]').attachFile(file);
  });
});

// Make payment command
Cypress.Commands.add('makePayment', (method: string, paymentData: Record<string, any> = {}) => {
  cy.contains(method, { matchCase: false }).click();
  
  if (method.toLowerCase() === 'upi') {
    cy.get('input[placeholder*="UPI"]').type(paymentData.upiId || 'test@upi');
  } else if (method.toLowerCase() === 'card') {
    cy.get('input[placeholder*="Card Number"]').type(paymentData.cardNumber || '4111111111111111');
    cy.get('input[placeholder*="Expiry"]').type(paymentData.expiry || '12/25');
    cy.get('input[placeholder*="CVV"]').type(paymentData.cvv || '123');
    cy.get('input[placeholder*="Name"]').type(paymentData.name || 'Test User');
  }
  
  cy.get('button').contains(/pay|submit/i).click();
});

// Verify submission command
Cypress.Commands.add('verifySubmission', () => {
  cy.url().should('include', '/applications/');
  cy.contains(/submitted|success/i).should('be.visible');
  cy.contains(/application.*id/i).should('be.visible');
});

export {};

