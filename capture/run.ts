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
 *
 * A lesson about a part of the site that is switched off by default says so in its script:
 * `export const features = { progressSync: true, emailCodeLogin: true }`. Its pictures are then
 * taken from a second copy of the site built with those switches on (dist-capture/); the script
 * answers the backend's requests itself (cap.backend), so no server is needed.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { parse, stringify } from 'yaml';
import { keepFingerprints, SHOWN_LESSON } from './lib/fingerprint.ts';
import { Capture } from './lib/session.ts';
import { siteWordsOf } from './lib/site-words.ts';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const value = (name: string) => {
  const i = args.findIndex((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (i < 0) return undefined;
  const arg = args[i] ?? '';
  return arg.includes('=') ? arg.split('=')[1] : args[i + 1];
};

const config = parse(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8')) as {
  url: string;
  siteName: Record<string, string>;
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
  .filter((f) => /^\d{2,4}-[a-z0-9-]+\.ts$/.test(f))
  .map((f) => f.replace(/\.ts$/, ''));
const lessons = value('lesson')?.split(',') ?? scripts;
for (const id of lessons) {
  if (!scripts.includes(id)) {
    console.error(`capture: no capture/${id}.ts (have: ${scripts.join(', ')})`);
    process.exit(1);
  }
}

type LessonScript = { default: (cap: Capture) => Promise<void>; features?: Record<string, boolean> };
const modules = new Map<string, LessonScript>();
for (const id of lessons) modules.set(id, (await import(`./${id}.ts`)) as LessonScript);

/** One copy of the site being served: the normal one, or one with extra switches on. */
interface Site {
  base: string;
  backend: string;
  env: NodeJS.ProcessEnv;
  port: number;
}
const port = Number(value('port') ?? 4335);
const sites = new Map<string, Site>([['', { base: `http://127.0.0.1:${port}${config.basePath}`, backend: '', env: process.env, port }]]);
for (const mod of modules.values()) {
  const key = mod.features ? JSON.stringify(mod.features) : '';
  if (sites.has(key)) continue;
  // The copy with switches on: its own config file, its own folder, a backend address nobody listens on.
  const n = sites.size;
  const backend = `http://127.0.0.1:${port + 100 + n}`;
  const file = `.cache/capture/site.config.${n}.yaml`;
  mkdirSync('.cache/capture', { recursive: true });
  const original = parse(readFileSync(process.env.SITE_CONFIG || 'site.config.yaml', 'utf8')) as Record<string, unknown>;
  const features = { ...(original.features as Record<string, boolean>), ...mod.features };
  writeFileSync(file, stringify({ ...original, features, backend: { url: backend } }));
  sites.set(key, {
    base: `http://127.0.0.1:${port + n}${config.basePath}`,
    backend,
    port: port + n,
    // A hidden test build: the made-up email sender of the copy must not stop it.
    env: { ...process.env, SITE_CONFIG: file, ASTRO_OUT_DIR: n === 1 ? 'dist-capture' : `dist-capture-${n}`, NOINDEX: 'true' },
  });
}

if (!flag('no-build')) {
  for (const site of sites.values()) {
    const build = spawnSync('npm', ['run', 'build'], { stdio: 'inherit', env: site.env });
    if (build.status !== 0) process.exit(build.status ?? 1);
  }
}

const servers: ChildProcess[] = [];
let failed = false;
try {
  for (const site of sites.values()) {
    servers.push(
      spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(site.port), '--ignore-lock'], {
        stdio: 'ignore',
        detached: true,
        env: site.env,
      }),
    );
    for (
      let i = 0;
      i < 60 &&
      !(await fetch(site.base).then(
        (r) => r.ok,
        () => false,
      ));
      i++
    ) {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  const browser = await chromium.launch();
  const today = new Date().toISOString().slice(0, 10);
  for (const [id, mod] of modules) {
    console.log(`\n${id} (${lang})`);
    const site = sites.get(mod.features ? JSON.stringify(mod.features) : '')!;
    const cap = new Capture(browser, lang, id, site.base, {
      video: !flag('no-video'),
      today,
      defaultLocale: config.defaultLocale,
      backend: site.backend,
      siteWords: siteWordsOf(config, lang),
    });
    try {
      await mod.default(cap);
      // Lesson 0 shows this site itself: keep what its pages looked like (tests/e2e/capture-fresh.spec.ts).
      if (id === SHOWN_LESSON) keepFingerprints(site.env.ASTRO_OUT_DIR ?? 'dist', lang, config.defaultLocale, config.basePath);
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
  console.log(
    '\nNext: look at every file (git diff --stat; open the pictures), node scripts/picture-marks.mjs, then npm run gate. docs/CAPTURE.md',
  );
} finally {
  for (const server of servers) if (server.pid) process.kill(-server.pid);
}
process.exit(failed ? 1 : 0);
