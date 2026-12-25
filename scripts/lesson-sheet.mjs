#!/usr/bin/env node
/**
 * One lesson on one sheet, as a learner sees it on a phone: its first page and every step, each in
 * the light and the dark theme, with the step's kind written above it and a line where the first
 * screen ends. For the author and for the pull request (docs/LESSONS.md, "Definition of done").
 *
 *   npm run lesson:sheet -- <id> [--lang lt] [--build] [--out file.png]
 *
 * It photographs the built site, so build first: `SHOW_DRAFTS=true npm run build` (a lesson in
 * draft or review is only in such a build), or pass --build to do that here. Writes
 *   .cache/lesson-sheets/<lang>-<id>.png                 the sheet
 *   .cache/lesson-review/<lang>-<id>/steps.md + step-<n>.png   each step's text and picture only,
 *        for a reviewer who must say where to look and press (docs/review/LESSON-RUBRIC.md)
 * Inside the project's container: scripts/in-container.sh npm run lesson:sheet -- <id> --build
 */
import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { chromium, devices } from '@playwright/test';
import { parse } from 'yaml';
import { localePath } from '../src/lib/locale-path.ts';
import { loadConfigFile } from './lib/config.mjs';
import { practiceFile, readLesson } from './lib/lessons.ts';
import { ownPort } from './lib/port.mjs';

const args = process.argv.slice(2);
const value = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? fallback : args[i + 1];
};
const config = loadConfigFile();
const lang = value('lang', config.defaultLocale);
const id = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.match(/^--(lang|out)$/));
if (!id) {
  console.error('usage: npm run lesson:sheet -- <lesson id> [--lang lt] [--build] [--out file.png]');
  process.exit(1);
}
const out = value('out', `.cache/lesson-sheets/${lang}-${id}.png`);
const pack = `.cache/lesson-review/${lang}-${id}`;
/** Phone: the width of the browser tests' phone; the height of the first screen the line marks. */
const PHONE = { width: 412, height: 915 };
/** Width of one screenshot on the sheet (the phone's 412 px, a little smaller). */
const SHOT = 300;

const { data } = readLesson(lang, id);
const steps = data.steps ?? [];
// One Try it, or a list of them (one per device's step).
const trySteps = existsSync(practiceFile(lang, id))
  ? [parse(readFileSync(practiceFile(lang, id), 'utf8'))?.try ?? []].flat().map((t) => t.step)
  : [];

/**
 * The address of each step. A lesson with steps per device has them under /<device>/; a step for
 * every device is shown on the first device's address.
 */
const split = steps.some((s) => s.only);
const devicesOf = data.platforms ?? [];
const stepPath = (n) => {
  const only = steps[n - 1]?.only;
  const device = split ? (only?.[0] ?? devicesOf[0]) : undefined;
  return localePath(config, lang, 'lessons', id, ...(device ? [device] : []), n);
};
const pages = [
  { label: 'first page', path: localePath(config, lang, 'lessons', id) },
  ...steps.map((s, i) => ({
    label: `${i + 1} · ${s.kind ?? '?'}${s.kind === 'do' ? ' (tick)' : ''}${trySteps.includes(i + 1) ? ' · Try it' : ''}${s.only ? ` · ${s.only.join(', ')}` : ''}`,
    title: s.title,
    path: stepPath(i + 1),
  })),
];

if (args.includes('--build')) {
  const built = spawnSync('npx', ['astro', 'build'], { stdio: 'inherit', env: { ...process.env, SHOW_DRAFTS: 'true' } });
  if (built.status !== 0) process.exit(built.status ?? 1);
}
const first = `dist/${pages[0].path.slice(config.basePath.length)}index.html`;
if (!existsSync(first)) {
  console.error(`lesson:sheet: ${first} is not built. Build first: SHOW_DRAFTS=true npm run build (or pass --build)`);
  process.exit(1);
}

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;');
const png = (buffer) => `data:image/png;base64,${buffer.toString('base64')}`;

