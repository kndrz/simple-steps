#!/usr/bin/env node
/**
 * Privacy and sanity checks on dist/ after a build:
 *  - no third-party requests (scripts, styles, fonts, images, frames, forms, redirects)
 *  - no unfilled {{placeholders}}
 *  - every page declares its language; every image has alt text; no <iframe>
 *  - a strict Content-Security-Policy on every page, and nothing in the page that it would block
 */
import { existsSync } from 'node:fs';
import { loadConfigFile } from './lib/config.mjs';
import { cspProblems, externalRequestsInHtml, externalUrlsInAsset, scanDist } from './lib/scan.mjs';

const dist = process.argv[2] ?? 'dist';
if (!existsSync(dist)) {
  console.error(`check-dist: ${dist}/ not found, run the build first`);
  process.exit(1);
}
const { url } = loadConfigFile();
const own = new URL(url).origin;

const problems = [
  ...scanDist(dist, ['.html'], (html) => {
    const p = externalRequestsInHtml(html, own).map((x) => `external request ${x}`);
    // The root redirect page is plain HTML too, so every page gets the same policy check.
    p.push(...cspProblems(html));
    if (/\{\{[^}]*\}\}/.test(html)) p.push(`unfilled placeholder ${html.match(/\{\{[^}]*\}\}/)[0]}`);
    if (!/<html[^>]*\slang="[^"]+"/.test(html)) p.push('missing <html lang>');
    if (/<iframe\b/i.test(html)) p.push('<iframe> found');
    for (const img of html.match(/<img\b[^>]*>/gi) ?? []) if (!/\salt="[^"]*"/.test(img)) p.push(`img without alt: ${img}`);
    return p;
  }),
  ...scanDist(dist, ['.js', '.css', '.mjs'], (text) => externalUrlsInAsset(text).map((u) => `external URL in asset ${u}`)),
];

if (problems.length) {
  console.error(`check-dist: ${problems.length} problem(s)\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('check-dist: OK (no third-party requests, strict CSP, placeholders filled, lang + alt present)');
