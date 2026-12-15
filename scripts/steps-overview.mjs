#!/usr/bin/env node
/**
 * One sheet with the picture of every step of every lesson, for a reviewer: can you tell from the
 * picture alone where to look or press? (docs/CAPTURE.md, "What a step picture shows")
 *
 *   node scripts/steps-overview.mjs [--lang lt] [--out docs/screenshots/steps-overview.png]
 *
 * Reads content/<lang>/ and public/ directly, so no build is needed. Inside the project's
 * container: scripts/in-container.sh node scripts/steps-overview.mjs
 */
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import { chromium } from '@playwright/test';
import { loadConfigFile } from './lib/config.mjs';
import { lessonIds, readLesson } from './lib/lessons.ts';

const args = process.argv.slice(2);
const value = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i < 0 ? fallback : args[i + 1];
};
const lang = value('lang', loadConfigFile().defaultLocale);
const out = value('out', 'docs/screenshots/steps-overview.png');
const only = value('lesson', '').split(',').filter(Boolean);
const COLUMNS = Number(value('columns', 10));
const CELL = Number(value('cell', 236));

const MIME = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.avif': 'image/avif' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
/** A file under public/ as a data: address, read once however many steps show it. */
const cache = new Map();
const dataUrl = (src) => {
  if (!cache.has(src)) cache.set(src, `data:${MIME[extname(src)]};base64,${readFileSync(`public/${src}`).toString('base64')}`);
  return cache.get(src);
};

const rows = [];
let steps = 0;
for (const id of lessonIds(lang)) {
  if (only.length && !only.includes(id)) continue;
  const { data } = readLesson(lang, id);
  const cells = (data.steps ?? []).map((step, i) => {
    steps++;
    // A clip is shown by its poster.
    const src = step.image?.src ?? step.video?.poster;
    const picture = src ? `<img src="${dataUrl(src)}" alt="">` : '<div class="none"></div>';
    // A step for some devices only (only: [iphone]) says for which; its number is still its place in the lesson.
    const devices = step.only ? ` <i>${esc(step.only.join(', '))}</i>` : '';
    return `<figure>${picture}<figcaption><b>${i + 1}</b>${devices} ${esc(step.title)}</figcaption></figure>`;
  });
  rows.push(`<section><h2>${esc(id)} <span>${esc(data.title)}</span></h2><div class="row">${cells.join('')}</div></section>`);
}

const font = readFileSync(
  'node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2',
).toString('base64');
const fontLatin = readFileSync(
  'node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2',
).toString('base64');
const html = `<!doctype html><html lang="${esc(lang)}"><meta charset="utf-8"><style>
  @font-face{font-family:Sheet;src:url(data:font/woff2;base64,${fontLatin}) format('woff2');font-weight:200 800;unicode-range:U+0000-00FF,U+2013-2014,U+2018-201E}
  @font-face{font-family:Sheet;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 800;unicode-range:U+0100-02AF,U+1E00-1EFF}
  html{background:#f9f9f8;color:#21201c;font:15px/1.25 Sheet,system-ui,sans-serif}
  body{margin:0;padding:20px;width:${COLUMNS * (CELL + 8) + 8}px}
  h2{font-size:19px;font-weight:800;margin:14px 0 6px}
  h2 span{font-weight:400;color:#63635e;margin-left:8px}
  .row{display:grid;grid-template-columns:repeat(${COLUMNS},${CELL}px);gap:8px}
  figure{margin:0;background:#fdfdfc;border:1.5px solid #cfceca;border-radius:8px;overflow:hidden}
  img,.none{display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#e9e8e6}
  .none{background:repeating-linear-gradient(45deg,#e9e8e6 0 10px,#f1f0ef 10px 20px)}
  figcaption{padding:4px 7px 6px;font-size:13px;min-height:2.5em}
  figcaption b{font-weight:800}
  figcaption i{font-style:normal;color:#63635e}
</style><body>${rows.join('')}</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: COLUMNS * (CELL + 8) + 48, height: 800 } });
await page.setContent(html);
await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => {}))));
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(`steps-overview: ${steps} steps of ${rows.length} lessons (${lang}) → ${out}`);
