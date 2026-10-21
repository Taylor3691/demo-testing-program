const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "../test-cases/basic-test/**/*.cy.js",
    supportFile: false,
    video: false,

    setupNodeEvents(on, config) {
      // Khai báo các Node event/plugin của Cypress tại đây
    },
  },
});