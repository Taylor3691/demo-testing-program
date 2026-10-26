const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    //baseUrl: "http://localhost:5173",
    specPattern: "../test-cases/**/*.cy.js",
    fixturesFolder: "../test-cases/data-driven",
    supportFile: false,
    video: true,
    screenshotOnRunFailure: true,
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",

    experimentalStudio: true,
    setupNodeEvents(on, config) {
      // Khai báo các Node event/plugin của Cypress tại đây
    },
  },
});
