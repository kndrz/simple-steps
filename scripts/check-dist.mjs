#!/usr/bin/env node
/**
 * Privacy and sanity checks on dist/ after a build:
 *  - no third-party requests (scripts, styles, fonts, images, frames, forms, redirects)
 *  - no unfilled {{placeholders}}
 *  - every page declares its language; every image has alt text; no <iframe>
 *  - a strict Content-Security-Policy on every page, and nothing in the page that it would block
 *  - every link to another website opens in a new tab (target=_blank rel=noopener): the learner
 *    never leaves the lesson's own tab
 *  - every email address comes with its "Copy" key (no bare mailto: link, no address as plain text)
 *  - no lookbehind in a script the browser gets (Safari and iOS before 16.4 drop the whole file)
 *  - no media query in range syntax (`@media (width<=…)`: the same browsers drop the block)
 *  - every icon drawn from the page's sprite (<use href="#…">) has its <symbol> there, once
 *  - drawings (.svg) with shapes, words and colours only: opened by its own address, one is a document
 *    without the pages' policy; and no file of a kind that could be one too
 */
import { existsSync } from 'node:fs';
import { loadConfigFile } from './lib/config.mjs';
import {
  cspProblems,
  drawingProblems,
  externalRequestsInHtml,
  externalUrlsInAsset,
  iconSpriteProblems,
  inlineScripts,
  linksLeavingTheTab,
  lookbehindsInScript,
  mailtoWithoutCopyKey,
  plainEmailAddresses,
  rangeMediaQueries,
  scanDist,
  strangeFiles,
  unlinkedMedia,
} from './lib/scan.mjs';

const dist = process.argv[2] ?? 'dist';
if (!existsSync(dist)) {
  console.error(`check-dist: ${dist}/ not found, run the build first`);
  process.exit(1);
}
const { url } = loadConfigFile();
const own = new URL(url).origin;
const oldSafari = (found) =>
  `lookbehind ${found} in a script the browser gets: Safari and iOS before 16.4 cannot read it and drop the whole script (write the expression without it)`;

const oldMedia = (found) =>
  `media query in range syntax "${found}": Safari and iOS before 16.4 and Chrome before 104 drop the block (keep vite.build.cssTarget in astro.config.ts)`;

const problems = [
  ...scanDist(dist, ['.html'], (html) => {
    const p = externalRequestsInHtml(html, own).map((x) => `external request ${x}`);
    // The root redirect page is plain HTML too, so every page gets the same policy check.
    p.push(...cspProblems(html));
    p.push(...iconSpriteProblems(html));
    p.push(
      ...linksLeavingTheTab(html, own).map(
        (a) => `outside link without target="_blank" rel="noopener" (it would take the lesson's tab away): ${a}`,
      ),
    );
    p.push(
      ...mailtoWithoutCopyKey(html).map(
        (a) => `email link without its Copy key (use src/components/EmailAddress.astro or a Markdown mailto: link): ${a}`,
      ),
    );
    p.push(
      ...plainEmailAddresses(html).map(
        (a) => `email address as plain text, without its Copy key (use src/components/EmailAddress.astro or a Markdown mailto: link): ${a}`,
      ),
    );
    // "(?<" is rare in a page: only then are its inline scripts taken out and read.
    if (html.includes('(?<')) p.push(...inlineScripts(html).flatMap(lookbehindsInScript).map(oldSafari));
    if (html.includes('@media')) p.push(...rangeMediaQueries(html).map(oldMedia));
    if (/\{\{[^}]*\}\}/.test(html)) p.push(`unfilled placeholder ${html.match(/\{\{[^}]*\}\}/)[0]}`);
    if (!/<html[^>]*\slang="[^"]+"/.test(html)) p.push('missing <html lang>');
    if (/<iframe\b/i.test(html)) p.push('<iframe> found');
    for (const img of html.match(/<img\b[^>]*>/gi) ?? []) if (!/\salt="[^"]*"/.test(img)) p.push(`img without alt: ${img}`);
    return p;
  }),
  ...scanDist(dist, ['.js', '.css', '.mjs'], (text) => externalUrlsInAsset(text).map((u) => `external URL in asset ${u}`)),
  ...scanDist(dist, ['.js', '.mjs'], (text) => lookbehindsInScript(text).map(oldSafari)),
  ...scanDist(dist, ['.css'], (text) => rangeMediaQueries(text).map(oldMedia)),
  ...scanDist(dist, ['.svg'], drawingProblems),
  ...strangeFiles(dist).map((f) => `${dist}/${f}: a kind of file this site does not publish (scripts/lib/scan.mjs › strangeFiles)`),
  // Only the media a page shows goes live (astro.config.ts › dropDisabledLocaleMedia).
  ...unlinkedMedia(dist).map((f) => `${dist}/${f}: published, but no page shows it (it may show another site's name)`),
];

if (problems.length) {
  console.error(`check-dist: ${problems.length} problem(s)\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(
  'check-dist: OK (no third-party requests, strict CSP, outside links in a new tab, emails with a Copy key, icons with their symbol, placeholders filled, lang + alt present, only media a page shows, plain drawings, no lookbehind in a script, no range media query)',
);
