#!/usr/bin/env node
/**
 * Journey walk (docs/ux-audit-checklist.md): a new learner goes through several lessons in a row,
 * pressing only the site's own way on (the giant key, the amber key, "Next lesson"), on phones and
 * a laptop. On every screen it notes what the per-step tests cannot see, because they look at one
 * page at a time:
 *   - the same question asked again (which device, who is learning) during one walk
 *   - a "next lesson" with no version for the device the learner is on
 *   - a dead end (no way on) or a key that does not move
 *   - anything left under the bottom bar when the page is scrolled to its end
 *   - the enlarged picture opening cut at its sides, or under its own keys
 *   - more than one main (amber) key on the first screen
 *   - sideways scroll, and script errors
 * It does not judge words or looks: read the screenshots against the checklist for that.
 * Not part of the gate; run it before a release, after a change to the player, and when adding lessons.
 *
 *   npm run build:test && npm run ux:walk                 every profile, 7 lessons from home
 *   npm run ux:walk -- --profile android-360 --from /lessons/00-how-to-use/ --lessons 5
 *   npm run ux:walk -- --scheme dark --out .cache/ux-walk-dark
 *   BASE=https://example.org npm run ux:walk              a deployed site instead of dist/
 *
 * Writes .cache/ux-walk/<profile>/ (screenshots of every flagged screen, log.json) and
 * .cache/ux-walk/summary.md, where one problem met on many screens is one line with its places. If the
 * pinned Playwright browser is missing (a cloud container), set PW_CHROMIUM=/opt/pw-browsers/chromium.
 */
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';

const { values: opt } = parseArgs({
  options: {
    profile: { type: 'string', multiple: true },
    from: { type: 'string', default: '/' },
    lessons: { type: 'string', default: '7' },
    scheme: { type: 'string', default: 'light' },
    out: { type: 'string', default: '.cache/ux-walk' },
  },
});

const UA = {
  iphone:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  windows: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
};
/** The screens a learner really has: Safari's bars take room, so an iPhone's page is lower than its screen. */
const PROFILES = {
  'iphone-320': { ua: UA.iphone, width: 320, height: 568, mobile: true, device: 'iphone' },
  'iphone-390': { ua: UA.iphone, width: 390, height: 664, mobile: true, device: 'iphone' },
  'android-320': { ua: UA.android, width: 320, height: 640, mobile: true, device: 'android' },
  'android-360': { ua: UA.android, width: 360, height: 740, mobile: true, device: 'android' },
  'android-390': { ua: UA.android, width: 390, height: 760, mobile: true, device: 'android' },
  'laptop-1366': { ua: UA.windows, width: 1366, height: 768, mobile: false, device: 'windows' },
};

const names = opt.profile ?? Object.keys(PROFILES);
for (const n of names) if (!PROFILES[n]) throw new Error(`unknown profile ${n}; known: ${Object.keys(PROFILES).join(', ')}`);

const browser = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
let server;
const results = [];
try {
  let base = process.env.BASE?.replace(/\/$/, '');
  if (!base) {
    const port = 4329;
    // Astro itself, not through npx: killing npx would leave the server running on the port.
    server = spawn(
      process.execPath,
      ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(port), '--ignore-lock'],
      {
        stdio: 'ignore',
      },
    );
    base = `http://127.0.0.1:${port}`;
    for (let i = 0; ; i++) {
      try {
        if ((await fetch(`${base}/`)).ok) break;
      } catch {}
      if (i > 60) throw new Error('astro preview did not start: run npm run build:test first');
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  for (const name of names) results.push(await walk(name, PROFILES[name], base));
} finally {
  await browser.close();
  server?.kill();
}

const lines = [`# Journey walk: ${opt.lessons} lessons from ${opt.from}, ${opt.scheme}`, ''];
for (const r of results) {
  lines.push(`## ${r.name}`, '', `${r.log.length} screens, ${r.lessonsDone} lessons finished.`, '');
  const asked = r.log.filter((e) => e.kind === 'device-question');
  if (asked.length > 1) lines.push(`- **Asked the device ${asked.length} times**: ${asked.map((e) => e.path).join(', ')}`);
  // One problem met on many screens is one line: its words without the measures, then its places.
  const seen = new Map();
  for (const e of r.log)
    for (const i of e.issues) {
      const key = i.replace(/\s*\([^)]*\)/g, '');
      seen.set(key, [...(seen.get(key) ?? []), e.path]);
    }
  for (const [issue, at] of seen) lines.push(`- ${issue} (${at.length}×): ${[...new Set(at)].join(', ')}`);
  for (const e of r.errors) lines.push(`- script error: ${e}`);
  lines.push('');
}
mkdirSync(opt.out, { recursive: true });
writeFileSync(`${opt.out}/summary.md`, `${lines.join('\n')}\n`);
console.log(lines.join('\n'));

