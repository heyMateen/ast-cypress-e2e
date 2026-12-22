// Task 1 — Form test (1 case)
// Site under test: https://www.saucedemo.com
// We fill in the checkout form and assert the order confirmation.

describe('SauceDemo - Checkout form', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  });

  it('Form Test 1 - completing the checkout form confirms the order', () => {
    // Add an item and go to the cart.
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    // Fill in the checkout information form.
    cy.get('[data-test="firstName"]').type('Ahmed');
    cy.get('[data-test="lastName"]').type('Khan');
    cy.get('[data-test="postalCode"]').type('54000');
    cy.get('[data-test="continue"]').click();

    // Finish and assert the confirmation message.
    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="complete-header"]')
      .should('be.visible')
      .and('have.text', 'Thank you for your order!');
  });
});
