import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseConfig } from '../../src/lib/config';

// Started by scripts/sync-e2e.mjs (backend + fake mailbox already running).
const config = parseConfig(readFileSync(process.env.SITE_CONFIG!, 'utf8'));
const port = Number(process.env.SYNC_SITE_PORT);
if (!port) throw new Error('run through scripts/sync-e2e.mjs (it sets SYNC_SITE_PORT)');

export default defineConfig({
  testDir: '../e2e-sync',
  // Configs live in tests/config/; results and the preview server stay at the project root.
  outputDir: '../../test-results',
  // One worker, files in order: the per-IP rate limit test runs last and blocks the IP.
  workers: 1,
  // A test's own time. Playwright's 30 s ran out on a busy machine (several gates at once) for tests
  // that walk lesson 0 or run axe a few times; tests that walk many pages set more (test.setTimeout).
  timeout: 90_000,
  fullyParallel: false,
  // A `test.only` left behind would run that one test and call the rest passed.
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://127.0.0.1:${port}${config.basePath}`, acceptDownloads: true },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npx astro preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `http://127.0.0.1:${port}${config.basePath}`,
    cwd: join(import.meta.dirname, '../..'),
    reuseExistingServer: false,
    // A slow or busy disk can take over a minute to start the preview server; a short limit only makes the gate flaky.
    timeout: 180_000,
  },
});
