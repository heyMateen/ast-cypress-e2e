// Custom Cypress commands (Task 2).
//
// cy.login(username, password) fills in the two fields and clicks the login
// button. It does NOT call cy.visit itself, so each test stays in control of
// which page it starts on (we visit '/' in a beforeEach instead). This lets us
// replace three repeated lines with a single readable call.
Cypress.Commands.add('login', (username, password) => {
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});