const port = ownPort(1);
const base = `http://127.0.0.1:${port}`;
const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(port), '--ignore-lock'], {
  stdio: 'ignore',
  detached: true,
});
try {
  for (let i = 0; i < 60; i++) {
    if (
      await fetch(base + config.basePath).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch();
  const shots = new Map();
  for (const colorScheme of ['light', 'dark']) {
    const ctx = await browser.newContext({
      ...devices['Pixel 7'],
      viewport: PHONE,
      deviceScaleFactor: 1,
      colorScheme,
      reducedMotion: 'reduce',
      bypassCSP: true,
    });
    const page = await ctx.newPage();
    for (const p of pages) {
      await page.goto(base + p.path, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(200);
      // Where the first screen ends for the learner: the top of the Back / Next keys stuck to the
      // bottom (or the bottom of the screen). Then the keys stay in their place in the page, so
      // nothing is hidden under them, and the shot ends with the page's own part (no footer).
      const fold = await page.evaluate((h) => {
        const nav = document.querySelector('.player-nav');
        return nav ? Math.min(h, nav.getBoundingClientRect().top) : h;
      }, PHONE.height);
      await page.addStyleTag({ content: '.player-nav{position:static !important}' });
      const end = await page.evaluate(() => {
        const main = document.querySelector('main');
        return Math.ceil((main?.getBoundingClientRect().bottom ?? document.body.scrollHeight) + window.scrollY);
      });
      const image = await page.screenshot({
        fullPage: true,
        clip: { x: 0, y: 0, width: PHONE.width, height: Math.max(end, PHONE.height) },
      });
      shots.set(`${p.path}|${colorScheme}`, { image, fold });
    }
    await ctx.close();
  }

  const scale = SHOT / PHONE.width;
  const cards = pages.map((p) => {
    const img = (scheme) => {
      const { image, fold } = shots.get(`${p.path}|${scheme}`);
      return `<div class="shot"><img src="${png(image)}" alt=""><i style="top:${Math.round(fold * scale)}px"></i></div>`;
    };
    return `<section><h2>${esc(p.label)}</h2><p>${esc(p.title ?? data.title)}</p><div class="pair">${img('light')}${img('dark')}</div></section>`;
  });
  const sheet = await browser.newPage({ viewport: { width: 4 * (2 * SHOT + 40) + 40, height: 800 } });
  await sheet.setContent(`<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:20px;background:#f9f9f8;color:#21201c;font:15px/1.3 system-ui,sans-serif}
    h1{font-size:22px;margin:0 0 14px} h1 span{font-weight:400;color:#63635e}
    main{display:grid;grid-template-columns:repeat(4,max-content);gap:24px 32px;align-items:start}
    h2{font-size:17px;margin:0} p{margin:2px 0 8px;max-width:${2 * SHOT}px;color:#63635e}
    .pair{display:flex;gap:6px;align-items:start}
    .shot{position:relative} img{display:block;width:${SHOT}px;border:1px solid #cfceca;border-radius:6px}
    .shot i{position:absolute;left:-4px;right:-4px;border-top:3px dashed #ce2c31}
  </style><h1>${esc(lang)}/${esc(id)} <span>${esc(data.title)} · recipe: ${esc(data.recipe ?? 'none')} · phone ${PHONE.width}×${PHONE.height}, light and dark; above the red line: the first screen, before the Back and Next keys</span></h1><main>${cards.join('')}</main>`);
  await sheet.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
  mkdirSync(out.replace(/\/[^/]+$/, ''), { recursive: true });
  await sheet.screenshot({ path: out, fullPage: true });

  // The review pack: each step's words and picture, nothing else (no alt text: it would say where the mark is).
  rmSync(pack, { recursive: true, force: true });
  mkdirSync(pack, { recursive: true });
  const lines = [`# ${lang}/${id}: ${data.title}`, '', `Recipe: ${data.recipe ?? 'none'}. ${steps.length} steps.`, ''];
  for (const [i, s] of steps.entries()) {
    const n = i + 1;
    const src = s.image?.src ?? s.video?.poster;
    if (src) {
      const file = `step-${n}.png`;
      if (extname(src) === '.png') copyFileSync(`public/${src}`, `${pack}/${file}`);
      else {
        await sheet.setViewportSize({ width: 800, height: 600 });
        await sheet.setContent(
          `<body style="margin:0;background:#fff"><img style="display:block;width:800px" src="data:${extname(src) === '.svg' ? 'image/svg+xml' : 'image/webp'};base64,${readFileSync(`public/${src}`).toString('base64')}">`,
        );
        await sheet.evaluate(() => document.images[0]?.decode().catch(() => {}));
        await sheet.locator('img').screenshot({ path: `${pack}/${file}` });
      }
    }
    lines.push(
      `## Step ${n} (kind: ${s.kind ?? '?'})`,
      '',
      `Picture: ${src ? `step-${n}.png` : trySteps.includes(n) ? 'none (a practice screen of our own stands here)' : 'none'}`,
      '',
      `**${s.title}**`,
      '',
      String(s.text ?? '').trim(),
      ...(s.tip ? ['', `Tip: ${s.tip}`] : []),
      ...(s.warning ? ['', `Warning: ${s.warning}`] : []),
      '',
    );
  }
  writeFileSync(`${pack}/steps.md`, lines.join('\n'));
  if (existsSync('scripts/lesson-review-prompt.md')) copyFileSync('scripts/lesson-review-prompt.md', `${pack}/PROMPT.md`);
  await browser.close();
  console.log(`lesson:sheet: ${pages.length} pages of ${lang}/${id} → ${out}
  review pack (each step's text and picture, and the prompt) → ${pack}/`);
} finally {
  process.kill(-server.pid);
}
