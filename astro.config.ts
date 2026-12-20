import { readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import { loadConfig } from './src/lib/config';
import { publicBuildProblem } from './src/lib/context';
import { isLocaleCode } from './src/lib/locale-code';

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

/** public/ is copied whole; drop per-language media of languages this deployment doesn't publish. */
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
    },
  },
};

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
  integrations: [noFakeOperator, dropDisabledLocaleMedia],
  site: site.url,
  base: site.basePath,
  output: 'static',
  // The browser tests build a second copy with saving progress on (scripts/sync-e2e.mjs).
  outDir: process.env.ASTRO_OUT_DIR || 'dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Lessons have no code blocks; Shiki's inline styles would also clash with the CSP.
  markdown: { syntaxHighlight: false },
  security: {
    // Privacy by design: the browser may only talk to this site (plus the sync backend, if on).
    // Astro puts this in a <meta> tag on every page and adds hashes for its own scripts; there is
    // no 'unsafe-inline' or 'unsafe-eval' (check-dist fails on them). Headers a <meta> tag cannot
    // carry (frame-ancestors, Permissions-Policy, ...) are in public/_headers and docs/DEPLOY.md.
    csp: {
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
