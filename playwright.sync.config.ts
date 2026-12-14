import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { parseConfig } from './src/lib/config';

// Started by scripts/sync-e2e.mjs (backend + fake mailbox already running).
const config = parseConfig(readFileSync(process.env.SITE_CONFIG!, 'utf8'));
const port = Number(process.env.SYNC_SITE_PORT);
if (!port) throw new Error('run through scripts/sync-e2e.mjs (it sets SYNC_SITE_PORT)');

export default defineConfig({
  testDir: 'tests/e2e-sync',
  // One worker, files in order: the per-IP rate limit test runs last and blocks the IP.
  workers: 1,
  fullyParallel: false,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://127.0.0.1:${port}${config.basePath}`, acceptDownloads: true },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npx astro preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `http://127.0.0.1:${port}${config.basePath}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
