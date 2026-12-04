// Run from the repo root:  npx playwright test -c luqma/e2e/playwright.config.js
// Needs @playwright/test and @axe-core/playwright installed (npm i -D @playwright/test @axe-core/playwright).
const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: __dirname,
  timeout: 30000,
  retries: 0,
  reporter: 'list',
  use: { baseURL: process.env.LUQMA_URL || 'http://localhost:8766/luqma/', trace: 'off', locale: 'ar' },
  webServer: process.env.LUQMA_URL ? undefined : { command: 'python3 -m http.server 8766', cwd: __dirname + '/../..', port: 8766, reuseExistingServer: true },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { viewport: { width: 1366, height: 900 } } },
  ],
});
