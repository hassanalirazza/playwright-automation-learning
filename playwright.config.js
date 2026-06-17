// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for the Sauce Demo automation suite.
 * Docs: https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  // Run tests in files in parallel
  fullyParallel: true,
  // Fail the build on CI if test.only is left in the source
  forbidOnly: !!process.env.CI,
  // Retry failed tests on CI only
  retries: process.env.CI ? 2 : 0,
  // Reporter to use
  reporter: 'html',

  use: {
    baseURL: 'https://www.saucedemo.com',
    // Capture a trace on first retry for debugging
    trace: 'on-first-retry',
    // Capture a screenshot only when a test fails
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
