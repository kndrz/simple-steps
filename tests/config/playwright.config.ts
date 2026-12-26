import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseConfig } from '../../src/lib/config';
import { ownPort } from '../../scripts/lib/port.mjs';

// Serves the built dist/ (run the build first; `npm run gate` does), on this checkout's own port.
const config = parseConfig(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8'));
// PW_PORT: force a port by hand; the default follows the checkout folder.
const port = Number(process.env.PW_PORT) || ownPort(0);

export default defineConfig({
  testDir: '../e2e',
  // Configs live in tests/config/; results and the preview server stay at the project root.
  outputDir: '../../test-results',
  fullyParallel: true,
  // Two workers by default, so a laptop running other things stays usable. CI sets PW_WORKERS to the runner's
  // cores (4 on GitHub's ubuntu-latest for a public repository): the browser tests were 55 of a run's 64 runner
  // minutes with two workers on four cores, and runner minutes are what the account's queue is short of.
  workers: Number(process.env.PW_WORKERS) || 2,
  // A test's own time. Playwright's 30 s ran out on a busy machine (several gates at once) for tests
  // that walk lesson 0 or run axe a few times; tests that walk many pages set more (test.setTimeout).
  timeout: 90_000,
  // A `test.only` left behind would run that one test and call the rest passed.
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://127.0.0.1:${port}${config.basePath}` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // refit.spec.ts sets every window size itself: once is enough. A check of every page (tag @every-page,
    // tests/e2e/a11y.spec.ts) runs in the desktop run; the phone run checks the main screens.
    { name: 'phone', use: { ...devices['Pixel 7'] }, testIgnore: '**/refit.spec.ts', grepInvert: /@every-page/ },
  ],
  webServer: {
    command: `npx astro preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `http://127.0.0.1:${port}${config.basePath}`,
    // Never test a server we didn't start (it may be another checkout's build).
    cwd: join(import.meta.dirname, '../..'),
    reuseExistingServer: false,
    // A slow or busy disk can take over a minute to start the preview server; a short limit only makes the gate flaky.
    timeout: 180_000,
  },
});
