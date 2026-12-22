// Task 1 — Login tests (3 cases)
// Site under test: https://www.saucedemo.com
// Every test uses cy.visit(), cy.get() and cy.should() at minimum.

describe('SauceDemo - Login', () => {
  // Start every test on a fresh login page.
  beforeEach(() => {
    cy.visit('/');
  });

  it('Login Test 1 - valid credentials land on the products page', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // After a good login we should be on the inventory (home) page.
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

  it('Login Test 2 - a wrong password shows an error message', () => {
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong_password');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match');
  });

  it('Login Test 3 - empty fields show a validation message', () => {
    // Click login without typing anything.
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username is required');
  });
});
