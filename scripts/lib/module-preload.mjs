/**
 * `<link rel="modulepreload">` for each page's scripts and every file they import. A browser learns of an
 * import only once it has the file that names it: on slow mobile data each level is one more round trip.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { walk } from './scan.mjs';

const IMPORT = /(?:from|import)\s*["'](\.\/[^"']+\.js)["']/g;

/** The files `href` pulls in by static imports, itself first. `read(href)` gives a script's text (or null). */
export function moduleGraph(href, read) {
  const seen = [href];
  for (const f of seen)
    for (const [, to] of (read(f) ?? '').matchAll(IMPORT)) {
      const url = new URL(to, `http://x${f}`).pathname;
      if (!seen.includes(url)) seen.push(url);
    }
  return seen;
}

export function addModulePreloads(html, read) {
  if (html.includes('rel="modulepreload"')) return html;
  const entries = [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map((m) => m[1]);
  const urls = [...new Set(entries.flatMap((e) => moduleGraph(e, read)))];
  return urls.length ? html.replace('</head>', `${urls.map((u) => `<link rel="modulepreload" href="${u}">`).join('')}</head>`) : html;
}

export function preloadModulesInBuild(dist, base) {
  const cache = new Map();
  const read = (href) => {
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
    const out = addModulePreloads(html, read);
    if (out !== html) writeFileSync(join(dist, file), out);
  }
}
