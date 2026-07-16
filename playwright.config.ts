import { defineConfig, devices } from '@playwright/test'

process.loadEnvFile(process.env.ENV_FILE ?? '.env.development')

const __IS_CI__ = !!process.env.CI

const baseURL = process.env.SITE_URL ?? 'http://localhost:3000'

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  /* The root directory for the tests */
  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: __IS_CI__,

  /* Retry on CI only */
  retries: __IS_CI__ ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: __IS_CI__ ? 1 : undefined,

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: __IS_CI__ ? 'github' : 'html',
  webServer: [
    {
      command: 'pnpm dev',
      url: baseURL,
      timeout: 60 * 2 * 1000, // 2 minutes
      reuseExistingServer: !__IS_CI__
    }
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL,

    /* Locale to use in actions like `await page.goto('/')`. */
    locale: process.env.LOCALE || 'en-US',

    /* Timezone to use in actions like `await page.goto('/')`. */
    timezoneId: process.env.TIMEZONE_ID || 'America/New_York',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry'
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    ...(__IS_CI__
      ? [
          {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
          },
          {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
          },
          {
            name: 'edge',
            use: { ...devices['Desktop Edge'] }
          },
          /* Test against mobile viewports. */
          {
            name: 'Mobile Chrome',
            use: { ...devices['Pixel 5'] }
          },
          {
            name: 'Mobile Safari',
            use: { ...devices['iPhone 12'] }
          }
        ]
      : [])
  ]
})
