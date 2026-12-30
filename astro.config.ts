import { existsSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import { loadConfig } from './src/lib/config';
import { publicBuildProblem } from './src/lib/context';
import { isLocaleCode } from './src/lib/locale-code';
import { preloadFontsInBuild } from './scripts/lib/font-preload.mjs';
import { frameGuardHash } from './scripts/lib/frame-guard.mjs';
import { preloadModulesInBuild } from './scripts/lib/module-preload.mjs';
import { unlinkedMedia } from './scripts/lib/scan.mjs';
import { makeSmallCopies } from './scripts/lib/small-pictures.mjs';

// Everything deployment-specific comes from site.config.yaml (or $SITE_CONFIG).
const site = loadConfig();
const sync = site.features.progressSync ? new URL(site.backend.url).origin : '';

/**
 * A site search engines can find must not show the template's fake operator (audit PR-1): the
 * build stops while site.config.yaml still has placeholders. A hidden test build
 * (NOINDEX=true) is allowed; its legal pages say "test site" instead of fake details.
 */
const noFakeOperator: AstroIntegration = {
  name: 'no-fake-operator',
  hooks: {
    'astro:config:setup': ({ command }) => {
      const problem = command === 'build' ? publicBuildProblem(site) : null;
      if (problem) throw new Error(problem);
    },
  },
};

/**
 * public/ is copied whole; publish only the media the site shows: drop the folders of languages
 * this deployment doesn't publish, then every picture, clip or caption no built page names (a
 * lesson switched off or still a draft: its pictures may show another site's name, finding 13 of
 * the 2026-12-20 review). check-dist fails if one is left (scripts/lib/scan.mjs › unlinkedMedia).
 */
const dropDisabledLocaleMedia: AstroIntegration = {
  name: 'drop-disabled-locale-media',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const out = fileURLToPath(dir);
      for (const folder of ['media', 'third-party']) {
        for (const lang of localeDirs(`${out}/${folder}`)) {
          if (!site.locales.includes(lang) && lang !== 'shared') {
            rmSync(`${out}/${folder}/${lang}`, { recursive: true, force: true });
          }
        }
      }
      for (const file of unlinkedMedia(out)) rmSync(join(out, file));
      for (const folder of ['media', 'third-party']) removeEmptyDirs(join(out, folder));
    },
  },
};

/**
 * Phones get an 800 px copy of each big step picture instead of the 1200 px file (Figure.astro
 * names it in `srcset`; scripts/lib/small-pictures.mjs writes it). public/ stays as it is.
 */
const smallPictures: AstroIntegration = {
  name: 'small-pictures',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const { made, resized } = await makeSmallCopies(fileURLToPath(dir), site.basePath);
      if (made && !resized) logger.warn(`sharp is not installed: ${made} phone copies are full size`);
      else if (made) logger.info(`${made} smaller picture copies for phones`);
    },
  },
};

/**
 * Start each page's fonts together with its stylesheet instead of after it, so the text doesn't
 * jump from a fallback font on slow mobile data (scripts/lib/font-preload.mjs). Only the font
 * files the page's own characters need, so no data is wasted.
 */
const preloadFonts: AstroIntegration = {
  name: 'preload-fonts',
  hooks: {
    'astro:build:done': ({ dir }) => preloadFontsInBuild(fileURLToPath(dir), site.basePath),
  },
};

/** Start each page's scripts, and every file they import, together with its stylesheet (scripts/lib/module-preload.mjs). */
const preloadModules: AstroIntegration = {
  name: 'preload-modules',
  hooks: { 'astro:build:done': ({ dir }) => preloadModulesInBuild(fileURLToPath(dir), site.basePath) },
};

/** The font either is there for the first drawing or waits for the next page: words never change under the reader. */
const fontInTime = {
  name: 'font-in-time',
  transform: (code: string, id: string) =>
    id.includes('@fontsource-variable') ? code.replaceAll('font-display: swap', 'font-display: optional') : undefined,
};

/** Remove the folders left empty under `path` (not `path` itself). */
function removeEmptyDirs(path: string): void {
  if (!existsSync(path)) return;
  for (const d of readdirSync(path, { withFileTypes: true }).filter((e) => e.isDirectory())) {
    const sub = join(path, d.name);
    removeEmptyDirs(sub);
    if (!readdirSync(sub).length) rmSync(sub, { recursive: true });
  }
}

function localeDirs(path: string): string[] {
  try {
    return readdirSync(path, { withFileTypes: true })
      .filter((d) => d.isDirectory() && isLocaleCode(d.name))
      .map((d) => d.name);
  } catch {
    return [];
  }
}

export default defineConfig({
  integrations: [noFakeOperator, dropDisabledLocaleMedia, smallPictures, preloadFonts, preloadModules],
  site: site.url,
  base: site.basePath,
  output: 'static',
  // The browser tests build a second copy with saving progress on (scripts/sync-e2e.mjs).
  outDir: process.env.ASTRO_OUT_DIR || 'dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Lessons have no code blocks; Shiki's inline styles would also clash with the CSP.
  markdown: { syntaxHighlight: false },
  // CSS for the oldest browsers we support (docs/DESIGN.md): left to its default, the build rewrites
  // every `@media (max-width: …)` into range syntax `(width<=…)`, which Safari and iOS before 16.4
  // and Chrome before 104 drop, so an old iPhone got no phone layout. check-dist fails on it.
  vite: { plugins: [fontInTime], build: { cssTarget: ['safari15.4', 'ios15.4', 'chrome98', 'edge98', 'firefox94'] } },
  security: {
    // Privacy by design: the browser may only talk to this site (plus the sync backend, if on).
    // Astro puts this in a <meta> tag on every page and adds hashes for its own scripts; there is
    // no 'unsafe-inline' or 'unsafe-eval' (check-dist fails on them). Headers a <meta> tag cannot
    // carry (frame-ancestors, Permissions-Policy, ...) are in public/_headers and docs/DEPLOY.md.
    csp: {
      scriptDirective: { hashes: [frameGuardHash as `sha256-${string}`] },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self'",
        `connect-src 'self'${sync ? ` ${sync}` : ''}`,
        "object-src 'none'",
        "frame-src 'none'",
        "worker-src 'none'",
        "manifest-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        // Trusted Types: the browser refuses HTML strings in innerHTML & co. (no DOM XSS possible).
        "require-trusted-types-for 'script'",
      ],
    },
  },
});
