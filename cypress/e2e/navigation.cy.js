// Task 1 — Navigation tests (2 cases)
// Site under test: https://www.saucedemo.com

describe('SauceDemo - Navigation', () => {
  // Log in before each navigation test so we start on the products page.
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
  });

  it('Navigation Test 1 - opening a product shows its detail page', () => {
    // Click a product link in the list.
    cy.get('.inventory_item_name').first().click();

    // The correct detail page opens: URL changes and the product name shows.
    cy.url().should('include', '/inventory-item.html');
    cy.get('.inventory_details_name').should('be.visible');
  });

  it('Navigation Test 2 - visiting two pages in sequence shows the right heading on each', () => {
    // Page 1: open the cart.
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');

    // Page 2: go back to the products list.
    cy.get('[data-test="continue-shopping"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });
});
