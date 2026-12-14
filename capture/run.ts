#!/usr/bin/env node
/**
 * Make the pictures and clips of lessons from the real pages, in one language.
 *
 *   npm run capture -- --lang lt --lesson 00-how-to-use
 *   npm run capture -- --lang es                  (every lesson that has a capture script)
 *
 * Options: --lang <code> (default: defaultLocale), --lesson <id>[,<id>…] (default: all),
 * --no-build (use the dist/ you have), --no-video (pictures only, no ffmpeg needed).
 * Manual and reviewed: never run in CI. How to review and commit: docs/CAPTURE.md.
 */
import { spawn, spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { parse } from 'yaml';
import { Capture } from './lib/session.ts';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const value = (name: string) => {
  const i = args.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (i < 0) return undefined;
  const arg = args[i] ?? '';
  return arg.includes('=') ? arg.split('=')[1] : args[i + 1];
};

const config = parse(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8')) as {
  defaultLocale: string;
  locales: string[];
  basePath: string;
};
const lang = value('lang') ?? config.defaultLocale;
if (!config.locales.includes(lang)) {
  console.error(`capture: "${lang}" is not in locales of site.config.yaml (${config.locales.join(', ')})`);
  process.exit(1);
}
const scripts = readdirSync('capture')
  .filter((f) => /^\d{2}-[a-z0-9-]+\.ts$/.test(f))
  .map((f) => f.replace(/\.ts$/, ''));
const lessons = value('lesson')?.split(',') ?? scripts;
for (const id of lessons) {
  if (!scripts.includes(id)) {
    console.error(`capture: no capture/${id}.ts (have: ${scripts.join(', ')})`);
    process.exit(1);
  }
}

if (!flag('no-build')) {
  const build = spawnSync('npm', ['run', 'build'], { stdio: 'inherit' });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

const port = Number(value('port') ?? 4335);
const base = `http://127.0.0.1:${port}${config.basePath}`;
const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(port), '--ignore-lock'], {
  stdio: 'ignore',
  detached: true,
});
let failed = false;
try {
  for (
    let i = 0;
    i < 60 &&
    !(await fetch(base).then(
      (r) => r.ok,
      () => false,
    ));
    i++
  ) {
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch();
  const today = new Date().toISOString().slice(0, 10);
  for (const id of lessons) {
    console.log(`\n${id} (${lang})`);
    const cap = new Capture(browser, lang, id, base, { video: !flag('no-video'), today, defaultLocale: config.defaultLocale });
    try {
      const mod = (await import(`./${id}.ts`)) as { default: (cap: Capture) => Promise<void> };
      await mod.default(cap);
    } catch (err) {
      failed = true;
      console.error(`  FAILED: ${err instanceof Error ? err.message : err}`);
    } finally {
      await cap.close();
    }
    for (const w of cap.written) console.log(`  wrote ${w}`);
    for (const n of cap.notes) console.log(`  note: ${n}`);
  }
  await browser.close();
  console.log('\nNext: look at every file (git diff --stat; open the pictures), then npm run gate. docs/CAPTURE.md');
} finally {
  process.kill(-server.pid!);
}
process.exit(failed ? 1 : 0);
