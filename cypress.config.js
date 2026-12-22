const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    // All tests run against SauceDemo, so cy.visit('/') is enough everywhere.
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    screenshotOnRunFailure: true,
  },
});
