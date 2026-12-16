#!/usr/bin/env node
/**
 * Browser tests for lessons with steps per device (docs/LESSONS.md, "One lesson, several devices")
 * and for the "Try it" screens no real lesson uses yet (app-store, phone-home, settings). The site
 * has no such lessons, so test lessons are added to a scratch copy:
 *   1. copy the project to .cache/devices-e2e/ (like the fork test) and add
 *      tests/fixtures/{devices,practice}/<lang>/lessons/* to its content/<lang>/lessons/
 *   2. build it (a hidden test build, NOINDEX=true) and run check-dist on it
 *   3. run tests/e2e-devices/ with Playwright against it (tests/config/playwright.devices.config.ts)
 * Part of `npm run gate`. The test lessons are never in content/, so never in a real build or a fork.
 *
 *   npm run devices-e2e                      everything
 *   npm run devices-e2e -- --build-only      steps 1 and 2: look at .cache/devices-e2e/dist/
 *   npm run devices-e2e -- --no-build <playwright options>   test the copy built last time
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ownPort } from './lib/port.mjs';

const root = resolve('.');
const work = join(root, '.cache', 'devices-e2e');
const fixtureSets = ['devices', 'practice'].map((set) => join(root, 'tests/fixtures', set));
const args = process.argv.slice(2);
const buildOnly = args.includes('--build-only');
const noBuild = args.includes('--no-build');
const playwrightArgs = args.filter((a) => a !== '--build-only' && a !== '--no-build');
// What the copy leaves out (built output, caches, other scratch copies); the rest is the project as it is.
const skip = new Set(['node_modules', 'dist', 'dist-sync', '.cache', '.git', '.astro', '.fork-test', 'test-results', 'playwright-report']);

const env = { ...process.env, NOINDEX: 'true' };
delete env.SHOW_DRAFTS;
delete env.ASTRO_OUT_DIR;
if (env.SITE_CONFIG) env.SITE_CONFIG = resolve(env.SITE_CONFIG);

if (!noBuild) {
  // --- 1. the scratch copy with the test lessons
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  for (const name of readdirSync(root)) {
    if (skip.has(name) || name.startsWith('dist-capture')) continue;
    cpSync(join(root, name), join(work, name), {
      recursive: true,
      filter: (src) => !src.startsWith(join(root, 'docs/screenshots')),
    });
  }
  symlinkSync(join(root, 'node_modules'), join(work, 'node_modules'), 'dir');
  for (const fixtures of fixtureSets) {
    for (const lang of readdirSync(fixtures)) {
      if (!existsSync(join(work, 'content', lang))) continue; // a language this project does not have
      cpSync(join(fixtures, lang, 'lessons'), join(work, 'content', lang, 'lessons'), { recursive: true });
    }
  }

  // --- 2. build it, then the same dist checks as the real build
  execFileSync(process.execPath, [join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
    cwd: work,
    env,
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  execFileSync(process.execPath, [join(root, 'scripts/check-dist.mjs'), join(work, 'dist')], { env, stdio: 'inherit' });
}
if (buildOnly) {
  console.log(`devices-e2e: built ${join(work, 'dist')}`);
  process.exit(0);
}

// --- 3. the browser tests
let code = 0;
try {
  execFileSync(
    process.execPath,
    [join(root, 'node_modules/@playwright/test/cli.js'), 'test', '-c', 'tests/config/playwright.devices.config.ts', ...playwrightArgs],
    // Its own port, apart from the main browser checks and the backend tests of this checkout.
    { env: { ...env, DEVICES_SITE: work, DEVICES_PORT: String(ownPort(0) + 20000) }, stdio: 'inherit' },
  );
} catch {
  code = 1;
}
if (code) console.error(`devices-e2e: FAILED (the built copy stays in ${work}/)`);
else
  console.log(
    'devices-e2e: OK (steps per device: picker, players, counts, resume, end, print, card, storage, axe, 320px, text twice as big; Try it screens)',
  );
process.exit(code);
