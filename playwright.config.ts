import { defineConfig, devices } from '@playwright/test';

/**
 * Web end-to-end tests. Specs in tests/web/ call the shared scenarios in tests/shared/,
 * which only use the Playwright Page API so tests/mobile/ (Mobilewright) can reuse them.
 */
export default defineConfig({
  testDir: 'tests/web',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['html', { open: 'never' }], ['github']] : 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'android-viewport', use: { ...devices['Pixel 7'] } },
    { name: 'iphone-viewport', use: { ...devices['iPhone 15'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
