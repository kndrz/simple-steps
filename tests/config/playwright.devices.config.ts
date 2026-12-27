import { defineConfig, devices } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseConfig } from '../../src/lib/config';

// Started by scripts/devices-e2e.mjs: a scratch copy of the site with test lessons that have steps
// per device, built in DEVICES_SITE, served here on DEVICES_PORT.
const site = process.env.DEVICES_SITE;
const port = Number(process.env.DEVICES_PORT);
if (!site || !port) throw new Error('run through scripts/devices-e2e.mjs (it sets DEVICES_SITE and DEVICES_PORT)');
const config = parseConfig(readFileSync(process.env.SITE_CONFIG || join(site, 'site.config.yaml'), 'utf8'));

export default defineConfig({
  testDir: '../e2e-devices',
  // Configs live in tests/config/; results and the preview server stay at the project root.
  outputDir: '../../test-results',
  fullyParallel: true,
  workers: 2,
  // A test's own time. Playwright's 30 s ran out on a busy machine (several gates at once) for tests
  // that walk lesson 0 or run axe a few times; tests that walk many pages set more (test.setTimeout).
  timeout: 90_000,
  // A `test.only` left behind would run that one test and call the rest passed.
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://127.0.0.1:${port}${config.basePath}` },
  projects: [{ name: 'desktop', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `node ${join(process.cwd(), 'node_modules/astro/bin/astro.mjs')} preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    cwd: site,
    url: `http://127.0.0.1:${port}${config.basePath}`,
    reuseExistingServer: false,
    // A slow or busy disk can take over a minute to start the preview server; a short limit only makes the gate flaky.
    timeout: 180_000,
  },
});
