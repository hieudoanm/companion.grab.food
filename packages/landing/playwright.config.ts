import { defineConfig, devices } from '@playwright/test';

// The e2e suite runs against the exported site served at the root, so the
// build must not use the production /companion.grab.food base path. The webServer command
// below builds `out/` and inherits this env.
process.env.BASE_PATH = '';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // The webServer builds `out/` first (with BASE_PATH='' set above, so the
  // static export has no /companion.grab.food prefix and `serve` can host it at the root).
  webServer: {
    command: 'pnpm build && pnpm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
