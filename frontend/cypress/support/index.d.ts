/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Custom command to attach file
     * @example cy.get('input[type="file"]').attachFile('file.pdf')
     */
    attachFile(fileName: string): Chainable<Element>;
  }
}

