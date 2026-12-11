import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  use: {
    baseURL: 'http://127.0.0.1:4174',
    trace: 'retain-on-failure',
    timezoneId: 'America/Toronto',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1365, height: 1000 } } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
  ],
  webServer: [
    {
      command: 'npm run preview -- --port 4174 --strictPort --bypass-lock',
      url: 'http://127.0.0.1:4174',
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'npm run preview -- --outDir storybook-static --port 4175 --strictPort --bypass-lock',
      url: 'http://127.0.0.1:4175/index.json',
      reuseExistingServer: !process.env.CI,
    },
  ],
});
