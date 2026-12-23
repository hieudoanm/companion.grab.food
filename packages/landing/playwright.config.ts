import { defineConfig, devices } from '@playwright/test';

// The e2e suite runs against the exported site served at the root, so the
// build must not use the production /companion.grab.food base path. The webServer
// command below builds `out/` and inherits this env.
process.env.BASE_PATH = '';

const PORT = 3200;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Build `out/` without the production base path, then serve it at the root on
  // an isolated port so local dev servers are never reused or killed.
  webServer: {
    command: `pnpm build && pnpm exec serve out -l ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
