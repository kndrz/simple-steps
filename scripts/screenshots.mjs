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
import { parse } from 'yaml';
import { diagramSvg } from '../src/lib/diagram.ts';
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
// A lesson whose explanation is a diagram of the kit (docs/DESIGN.md, "Diagram kit"), shown open.
const diagramLesson = ['07-family-message']
  .map((id) => `lessons/${id}/`)
  .find(
    (path) =>
      existsSync(`dist/${path}index.html`) && readFileSync(`dist/${path}index.html`, 'utf8').includes('class="explain-drawing diagram"'),
  );
// One level's page: the second rung (the first one most learners skip), else the first.
const levelPage = ['everyday', 'start'].map((id) => `levels/${id}/`).find((path) => existsSync(`dist/${path}index.html`));
// "Where do I start?" exists when levels.yaml has questions.
const wherePage = existsSync('dist/where/index.html') ? 'where/' : null;
// "Try it" (practice.yaml): the step with the search page. Since lesson 22's rewrite (2026-12-24) no
// lesson of the site has one (its old practice is the test lesson 954-practice-search of the
// devices-e2e copy), so these shots wait for a lesson that does. "Check yourself": lesson 22's test.
const tryLesson = 'lessons/22-find-a-recipe/';
const tryStep =
  existsSync(`dist/${tryLesson}1/index.html`) && readFileSync(`dist/${tryLesson}1/index.html`, 'utf8').includes('data-try-data');
const checkPage = existsSync(`dist/${tryLesson}check/index.html`) ? `${tryLesson}check/` : null;
/** Type the search, then press the ad: the results with the ad's own answer under the screen. */
async function tryAd(page) {
  await page.locator('[data-try-screen] [data-part="address"]:visible').click();
  const words = await page.locator('[data-try-data]').evaluate((el) => JSON.parse(el.textContent).tasks[1].accept[0]);
  await page.locator('#try-input').fill(words);
  await page.locator('#try-input').press('Enter');
  await page.locator('[data-try-screen] [data-part="pots"]').click();
}
/** The first task with its hint: the address bar ringed. */
async function tryHint(page) {
  await page.locator('[data-try-hint]').click();
  await page.locator('.try-task').evaluate((el) => el.scrollIntoView({ block: 'start' }));
}
/** "Check yourself" with a wrong answer and the right one open. */
async function checkOpen(page) {
  const first = page.locator('.check-question').first();
  await first.locator('details.check-answer:has(.is-again) summary').first().click();
  await first.locator('details.check-answer:has(.is-right) summary').first().click();
  await first.locator('h2').evaluate((el) => el.scrollIntoView({ block: 'start' }));
}

/**
 * name, path, what to do before the shot, full page or just the screen, and which variants the
 * proof set keeps ('both' themes, 'light' only, or 'none'). Every screen is visited in this order
 * either way, because later ones show the progress made in earlier ones.
 */
