#!/usr/bin/env node
/**
 * Turn a fresh build (dist/) into what a static host serves. Used by the Deploy workflow and by
 * scripts/deploy-pages.sh, so a manual deploy and CI give the same files.
 *
 *   node scripts/prepare-pages.mjs [--out DIR] [--noindex]      (or NOINDEX=true)
 *
 * - CNAME with the host of `url` in site.config.yaml (GitHub Pages custom domain), unless the
 *   site lives on *.github.io.
 * - .nojekyll, so GitHub Pages serves folders that start with "_" (Astro's _astro/).
 * - --noindex: keep search engines out while testing: a robots <meta> in every page, no sitemap.
 *   robots.txt still allows crawling, or crawlers would never read the meta (audit HD-4).
 *   Building with NOINDEX=true does the same already; this also covers a public build.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { loadConfigFile } from './lib/config.mjs';
import { walk } from './lib/scan.mjs';
import { isMain } from './lib/cli.ts';

export const ROBOTS_META = '<meta name="robots" content="noindex, nofollow">';

/** Add the robots meta right after <head> (once; kept when the page already has a noindex one). */
export function addNoindex(html) {
  if (html.includes(ROBOTS_META) || /<meta name="robots" content="noindex/.test(html)) return html;
  return html.replace(/<head(\s[^>]*)?>/i, (head) => `${head}${ROBOTS_META}`);
}

/** @param {{ dist?: string, out?: string, noindex?: boolean, config?: { url: string } }} [options] */
export function preparePages({ dist = 'dist', out = dist, noindex = false, config = loadConfigFile() } = {}) {
  if (!existsSync(join(dist, 'index.html'))) throw new Error(`${dist}/index.html not found: run the build first`);
  if (resolve(out) !== resolve(dist)) {
    rmSync(out, { recursive: true, force: true });
    mkdirSync(out, { recursive: true });
    cpSync(dist, out, { recursive: true });
  }
  const host = new URL(config.url).host;
  if (!host.endsWith('.github.io')) writeFileSync(join(out, 'CNAME'), `${host}\n`);
  writeFileSync(join(out, '.nojekyll'), '');
  if (noindex) {
    writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nAllow: /\n');
    rmSync(join(out, 'sitemap.xml'), { force: true });
    for (const file of walk(out).filter((f) => f.endsWith('.html'))) {
      const path = join(out, file);
      writeFileSync(path, addNoindex(readFileSync(path, 'utf8')));
    }
  }
  return { host, noindex };
}

if (isMain(import.meta.url)) {
  const { values } = parseArgs({
    options: { out: { type: 'string', default: 'dist' }, noindex: { type: 'boolean', default: false } },
  });
  const noindex = values.noindex || process.env.NOINDEX === 'true';
  const { host } = preparePages({ out: values.out, noindex });
  console.log(`prepare-pages: ${values.out}/ ready for ${host}${noindex ? ' (noindex)' : ''}`);
}
