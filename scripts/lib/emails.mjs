/**
 * Login/notice emails for the optional backend, per language, from content/<lang>/emails/:
 *   <name>.txt   first line "Subject: …", then the plain-text body
 *   <name>.html  simple HTML version
 * Site values ({{site.name}}, {{site.url}}, …) are filled here at build time; the server fills
 * {CODE}, {CODE_SPACED}, {MINUTES}, {MONTHS}, {DAYS} when it sends.
 * Plus the few texts the server writes itself, from locales/<lang>.json (the export's `about`).
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { siteContext } from '../../src/lib/context.ts';
import { renderTemplate } from '../../src/lib/template.ts';

export const EMAILS = ['login-code', 'inactive-warning'];

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const deepMap = (v, fn) =>
  typeof v === 'string'
    ? fn(v)
    : Array.isArray(v)
      ? v.map((x) => deepMap(x, fn))
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepMap(x, fn)]))
        : v;

/** The file for a language, or the default language's when not translated yet. */
function source(root, lang, defaultLocale, file) {
  for (const l of [lang, defaultLocale]) {
    const p = join(root, 'content', l, 'emails', file);
    if (existsSync(p)) return p;
  }
  throw new Error(`content/${defaultLocale}/emails/${file} is missing`);
}

/** A UI string of locales/<lang>.json ("progress.exportAbout"), or the default language's. */
function uiString(root, lang, defaultLocale, key) {
  for (const l of [lang, defaultLocale]) {
    const p = join(root, 'locales', `${l}.json`);
    if (!existsSync(p)) continue;
    const value = key.split('.').reduce((o, k) => o?.[k], JSON.parse(readFileSync(p, 'utf8')));
    if (typeof value === 'string') return value;
  }
  throw new Error(`locales/${defaultLocale}.json has no ${key}`);
}

export function buildEmails(config, root = '.') {
  const locales = {};
  for (const lang of config.locales) {
    const ctx = siteContext(lang, config);
    const htmlCtx = deepMap(ctx, escapeHtml);
    // What "Download my data" says about the account part, in the learner's language.
    const out = { siteName: ctx.site.name, exportAbout: uiString(root, lang, config.defaultLocale, 'progress.exportAbout') };
    for (const name of EMAILS) {
      const txtPath = source(root, lang, config.defaultLocale, `${name}.txt`);
      const htmlPath = source(root, lang, config.defaultLocale, `${name}.html`);
      const txt = renderTemplate(readFileSync(txtPath, 'utf8'), ctx, txtPath);
      const m = txt.match(/^Subject:\s*(.+)\r?\n\r?\n?([\s\S]*)$/);
      if (!m) throw new Error(`${txtPath}: first line must be "Subject: …"`);
      const html = renderTemplate(readFileSync(htmlPath, 'utf8'), htmlCtx, htmlPath);
      out[name] = { subject: m[1].trim(), text: `${m[2].trimEnd()}\n`, html };
    }
    locales[lang] = out;
  }
  return {
    siteId: config.siteId,
    defaultLocale: config.defaultLocale,
    inactiveAccountMonths: config.legal.inactiveAccountMonths,
    locales,
  };
}
