/**
 * Pictures: PNG screenshot → WebP within the size budget, encoded by the browser itself
 * (canvas.toBlob), so captures need no image library. Also draws the "picture coming"
 * placeholder for screens that could not be captured yet.
 */
import { readFileSync } from 'node:fs';
import type { Browser, Page } from '@playwright/test';
import type { Colors } from './tokens.ts';

/** Same size as the captures (800 × 600 CSS pixels at 1.5×), so a placeholder keeps the layout. */
export const VIEWPORT = { width: 800, height: 600 };
export const SCALE = 1.5;
/** Height of the plain browser bar a capture can show above a page (session.ts, `browser:`), in CSS pixels. */
export const BROWSER_BAR = 72;
/** Leave a little room under the 120 KB gate budget (scripts/lib/media.mjs). */
export const PICTURE_BUDGET = 110 * 1024;

let encoder: Page | undefined;

async function encoderPage(browser: Browser): Promise<Page> {
  if (!encoder || encoder.isClosed()) encoder = await (await browser.newContext()).newPage();
  return encoder;
}

/** PNG → WebP at most `maxWidth` wide, lowering the quality until it fits the budget. */
export async function toWebp(
  browser: Browser,
  png: Buffer,
  { maxWidth = VIEWPORT.width * SCALE, budget = PICTURE_BUDGET } = {},
): Promise<{ data: Buffer; quality: number }> {
  const page = await encoderPage(browser);
  const out = await page.evaluate(
    async ({ b64, maxWidth, budget }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();
      const scale = Math.min(1, maxWidth / img.naturalWidth);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      const ctx = canvas.getContext('2d')!;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      let blob: Blob | null = null;
      let quality = 0.9;
      for (quality of [0.9, 0.85, 0.8, 0.75, 0.7, 0.6, 0.5, 0.4, 0.3]) {
        blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/webp', quality));
        if (blob && blob.size <= budget) break;
      }
      if (blob?.type !== 'image/webp') throw new Error('this browser cannot encode WebP');
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return { b64: btoa(bin), quality };
    },
    { b64: png.toString('base64'), maxWidth, budget },
  );
  return { data: Buffer.from(out.b64, 'base64'), quality: out.quality };
}

/** The site font as @font-face rules (data: URLs), for pages that are not ours. */
export function fontFace(family: string): string {
  const dir = 'node_modules/@fontsource-variable/atkinson-hyperlegible-next/files';
  return ['latin', 'latin-ext']
    .map((set) => {
      const b64 = readFileSync(`${dir}/atkinson-hyperlegible-next-${set}-wght-normal.woff2`).toString('base64');
      return `@font-face{font-family:'${family}';src:url(data:font/woff2;base64,${b64}) format('woff2');font-weight:200 800;}`;
    })
    .join('\n');
}

/**
 * A page that shows a screenshot under a plain browser bar: back, forward and reload signs and a
 * field with the address. Drawn in the site's own colours, like the shared drawings, so nobody
 * takes it for a part of the other company's page. The only text is the address.
 */
export function browserBarHtml(
  png: Buffer,
  { address, lang, colors, family }: { address: string; lang: string; colors: Colors; family: string },
): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sign = (d: string) =>
    `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="${colors.inkSoft}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  return `<!doctype html><html lang="${esc(lang)}"><meta charset="utf-8"><style>
    ${fontFace(family)}
    html,body{margin:0;background:${colors.sunken}}
    .bar{height:${BROWSER_BAR}px;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:0 20px 0 16px;border-bottom:2px solid ${colors.inkSoft}}
    .address{flex:1;margin-left:6px;height:40px;box-sizing:border-box;display:flex;align-items:center;padding:0 20px;border:2.5px solid ${colors.ink};border-radius:20px;background:${colors.card};color:${colors.ink};font:600 22px/1 '${family}',sans-serif;white-space:nowrap;overflow:hidden}
    img{display:block;width:${VIEWPORT.width}px;height:${VIEWPORT.height - BROWSER_BAR}px}
  </style><body>
    <div class="bar">${sign('M19 12H5m6-6-6 6 6 6')}${sign('M5 12h14m-6-6 6 6-6 6')}${sign('M20 11a8 8 0 1 0-2.3 6M20 5v6h-6')}
      <div class="address" data-address>${esc(address)}</div></div>
    <img alt="" src="data:image/png;base64,${png.toString('base64')}">
  </body></html>`;
}

/** "Picture coming soon": a calm card with a wordless picture sign and two lines from locales. */
export async function placeholderPng(
  browser: Browser,
  { title, hint, lang, colors, family }: { title: string; hint: string; lang: string; colors: Colors; family: string },
): Promise<Buffer> {
  const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: SCALE });
  const page = await ctx.newPage();
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  await page.setContent(`<!doctype html><html lang="${esc(lang)}"><meta charset="utf-8"><style>
    ${fontFace(family)}
    html,body{margin:0;height:100%;background:${colors.sunken};color:${colors.ink};font-family:'${family}',sans-serif}
    body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;text-align:center;padding:48px;box-sizing:border-box}
    svg{width:180px;height:140px}
    h1{font-size:44px;font-weight:800;margin:0;line-height:1.15}
    p{font-size:28px;margin:0;color:${colors.inkSoft};max-width:26em;line-height:1.4}
  </style><body>
    <svg viewBox="0 0 180 140" aria-hidden="true"><rect x="5" y="5" width="170" height="130" rx="16" fill="${colors.card}" stroke="${colors.ink}" stroke-width="5" stroke-dasharray="14 10"/>
    <circle cx="62" cy="52" r="15" fill="none" stroke="${colors.ink}" stroke-width="5"/>
    <path d="M25 115 L72 72 L100 98 L122 80 L157 115 Z" fill="${colors.ink}" opacity=".35"/></svg>
    <h1>${esc(title)}</h1><p>${esc(hint)}</p>
  </body></html>`);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot();
  await ctx.close();
  return png;
}
