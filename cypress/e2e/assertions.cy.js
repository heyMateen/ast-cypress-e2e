// Task 2 — Assertion practice + a negative assertion.
// Site under test: https://www.saucedemo.com (login page)
// Each assertion targets a DIFFERENT element on the page.

describe('Task 2 - Assertions', () => {
  // beforeEach hook: visit the page once for every test instead of repeating it.
  beforeEach(() => {
    cy.visit('/');
  });

  it('be.visible - the username field is visible', () => {
    cy.get('[data-test="username"]').should('be.visible');
  });

  it('have.text - the logo reads "Swag Labs"', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  it('have.attr - the login button is a submit input', () => {
    cy.get('[data-test="login-button"]').should('have.attr', 'type', 'submit');
  });

  it('negative assertion - no error message is shown before we try to log in', () => {
    cy.get('[data-test="error"]').should('not.exist');
  });
});
