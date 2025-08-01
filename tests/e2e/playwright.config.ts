import { defineConfig, devices } from '@playwright/test'
import { TestcontainersEnvironment } from './testcontainers-environment'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // Configuração de autenticação
    storageState: 'tests/e2e/auth-state.json',
  },

  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // Mobile browsers
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
    // API testing
    {
      name: 'api',
      testMatch: /.*\.api\.spec\.ts/,
    },
  ],

  // Testcontainers setup
  globalSetup: require.resolve('./global-setup.ts'),
  globalTeardown: require.resolve('./global-teardown.ts'),

  // Environment variables
  env: {
    TEST_MODE: 'e2e',
    API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000',
    INVENTORY_SVC_URL: process.env.INVENTORY_SVC_URL || 'http://localhost:3001',
    BILLING_SVC_URL: process.env.BILLING_SVC_URL || 'http://localhost:3002',
  },

  // Timeouts
  timeout: 30000,
  expect: {
    timeout: 10000,
  },

  // Web server for frontend tests
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
})
