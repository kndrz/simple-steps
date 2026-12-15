#!/usr/bin/env node
/**
 * Screenshots of the built site for docs and reports, phone + desktop. Run `npm run build` first.
 *   node scripts/screenshots.mjs [out-dir] [--all] [--devices]     (default out-dir: docs/screenshots)
 * Default: the proof set kept in the repo (main screens in light + dark, the other states in light).
 * --all: every screen in every variant (about 70 files; for a review, not for the repo).
 * --devices: only the screens of a lesson with steps per device. No lesson of the site has them
 *   yet, so they come from the test lessons of the devices-e2e copy: run
 *   `npm run devices-e2e -- --build-only` first (it builds .cache/devices-e2e/dist/).
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { chromium, devices } from '@playwright/test';
import { loadConfigFile } from './lib/config.mjs';
import { ownPort } from './lib/port.mjs';

const { defaultLocale: lang, basePath, start } = loadConfigFile();
const strings = JSON.parse(readFileSync(`locales/${lang}.json`, 'utf8'));
const port = ownPort(1);
const base = `http://127.0.0.1:${port}${basePath}`;
const all = process.argv.includes('--all');
const devicesOnly = process.argv.includes('--devices');
// The site to serve: this checkout's dist/, or the devices-e2e copy with its test lessons.
const site = devicesOnly ? '.cache/devices-e2e' : '.';
if (devicesOnly && !existsSync(`${site}/dist/lessons/900-device-test/index.html`)) {
  console.error('screenshots --devices: run `npm run devices-e2e -- --build-only` first');
  process.exit(1);
}
const out = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'docs/screenshots';
mkdirSync(out, { recursive: true });

// The default language lives at the site root (src/lib/locale-path.ts), so paths have no /<code>/.
const lesson = 'lessons/00-how-to-use/';
// A lesson for working people, to show a short version that is useful on its own (if this build has it:
// a lesson in draft or review is not in a production build).
const workLesson = existsSync('dist/lessons/08-part-photo/index.html') ? 'lessons/08-part-photo/' : null;
// The lesson whose "Explain it simply" panel the docs show (docs/LESSONS.md describes this drawing).
const explainLesson = ['05-first-ai-question', '13-what-is-ai', '03-passwords']
  .map((id) => `lessons/${id}/`)
  .find((path) => existsSync(`dist/${path}index.html`) && readFileSync(`dist/${path}index.html`, 'utf8').includes('data-explain'));
// One level's page: the second rung (the first one most learners skip), else the first.
const levelPage = ['everyday', 'start'].map((id) => `levels/${id}/`).find((path) => existsSync(`dist/${path}index.html`));
// "Where do I start?" exists when levels.yaml has questions.
const wherePage = existsSync('dist/where/index.html') ? 'where/' : null;

/**
 * name, path, what to do before the shot, full page or just the screen, and which variants the
 * proof set keeps ('both' themes, 'light' only, or 'none'). Every screen is visited in this order
 * either way, because later ones show the progress made in earlier ones.
 */
const shots = [
  ['home', '', null, true, 'both'],
  ...(start ? [['start', 'start/', null, true, 'both']] : []),
  ['lesson-short', lesson, null, true, 'both'],
  ...(workLesson ? [['lesson-short-work', workLesson, null, true, 'light']] : []),
  ...(explainLesson ? [['explain-panel', explainLesson, async (page) => page.locator('[data-explain-open]').click(), false, 'both']] : []),
  ['player-image', `${lesson}2/`, null, false, 'both'],
  ['player-tick', `${lesson}3/`, async (page) => page.locator('[data-did-it] input').check(), false, 'light'],
  ['player-zoom', `${lesson}4/`, async (page) => page.locator('[data-zoom]').click(), false, 'light'],
  ['player-video', `${lesson}5/`, null, false, 'both'],
  ['player-help', `${lesson}6/`, async (page) => page.locator('[data-help-open]').click(), false, 'light'],
  ['lesson-done', `${lesson}done/`, null, true, 'light'],
  ['lessons', 'lessons/', null, true, 'both'],
  ['lessons-topics', 'lessons/topics/', null, true, 'none'],
  ['levels', 'levels/', null, true, 'light'],
  ...(levelPage ? [['level', levelPage, null, true, 'light']] : []),
  ...(wherePage ? [['where', wherePage, null, true, 'light']] : []),
  ['home-continue', '', null, true, 'light'],
  ['progress', 'progress/', null, true, 'both'],
  ['progress-delete', 'progress/', async (page) => page.locator('[data-ask]').click(), true, 'none'],
  ['card', 'card/', null, true, 'light'],
  ['restore', 'restore/', null, true, 'light'],
  ['print', `${lesson}print/`, null, true, 'none'],
  ['who', 'who/', addLearners, true, 'light'],
  ['who-form', 'who/', async (page) => page.locator('[data-who-add]').click(), true, 'none'],
  ['home-who', '', async (page) => page.evaluate(() => sessionStorage.clear()).then(() => page.reload()), true, 'none'],
];

/**
 * --devices: a lesson with steps per device (tests/fixtures/devices/): "Which device do you have?"
 * on its first page, the first page for one device, and a step on that device.
 */
const deviceLesson = 'lessons/900-device-test/';
const deviceShots = [
  ['device-picker', deviceLesson, null, true, 'light'],
  ['device-cover', `${deviceLesson}iphone/`, null, true, 'none'],
  ['device-step', `${deviceLesson}iphone/4/`, null, false, 'none'],
];