async function walk(name, p, base) {
  const dir = `${opt.out}/${name}${opt.scheme === 'light' ? '' : `-${opt.scheme}`}`;
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({
    userAgent: p.ua,
    viewport: { width: p.width, height: p.height },
    isMobile: p.mobile,
    hasTouch: p.mobile,
    colorScheme: opt.scheme,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`${page.url()} ${e.message}`));
  const log = [];
  let n = 0;
  let lessonsDone = 0;
  let lastPath = '';
  await page.goto(base + opt.from);
  await page.waitForLoadState('networkidle');

  while (n < 200 && lessonsDone < Number(opt.lessons)) {
    n++;
    await page.waitForTimeout(200);
    const path = new URL(page.url()).pathname;
    const info = await page.evaluate(screen);
    const issues = [];
    if (info.hscroll) issues.push('sideways scroll');
    if (info.mainKeys > 1) issues.push(`${info.mainKeys} main keys on the first screen: ${info.mainKeyWords.join(' / ')}`);
    if (path === lastPath) issues.push('the way on did not move');
    if (info.kind === 'device-question' && !info.devices.includes(p.device))
      issues.push(`"next lesson" has no version for ${p.device} (offers ${info.devices.join(', ')})`);
    // On the first screen, a picture or a key cut in two by the bottom bar: the learner sees half of it.
    for (const h of await page.evaluate(cutByBar)) issues.push(`cut by the bottom bar on the first screen: ${h}`);
    // Anything still under the bottom bar at the end of the page can never be seen.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(120);
    for (const h of await page.evaluate(underBar)) issues.push(`under the bottom bar at the end of the page: ${h}`);
    await page.evaluate(() => window.scrollTo(0, 0));
    const zoom = info.kind === 'step' ? await checkZoom(page) : undefined;
    if (zoom) issues.push(...zoom);
    log.push({ n, path, kind: info.kind, h1: info.h1, issues });
    if (issues.length || info.kind !== 'step') await page.screenshot({ path: `${dir}/${String(n).padStart(3, '0')}-${info.kind}.png` });
    lastPath = path;

    let next;
    if (info.kind === 'device-question') next = page.locator(`[data-device="${p.device}"] a, main a[href$="/${p.device}/"]`).first();
    else if (info.kind === 'step') next = page.locator('.player-nav a[rel=next]');
    else if (info.kind === 'done') {
      lessonsDone++;
      next = page.locator('[data-next-box] a.button-giant');
    } else next = page.locator('main a.button-giant').first();
    if (!(await next.count()) || !(await next.isVisible().catch(() => false))) {
      if (info.kind !== 'device-question') issues.push('dead end: no way on');
      break;
    }
    await next.click();
    await page.waitForLoadState('networkidle').catch(() => {});
  }
  await ctx.close();
  writeFileSync(`${dir}/log.json`, JSON.stringify({ name, scheme: opt.scheme, log, errors }, null, 1));
  return { name, log, errors, lessonsDone };
}

