import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'chromium-standard',
      testMatch: /.*\.(spec|test)\.ts/,
      testIgnore: /performance-glitch\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/standard.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'performance-glitch',
      testMatch: /performance-glitch\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: '.auth/performance-glitch.json',
      },
      dependencies: ['setup'],
    },
  ],
});