/** A shared device: the first learner gets a name, then a second person is added. */
async function addLearners(page) {
  const save = async (name, picture) => {
    await page.locator(`input[name="picture"][value="${picture}"]`).check({ force: true });
    await page.locator('#who-name').fill(name);
    await page.locator('[data-who-form] button[type="submit"]').click();
  };
  await page.locator('[data-who-manage] summary').click();
  await page.locator('[data-who-manage] [data-edit]').first().click();
  await save('Ona', '🌷');
  await page.locator('[data-who-add]').click();
  await save('Jonas', '🎣');
  await page.waitForURL(base);
  await page.goto(`${base}who/`);
  await page.locator('[data-who-list] button').first().click(); // Ona is learning
  await page.goto(`${base}who/`);
}

/**
 * readme.png: three phone screens side by side (home, a lesson's short version, a step in the
 * dark theme), only what fits on the screen, for the top of the README.
 */
async function readmeBanner(browser) {
  const screens = [
    ['', 'light'],
    [workLesson ?? lesson, 'light'],
    [`${lesson}2/`, 'dark'],
  ];
  const pictures = [];
  for (const [path, colorScheme] of screens) {
    const ctx = await browser.newContext({ ...devices['Pixel 7'], deviceScaleFactor: 2, colorScheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(base + path);
    await page.waitForLoadState('networkidle');
    pictures.push((await page.screenshot()).toString('base64'));
    await ctx.close();
  }
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const imgs = pictures.map((p) => `<img src="data:image/png;base64,${p}">`).join('');
  await page.setContent(
    `<body style="margin:0;padding:24px;background:#f1f0ef;display:flex;gap:24px;justify-content:center">${imgs}</body>
     <style>img{width:360px;border-radius:24px;border:2px solid #21201c}</style>`,
  );
  await page.locator('body').screenshot({ path: `${out}/readme.png` });
  await ctx.close();
}

/**
 * explain-all.png: every "Explain it simply" drawing (public/media/shared/explain/) at phone size,
 * light next to dark, in the order of the lessons that use them. For checking a new drawing
 * against the others (DESIGN.md, "Explain-simply illustrations").
 */
async function explainSheet(browser) {
  const dir = 'public/media/shared/explain';
  if (!existsSync(dir)) return;
  const uses = new Map(); // drawing -> where it is used, in lesson order
  const byNumber = (a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10) || a.localeCompare(b); // 99 before 100
  for (const id of readdirSync(`content/${lang}/lessons`).sort(byNumber)) {
    const text = readFileSync(`content/${lang}/lessons/${id}/index.md`, 'utf8');
    for (const m of text.matchAll(/^( *)image: media\/shared\/explain\/([a-z0-9-]+)\.svg$/gm)) {
      const step = m[1].length > 2 ? text.slice(0, m.index).split('\n  - title:').length - 1 : 0;
      const where = `${Number.parseInt(id, 10)}${step ? ` (step ${step})` : ''}`;
      uses.set(m[2], [...(uses.get(m[2]) ?? []), where]);
    }
  }
  const data = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  // An <img> cannot be told which theme to use, so the dark copy gets its dark rules without the media query.
  const dark = (svg) => svg.replace(/@media screen and \(prefers-color-scheme:dark\)\{(.*)\}<\/style>/s, '$1</style>');
  const cells = [...uses].map(([name, where]) => {
    const svg = readFileSync(`${dir}/${name}.svg`, 'utf8');
    return `<figure><div><img src="${data(svg)}"><img src="${data(dark(svg))}"></div>
      <figcaption>Lesson ${where.join(', ')}: ${name}</figcaption></figure>`;
  });
  const ctx = await browser.newContext({ viewport: { width: 1700, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.setContent(
    `<body>${cells.join('')}</body>
     <style>
       body{margin:0;padding:20px;width:max-content;background:#fdfdfc;color:#21201c;font:15px/1.3 sans-serif;
         display:grid;grid-template-columns:repeat(3,max-content);gap:16px 20px}
       figure{margin:0} figure div{display:flex;gap:4px} img{display:block;width:264px;height:198px;border-radius:8px}
       figcaption{padding-top:4px}
     </style>`,
  );
  await page.locator('body').screenshot({ path: `${out}/explain-all.png` });
  await ctx.close();
}

const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(port), '--ignore-lock'], {
  cwd: site,
  stdio: 'ignore',
  detached: true,
});
try {
  for (let i = 0; i < 60; i++) {
    if (
      await fetch(base).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
    await new Promise((r) => setTimeout(r, 500));
  }
  const browser = await chromium.launch();
  for (const [device, opts] of [
    ['desktop', { viewport: { width: 1280, height: 900 } }],
    ['phone', { ...devices['Pixel 7'], deviceScaleFactor: 2 }],
  ]) {
    for (const colorScheme of ['light', 'dark']) {
      const ctx = await browser.newContext({ ...opts, colorScheme, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      for (const [name, path, prepare, fullPage, keep] of devicesOnly ? deviceShots : shots) {
        await page.goto(base + path);
        await page.waitForLoadState('networkidle');
        if (prepare) await prepare(page);
        if (!all && (keep === 'none' || (keep === 'light' && colorScheme === 'dark'))) continue;
        await page.waitForTimeout(250);
        await page.screenshot({ path: `${out}/${name}-${device}-${colorScheme}.png`, fullPage });
      }
      await ctx.close();
    }
  }
  if (!devicesOnly) {
    await readmeBanner(browser);
    await explainSheet(browser);
  }
  await browser.close();
  console.log(`screenshots in ${out}/ (${strings.meta.langName})`);
} finally {
  process.kill(-server.pid);
}
