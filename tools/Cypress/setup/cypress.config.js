const { defineConfig } = require("cypress");
const path = require("path");

module.exports = defineConfig({
  e2e: {
    // baseUrl: "http://localhost:5173",
    specPattern: "../test-cases/**/*.cy.js",
    fixturesFolder: "../test-cases/data-driven",
    supportFile: false,

    // Ghi hình & Chụp ảnh
    video: true,
    screenshotOnRunFailure: true,

    // Đảm bảo đường dẫn lưu screenshot/video rõ ràng
    screenshotsFolder: "../test-cases/screenshots",
    videosFolder: "../test-cases/videos",

    // Tự động xóa kết quả cũ trước khi run mới
    trashAssetsBeforeRuns: true,

    experimentalStudio: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});