/** In the page: what kind of screen this is and what the learner sees first. */
function screen() {
  const shown = (e) => {
    const r = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('[hidden], dialog:not([open])');
  };
  const kind = document.querySelector('[data-device-choices], [data-device-question]')
    ? 'device-question'
    : document.querySelector('.player-nav')
      ? 'step'
      : document.querySelector('[data-next-box]')
        ? 'done'
        : document.querySelector('.button-giant')
          ? 'cover'
          : 'page';
  const main = [
    ...document.querySelectorAll('main :is(.button-giant, a.button:not(.button-secondary), button.button:not(.button-secondary))'),
  ]
    .filter(shown)
    .filter((e) => e.getBoundingClientRect().top < innerHeight && !e.closest('.player-nav, dialog'));
  return {
    kind,
    h1: document.querySelector('h1')?.textContent?.trim().replace(/\s+/g, ' '),
    hscroll: document.documentElement.scrollWidth > innerWidth + 1,
    devices: [...document.querySelectorAll('[data-device]')].map((e) => e.getAttribute('data-device')),
    mainKeys: main.length,
    mainKeyWords: main.map((e) => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)),
  };
}

/** In the page, scrolled to its end: what sits under a bar fixed to the bottom of the screen. */
function underBar() {
  const bars = [...document.querySelectorAll('body *')].filter((e) => {
    const s = getComputedStyle(e);
    const r = e.getBoundingClientRect();
    return (s.position === 'fixed' || s.position === 'sticky') && r.height > 0 && r.bottom >= innerHeight - 2 && r.top > innerHeight / 2;
  });
  if (!bars.length) return [];
  const top = Math.min(...bars.map((e) => e.getBoundingClientRect().top));
  const out = [];
  for (const e of document.querySelectorAll('main :is(img, figure, a, button, summary, p, li, h2, label, input, textarea)')) {
    if (bars.some((b) => b.contains(e)) || e.closest('dialog, [hidden], footer')) continue;
    const r = e.getBoundingClientRect();
    if (r.height < 4 || r.width < 4 || getComputedStyle(e).visibility === 'hidden') continue;
    if (r.bottom > top + 4 && r.top < innerHeight)
      out.push(`${e.tagName.toLowerCase()} "${(e.textContent || e.getAttribute('alt') || '').trim().slice(0, 40)}"`);
  }
  return out.slice(0, 4);
}

/** In the page, not scrolled: pictures and keys that the bottom bar cuts in two. */
function cutByBar() {
  const nav = document.querySelector('.player-nav');
  if (!nav) return [];
  const top = nav.getBoundingClientRect().top;
  const out = [];
  for (const e of document.querySelectorAll('main :is([data-zoom], .choice, a.button, button.button, summary, .note)')) {
    if (nav.contains(e) || e.closest('dialog, [hidden], footer')) continue;
    const r = e.getBoundingClientRect();
    if (r.height < 8 || getComputedStyle(e).visibility === 'hidden') continue;
    if (r.top < top - 8 && r.bottom > top + 8)
      out.push(
        `${e.matches('[data-zoom]') ? 'picture' : 'key'} "${(e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}" (${Math.round(r.bottom - top)}px hidden)`,
      );
  }
  return out.slice(0, 3);
}

/** Opens the step's first picture key: the picture should open whole, and never under its own keys. */
async function checkZoom(page) {
  const key = page.locator('main [data-zoom]').first();
  if (!(await key.count()) || !(await key.isVisible())) return undefined;
  try {
    await key.click({ timeout: 2000 });
    await page.waitForTimeout(350);
    const z = await page.evaluate(() => {
      const d = document.querySelector('[data-zoom-dialog]');
      if (!d?.open) return undefined;
      const r = d.querySelector('[data-zoom-img]').getBoundingClientRect();
      const bar = d.querySelector('.zoom-bar').getBoundingClientRect();
      const box = d.querySelector('[data-zoom-scroll]').getBoundingClientRect();
      return { left: r.left, right: r.right, bottom: r.bottom, height: r.height, barTop: bar.top, boxTop: box.top, vw: innerWidth };
    });
    await page.keyboard.press('Escape');
    if (!z) return ['the picture key opened nothing'];
    const out = [];
    if (z.left < -2 || z.right > z.vw + 2)
      out.push(
        `enlarged picture opens wider than the screen, cut at its sides (${Math.round(z.left)} to ${Math.round(z.right)} on a ${z.vw}px screen); it should open fitted to the width`,
      );
    if (z.bottom > z.barTop + 2 && z.height <= z.barTop - z.boxTop) out.push('enlarged picture opens under its own keys');
    return out;
  } catch (e) {
    return [`picture key: ${e.message.split('\n')[0]}`];
  }
}
