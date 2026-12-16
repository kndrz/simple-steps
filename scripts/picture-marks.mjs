#!/usr/bin/env node
/**
 * Finds the marks (amber rings, arrows, numbers: docs/CAPTURE.md) on every step picture and writes
 * where they are to capture/picture-marks.json. A phone then shows a bigger window around them
 * (src/lib/crop.ts); the zoom key still shows the whole picture.
 *
 *   npm run marks                                  # new or changed pictures only; hand fixes stay
 *   npm run marks -- --again                       # look at every picture again
 *   npm run marks -- --sheet x.png                 # also draw what was found, to look at
 *   scripts/in-container.sh npm run marks          # the same in the project's container
 *
 * Run it after a capture (or a picture made by hand); tests/unit/picture-marks.test.ts fails until
 * every picture is in the file, and while it holds a picture that is gone (each run drops those). A wrong find can be fixed by hand in the file: x, y, width, height
 * in pixels of the picture. Reads the pixels in a headless browser (Playwright, no other tool).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { walk } from './lib/scan.mjs';

const OUT = 'capture/picture-marks.json';
const DIRS = ['public/media', 'public/third-party'];
const RASTER = /\.(webp|png|jpe?g|avif)$/i;
const args = process.argv.slice(2);
const again = args.includes('--again');
const sheet = args.includes('--sheet') ? args[args.indexOf('--sheet') + 1] : undefined;

const id = (bytes) => createHash('sha256').update(bytes).digest('hex').slice(0, 16);
const before = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')).pictures : {};
const files = DIRS.flatMap((dir) => (existsSync(dir) ? walk(dir).map((f) => `${dir}/${f.replace(/\\/g, '/')}`) : []))
  .filter((f) => RASTER.test(f))
  .sort();

const pictures = {};
const todo = [];
for (const file of files) {
  const bytes = readFileSync(file);
  const key = id(bytes);
  if (pictures[key]) continue; // the same picture twice: one entry
  if (before[key] && !again) pictures[key] = before[key];
  else todo.push({ file, key, bytes });
}

if (todo.length || sheet) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const { file, key, bytes } of todo) {
    const type = `image/${file.split('.').pop().replace('jpg', 'jpeg')}`;
    const found = await page.evaluate(findMarks, `data:${type};base64,${bytes.toString('base64')}`);
    pictures[key] = { file: file.replace(/^public\//, ''), size: [found.width, found.height], marks: found.marks };
    console.log(`${file}: ${found.marks.length} mark(s)`);
  }
  if (sheet) await drawSheet(page, files, pictures, sheet);
  await browser.close();
}

const sorted = Object.fromEntries(Object.entries(pictures).sort(([, a], [, b]) => a.file.localeCompare(b.file)));
const text = `${JSON.stringify(
  {
    about:
      'Marks on step pictures: x, y, width, height in pixels of the file. Written by scripts/picture-marks.mjs; fix by hand if a find is wrong.',
    pictures: sorted,
  },
  (k, v) => (k === 'size' || (Array.isArray(v) && typeof v[0] === 'number') ? JSON.stringify(v) : v),
  2,
).replace(/"(\[[\d,]+\])"/g, '$1')}\n`;
writeFileSync(OUT, text);
console.log(`${OUT}: ${Object.keys(sorted).length} pictures (${todo.length} looked at now)`);

/**
 * In the browser: the boxes of marker-coloured shapes. The marker is the site's amber with an ink
 * line (docs/DESIGN.md); rings, arrows and number badges are big hollow-ish shapes. Filled amber
 * keys of the site itself (and its logo) are filled almost to the edge; thin lines are underlines.
 */
async function findMarks(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const { naturalWidth: w, naturalHeight: h } = img;
  const canvas = new OffscreenCanvas(w, h);
  const g = canvas.getContext('2d');
  g.drawImage(img, 0, 0);
  const px = g.getImageData(0, 0, w, h).data;
  const CELL = 4;
  const gw = Math.ceil(w / CELL);
  const gh = Math.ceil(h / CELL);
  const grid = new Uint8Array(gw * gh);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      // Amber #ffc53d, give or take the WebP colours.
      if (Math.abs(px[i] - 255) < 30 && Math.abs(px[i + 1] - 197) < 32 && Math.abs(px[i + 2] - 61) < 50) {
        grid[Math.floor(y / CELL) * gw + Math.floor(x / CELL)]++;
      }
    }
  }
  const on = (i) => grid[i] >= 4;
  const seen = new Uint8Array(gw * gh);
  const marks = [];
  for (let i = 0; i < gw * gh; i++) {
    if (!on(i) || seen[i]) continue;
    let [x0, y0, x1, y1, n] = [gw, gh, -1, -1, 0];
    const stack = [i];
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop();
      const x = j % gw;
      const y = Math.floor(j / gw);
      n++;
      [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const [nx, ny] = [x + dx, y + dy];
          if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
          const k = ny * gw + nx;
          if (!seen[k] && on(k)) {
            seen[k] = 1;
            stack.push(k);
          }
        }
      }
    }
    const [bw, bh] = [x1 - x0 + 1, y1 - y0 + 1];
    const fill = n / (bw * bh);
    if (n < 12 || bw * CELL < 40 || bh * CELL < 40 || fill >= 0.82) continue;
    marks.push([x0 * CELL, y0 * CELL, Math.min(bw * CELL, w - x0 * CELL), Math.min(bh * CELL, h - y0 * CELL)]);
  }
  return { width: w, height: h, marks };
}

/** A page of every picture, a third of its size, with red boxes where marks were found. */
async function drawSheet(page, list, pictures, path) {
  const byFile = new Map(Object.values(pictures).map((p) => [`public/${p.file}`, p]));
  const tiles = list
    .filter((f) => byFile.has(f))
    .map((f) => {
      const p = byFile.get(f);
      const k = 400 / p.size[0];
      const boxes = p.marks
        .map(([x, y, bw, bh]) => `<i style="left:${x * k}px;top:${y * k}px;width:${bw * k}px;height:${bh * k}px"></i>`)
        .join('');
      const type = `image/${f.split('.').pop().replace('jpg', 'jpeg')}`;
      return `<figure><div><img src="data:${type};base64,${readFileSync(f).toString('base64')}">${boxes}</div><figcaption>${p.file}</figcaption></figure>`;
    })
    .join('');
  await page.setContent(
    `<style>body{display:flex;flex-wrap:wrap;gap:8px;margin:8px;width:1640px;font:12px sans-serif}figure{margin:0}div{position:relative;width:400px}img{width:400px;display:block}i{position:absolute;outline:2px solid red}</style>${tiles}`,
  );
  await page.screenshot({ path, fullPage: true });
  console.log(`sheet: ${path}`);
}