const shots = [
  ['home', '', null, true, 'both'],
  ...(start?.choices?.length ? [['start', 'start/', null, true, 'both']] : []),
  ['lesson-short', lesson, null, true, 'both'],
  ...(workLesson ? [['lesson-short-work', workLesson, null, true, 'light']] : []),
  ...(explainLesson ? [['explain-panel', explainLesson, async (page) => page.locator('[data-explain-open]').click(), false, 'both']] : []),
  ...(diagramLesson
    ? [['explain-diagram', diagramLesson, async (page) => page.locator('[data-explain-open]').click(), false, 'both']]
    : []),
  ['player-image', `${lesson}2/`, null, false, 'both'],
  ['player-tick', `${lesson}3/`, async (page) => page.locator('[data-did-it] input').check(), false, 'light'],
  ['player-zoom', `${lesson}4/`, async (page) => page.locator('[data-zoom]').click(), false, 'light'],
  ['player-video', `${lesson}5/`, null, false, 'both'],
  ['player-help', `${lesson}6/`, async (page) => page.locator('[data-help-open]').click(), false, 'light'],
  ['lesson-done', `${lesson}done/`, null, true, 'light'],
  ...(tryStep
    ? [
        ['try-it', `${tryLesson}1/`, tryAd, false, 'both'],
        ['try-it-hint', `${tryLesson}1/`, tryHint, false, 'light'],
      ]
    : []),
  ...(checkPage ? [['try-it-check', checkPage, checkOpen, false, 'light']] : []),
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
  await save('Ona', 'flower');
  await page.locator('[data-who-add]').click();
  await save('Jonas', 'fishing');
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
 * explain-all.png: every "Explain it simply" picture at phone size, light next to dark, in the
 * order of the lessons that use them: the drawn scenes (public/media/shared/explain/) and the
 * diagrams of the kit (src/lib/diagram.ts). For checking a new one against the others (docs/DESIGN.md,
 * "Explain-simply illustrations").
 */
async function explainSheet(browser) {
  const dir = 'public/media/shared/explain';
  const uses = new Map(); // picture -> { svg, name, where it is used, in lesson order }
  const byNumber = (a, b) => Number.parseInt(a, 10) - Number.parseInt(b, 10) || a.localeCompare(b); // 99 before 100
  for (const id of readdirSync(`content/${lang}/lessons`).sort(byNumber)) {
    const text = readFileSync(`content/${lang}/lessons/${id}/index.md`, 'utf8');
    const data = parse(text.split(/\n---\n/)[0].replace(/^---\n/, '')) ?? {};
    const all = [data.explain, ...(data.steps ?? []).map((s) => s.explain)];
    for (const [step, e] of all.entries()) {
      if (!e) continue;
      const key = e.image ?? JSON.stringify(e);
      const where = `${Number.parseInt(id, 10)}${step ? ` (step ${step})` : ''}`;
      if (!uses.has(key)) {
        const svg = e.image ? readFileSync(`public/${e.image}`, 'utf8') : diagramSvg(e, e.alt, { standalone: true });
        const name = e.image
          ? e.image
              .split('/')
              .pop()
              .replace(/\.svg$/, '')
          : `diagram: ${e.diagram}`;
        uses.set(key, { svg, name, where: [] });
      }
      uses.get(key).where.push(where);
    }
  }
  if (uses.size === 0 || !existsSync(dir)) return;
  const url = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  // An <img> cannot be told which theme to use, so the dark copy gets its dark rules without the media query.
  const dark = (svg) => svg.replace(/@media screen and \(prefers-color-scheme:dark\)\{(.*)\}<\/style>/s, '$1</style>');
  const cells = [...uses.values()].map(
    ({ svg, name, where }) => `<figure><div><img src="${url(svg)}"><img src="${url(dark(svg))}"></div>
      <figcaption>Lesson ${where.join(', ')}: ${name}</figcaption></figure>`,
  );
  const ctx = await browser.newContext({ viewport: { width: 1700, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.setContent(
    `<body>${cells.join('')}</body>
     <style>
       body{margin:0;padding:20px;width:max-content;background:#fdfdfc;color:#21201c;font:15px/1.3 sans-serif;
         display:grid;grid-template-columns:repeat(3,max-content);gap:16px 20px;align-items:start}
       figure{margin:0} figure div{display:flex;gap:4px;align-items:start} img{display:block;width:264px;height:auto;border-radius:8px}
       figcaption{padding-top:4px}
     </style>`,
  );
  await page.locator('body').screenshot({ path: `${out}/explain-all.png` });
  await ctx.close();
}

/**
 * explain-kit.png: one example of each layout of the diagram kit (docs/DESIGN.md, "Diagram kit"),
 * light next to dark, at phone size. The examples are the ones docs/LESSONS.md shows.
 */
async function kitSheet(browser) {
  const kit = [
    ['flow', { parts: ['globe', { show: 'mail', look: 'blue' }, { show: 'ticket', look: 'amber' }, { show: 'door-open', mark: 'tick' }] }],
    [
      'compare',
      {
        left: { parts: ['someone', { show: 'key', look: 'amber' }], mark: 'tick' },
        right: { parts: ['someone', { show: 'key', look: 'amber', many: true }], mark: 'cross' },
      },
    ],
    ['before-after', { before: ['scroll-text'], after: [{ show: 'sticky-note', look: 'amber' }] }],
    [
      'what-goes-where',
      {
        rows: [
          { thing: { show: 'message-square', look: 'amber' }, place: { show: 'folder', look: 'blue' }, mark: 'cross' },
          { thing: { show: 'message-square', look: 'amber' }, place: 'building' },
        ],
      },
    ],
    ['layers', { layers: [[{ show: 'lock', look: 'amber' }, 'smartphone'], ['door-closed']] }],
    ['cycle', { parts: ['you', 'message-square', 'helper', { show: 'search', mark: 'tick' }] }],
  ];
  const url = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  const dark = (svg) => svg.replace(/@media screen and \(prefers-color-scheme:dark\)\{(.*)\}<\/style>/s, '$1</style>');
  const cells = kit.map(([diagram, parts]) => {
    const svg = diagramSvg({ diagram, ...parts, alt: diagram, lines: [] }, diagram, { standalone: true });
    return `<figure><div><img src="${url(svg)}"><img src="${url(dark(svg))}"></div><figcaption>diagram: ${diagram}</figcaption></figure>`;
  });
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.setContent(
    `<body>${cells.join('')}</body>
     <style>
       body{margin:0;padding:20px;width:max-content;background:#fdfdfc;color:#21201c;font:15px/1.3 sans-serif;
         display:grid;grid-template-columns:repeat(2,max-content);gap:16px 24px;align-items:start}
       figure{margin:0} figure div{display:flex;gap:4px;align-items:start} img{display:block;width:300px;height:auto;border-radius:8px}
       figcaption{padding-top:4px}
     </style>`,
  );
  await page.locator('body').screenshot({ path: `${out}/explain-kit.png` });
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
    await kitSheet(browser);
  }
  await browser.close();
  console.log(`screenshots in ${out}/ (${strings.meta.langName})`);
} finally {
  process.kill(-server.pid);
}
