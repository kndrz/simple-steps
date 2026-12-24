/**
 * Font preloads for the built site. A page names its fonts only inside its stylesheet, so a phone
 * on slow mobile data fetches the HTML, then the CSS, and only then the fonts: the text first shows
 * in a fallback font and jumps when the real one arrives (a layout shift). A `<link rel="preload">`
 * in the head starts each font together with the CSS.
 *
 * Only the files the page's own text needs are preloaded: each `@font-face` has a `unicode-range`
 * and the browser downloads a file only when the page uses one of its characters, so a preload
 * for a file the page never uses would waste data. Works for any language a fork adds.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { walk } from './scan.mjs';

/** `U+0-FF,U+131,U+3??` (as written in CSS) → list of [from, to] code point ranges. */
export function parseUnicodeRange(value) {
  const ranges = [];
  for (const part of value.split(',')) {
    const m = part.trim().match(/^u\+([0-9a-f?]+)(?:-([0-9a-f]+))?$/i);
    if (!m) continue;
    if (m[1].includes('?')) {
      ranges.push([Number.parseInt(m[1].replace(/\?/g, '0'), 16), Number.parseInt(m[1].replace(/\?/g, 'f'), 16)]);
    } else {
      const from = Number.parseInt(m[1], 16);
      ranges.push([from, m[2] ? Number.parseInt(m[2], 16) : from]);
    }
  }
  return ranges;
}

/**
 * The upright (`font-style: normal`) woff2 faces of a stylesheet: `{ url, ranges }`, url as
 * written (resolved against `cssHref` when relative). A face without `unicode-range` covers all.
 */
export function fontFaces(css, cssHref) {
  const faces = [];
  for (const [, body] of css.matchAll(/@font-face\s*\{([^}]*)\}/g)) {
    if (/font-style\s*:\s*(italic|oblique)/i.test(body)) continue;
    const src = body.match(/url\(\s*["']?([^"')]+\.woff2)["']?\s*\)/i);
    if (!src) continue;
    const range = body.match(/unicode-range\s*:\s*([^;]+)/i);
    faces.push({
      url: src[1].startsWith('/') ? src[1] : new URL(src[1], `http://x${cssHref}`).pathname,
      ranges: range ? parseUnicodeRange(range[1]) : [[0, 0x10ffff]],
    });
  }
  return faces;
}

/** The code points of the text a page shows (tags, scripts and styles left out). */
export function pageCodePoints(html) {
  const text = html
    .replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(Number.parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));
  const points = new Set();
  for (const ch of text) points.add(ch.codePointAt(0));
  return points;
}

const covers = (ranges, points) => {
  for (const p of points) if (ranges.some(([a, b]) => p >= a && p <= b)) return true;
  return false;
};

/**
 * `html` with a preload for every font file its text needs, put just before its first stylesheet.
 * `readCss(href)` returns a linked stylesheet's text (or null). Unchanged if nothing to add.
 */
export function addFontPreloads(html, readCss) {
  if (html.includes('rel="preload" as="font"')) return html;
  const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"[^>]*>/g)];
  if (!links.length) return html;
  const faces = links.flatMap(([, href]) => {
    const css = readCss(href);
    return css ? fontFaces(css, href) : [];
  });
  if (!faces.length) return html;
  const points = pageCodePoints(html);
  const urls = [...new Set(faces.filter((f) => covers(f.ranges, points)).map((f) => f.url))];
  if (!urls.length) return html;
  const tags = urls.map((u) => `<link rel="preload" as="font" type="font/woff2" href="${u}" crossorigin>`).join('');
  const at = links[0].index;
  return html.slice(0, at) + tags + html.slice(at);
}

/** Add the preloads to every HTML page of a build. `base` is the site's base path ("/" or "/x/"). */
export function preloadFontsInBuild(dist, base) {
  const cache = new Map();
  const readCss = (href) => {
    if (!cache.has(href)) {
      const rel = href.startsWith(base) ? href.slice(base.length) : href.replace(/^\//, '');
      try {
        cache.set(href, readFileSync(join(dist, rel), 'utf8'));
      } catch {
        cache.set(href, null);
      }
    }
    return cache.get(href);
  };
  for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(join(dist, file), 'utf8');
    const out = addFontPreloads(html, readCss);
    if (out !== html) writeFileSync(join(dist, file), out);
  }
}
