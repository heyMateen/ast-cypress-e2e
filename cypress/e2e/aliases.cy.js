// Task 2 — Alias practice + the custom cy.login command.
// Site under test: https://www.saucedemo.com

describe('Task 2 - Aliases and custom command', () => {
  // beforeEach hook: always start on the login page.
  beforeEach(() => {
    cy.visit('/');
  });

  it('alias - save the username field and reuse it later with @', () => {
    // Save the element under an alias...
    cy.get('[data-test="username"]').as('usernameField');

    // ...then use the alias again later in the same test.
    cy.get('@usernameField').type('standard_user');
    cy.get('@usernameField').should('have.value', 'standard_user');
  });

  it('custom command - cy.login logs in and lands on the products page', () => {
    // One readable line instead of three repeated get/type/click steps.
    cy.login('standard_user', 'secret_sauce');

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });
});
