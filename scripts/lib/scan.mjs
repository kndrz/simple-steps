/**
 * Checks on the built site (dist/), shared by check-dist.mjs, fork-test.mjs and unit tests.
 */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const EXTERNAL = /^(https?:)?\/\//i;
/** Strings in bundled JS/CSS that are names, not requests. */
const SAFE_URL_PREFIXES = ['http://www.w3.org/', 'https://www.w3.org/'];

/** Every file under a folder (relative paths). */
export function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full).map((f) => join(name, f)));
    else out.push(name);
  }
  return out;
}

/** Files of the built site that can name a picture, a clip or captions. */
const NAMING_FILES = ['.html', '.css', '.js', '.mjs', '.json', '.webmanifest', '.xml', '.txt'];

/**
 * Pictures, clips and captions under media/<folder>/ and third-party/<folder>/ of a build that no
 * built file names (finding 13 of the 2026-12-20 review): `public/` is copied whole, so the
 * pictures of a lesson a site does not show (lesson 2 with saving off, a draft's steps) went live,
 * showing another site's name. A `.license` sidecar goes with its picture. Paths relative to `dist`.
 */
export function unlinkedMedia(dist) {
  const named = new Set();
  const roots = ['media', 'third-party'];
  for (const file of walk(dist)) {
    if (!NAMING_FILES.some((e) => file.endsWith(e)) || roots.some((r) => file.startsWith(`${r}/`))) continue;
    for (const [path] of readFileSync(join(dist, file), 'utf8').matchAll(/(?:media|third-party)\/[^"'\s()<>?#,\\]+/g)) {
      named.add(path);
      try {
        named.add(decodeURI(path));
      } catch {
        // not URL-encoded: kept as it is
      }
    }
  }
  const out = [];
  for (const root of roots.filter((r) => existsSync(join(dist, r)))) {
    for (const dir of readdirSync(join(dist, root), { withFileTypes: true }).filter((d) => d.isDirectory())) {
      for (const file of walk(join(dist, root, dir.name))) {
        const path = `${root}/${dir.name}/${file.split('\\').join('/')}`;
        if (!named.has(path.replace(/\.license$/, ''))) out.push(path);
      }
    }
  }
  return out;
}

/**
 * Things in an HTML page that make the browser contact another server by itself
 * (scripts, styles, images, fonts, frames, form posts, redirects). Plain <a href> links
 * are fine: the learner chooses to click them. Canonical/alternate <link>s are fine
 * when they point at our own site (browsers don't fetch them).
 */
export function externalRequestsInHtml(html, ownOrigin = '') {
  const found = [];
  const tagRe = /<([a-zA-Z][\w-]*)\b([^>]*)>/g;
  for (const m of html.matchAll(tagRe)) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const attr = (name) => {
      const a = attrs.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
      return a ? (a[2] ?? a[3] ?? a[4]) : undefined;
    };
    if (tag === 'a') continue;
    for (const name of ['src', 'poster', 'data', 'action', 'formaction', 'background', 'manifest']) {
      const v = attr(name);
      if (v && EXTERNAL.test(v.trim())) found.push(`<${tag} ${name}="${v}">`);
    }
    const srcset = attr('srcset') ?? attr('imagesrcset');
    if (srcset) {
      for (const part of srcset.split(',')) {
        const u = part.trim().split(/\s+/)[0];
        if (EXTERNAL.test(u)) found.push(`<${tag} srcset="${u}">`);
      }
    }
    if (tag === 'link') {
      const v = attr('href');
      const rel = (attr('rel') ?? '').toLowerCase();
      const ownLink = ['canonical', 'alternate'].includes(rel) && ownOrigin && v?.startsWith(ownOrigin);
      if (v && EXTERNAL.test(v.trim()) && !ownLink) found.push(`<link rel="${rel}" href="${v}">`);
    }
    if (tag === 'meta' && (attr('http-equiv') ?? '').toLowerCase() === 'refresh') {
      const target = (attr('content') ?? '').replace(/^[^;]*;\s*url=/i, '');
      if (EXTERNAL.test(target)) found.push(`<meta refresh to ${target}>`);
    }
  }
  for (const m of html.matchAll(/url\(\s*['"]?((?:https?:)?\/\/[^'")\s]+)/gi)) found.push(`url(${m[1]})`);
  for (const m of html.matchAll(/@import\s+['"]((?:https?:)?\/\/[^'"]+)/gi)) found.push(`@import ${m[1]}`);
  return found;
}

/**
 * Outside links that would take the lesson's own tab away (docs/LESSONS.md, "Doing it on the same
 * device"): every <a href> to another site opens in a new tab, `target="_blank"` with
 * `rel="noopener"` (src/lib/markdown.ts for lesson and page text, src/components/OpenKey.astro for
 * the key). Links to this site itself (ownOrigin, or a path) and mailto:/tel: are fine.
 */
export function linksLeavingTheTab(html, ownOrigin = '') {
  const found = [];
  for (const m of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = m[1];
    const attr = (name) => {
      const a = attrs.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
      return a ? (a[2] ?? a[3] ?? a[4]) : undefined;
    };
    const href = attr('href')?.trim();
    if (!href || !EXTERNAL.test(href) || (ownOrigin && (href === ownOrigin || href.startsWith(`${ownOrigin}/`)))) continue;
    const rel = (attr('rel') ?? '').toLowerCase().split(/\s+/);
    if (attr('target') !== '_blank' || !rel.includes('noopener'))
      found.push(`<a href="${href}"${attr('target') ? ` target="${attr('target')}"` : ''}${attr('rel') ? ` rel="${attr('rel')}"` : ''}>`);
  }
  return found;
}

/**
 * Email links without their "Copy" key (docs/DESIGN.md, "Email addresses"): a mailto: link alone
 * does nothing useful for many people, so every one stands in src/lib/email-copy.ts's markup, the
 * address link right before a key that copies the same address. Returns the bare links.
 */
export function mailtoWithoutCopyKey(html) {
  const found = [];
  for (const m of html.matchAll(/<a\b[^>]*\shref\s*=\s*["']?mailto:([^"'\s>]*)[^>]*>/gi)) {
    const address = m[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wrapped = html.slice(0, m.index).endsWith('<span class="email-copy" data-email-copy>');
    // The link's words: the address, a line free to end after its @ or a dot (<wbr>).
    const keyed = new RegExp(`^<a\\b[^>]*>(?:[^<]|<wbr>)*</a>\\s*<button\\b[^>]*\\sdata-copy-email="${address}"`).test(html.slice(m.index));
    if (!wrapped || !keyed) found.push(m[0]);
  }
  return found;
}

/**
 * Email addresses a page shows as plain text, outside the markup of src/lib/email-copy.ts (the
 * address link with its Copy key): typed into a sentence or a list, the learner can only read it
 * and copy it by hand (docs/DESIGN.md, "Email addresses"). Only the words the page shows count:
 * scripts, styles and attributes (alt texts, a key's name for screen readers) are left out, and so
 * is the address inside the copy markup itself. A made-up address on a reserved name (RFC 2606:
 * name@example.org, a@shop.example) shows what an address looks like and is nobody's: it passes.
 * Returns each address found once.
 */
export function plainEmailAddresses(html) {
  const shown = html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // The address of the copy markup: its link, right after the wrapper (mailtoWithoutCopyKey checks the rest).
    .replace(/<span class="email-copy" data-email-copy><a\b[^>]*>(?:[^<]|<wbr>)*<\/a>/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#0*64;|&#x0*40;|&commat;/gi, '@');
  const found = shown.match(/[\p{L}\p{N}._%+-]+@[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)*\.\p{L}{2,}/gu) ?? [];
  const madeUp = /@(?:[^@]+\.)?(?:example\.(?:com|net|org)|example|test|invalid|localhost)$/i;
  return [...new Set(found)].filter((a) => !madeUp.test(a));
}

/** Absolute web addresses inside bundled JS/CSS (they could be fetched). */
export function externalUrlsInAsset(text) {
  return [...text.matchAll(/(?:https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s'"`)]*/gi)]
    .map((m) => m[0])
    .filter((u) => /^https?:/i.test(u) || u.startsWith('//'))
    .filter((u) => !SAFE_URL_PREFIXES.some((p) => u.startsWith(p)));
}

/**
 * Terms (exact, case-sensitive) and patterns that must not appear in a text.
 * @param {string} text
 * @param {{ terms?: string[], patterns?: RegExp[] }} rules
 * @returns {string[]}
 */
export function findLeaks(text, { terms = [], patterns = [] }) {
  const hits = [];
  for (const t of terms) if (t && text.includes(t)) hits.push(t);
  for (const p of patterns) {
    const m = text.match(p);
    if (m) hits.push(`${p} → "${m[0]}"`);
  }
  return hits;
}

/** Run a check over every built file of some extensions; returns "file: problem" lines. */
export function scanDist(dist, exts, check) {
  const problems = [];
  for (const file of walk(dist)) {
    if (!exts.some((e) => file.endsWith(e))) continue;
    const text = readFileSync(join(dist, file), 'utf8');
    for (const p of check(text, file)) problems.push(`${relative('.', join(dist, file))}: ${p}`);
  }
  return problems;
}

/** Script types the browser does not run (data blocks); CSP does not apply to them. */
const DATA_SCRIPT = /^(application\/(ld\+)?json|text\/plain)$/i;

/** The inline scripts of a page that the browser runs: not a file (src), not a data block. */
export function inlineScripts(html) {
  const out = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = m[1].match(/\stype="([^"]*)"/i)?.[1] ?? '';
    if (!/\ssrc=/.test(m[1]) && !DATA_SCRIPT.test(type) && m[2].trim()) out.push(m[2]);
  }
  return out;
}

/**
 * Lookbehinds ("(?<=…)", "(?<!…)") in a script the browser gets. Safari and iOS before 16.4 cannot
 * read one: a regular expression written with it is a syntax error, and the browser drops the whole
 * file (until 2026-12-26 one in src/lib/address-breaks.ts took the scripts of every step from those
 * phones); one built from a string throws when it runs. Code that only the build runs may use them.
 */
export function lookbehindsInScript(text) {
  return [...text.matchAll(/\(\?<[=!][^)\n]{0,40}\)?/g)].map((m) => m[0]);
}

/**
 * Content-Security-Policy problems in a built page: the policy must be there, must not allow
 * inline or eval'd code, and the page must not rely on things the policy blocks silently
 * (inline scripts without their hash in the policy, onclick="", style="", javascript: links).
 */
export function cspProblems(html) {
  const problems = [];
  const meta = html.match(/<meta\s+http-equiv="content-security-policy"\s+content="([^"]*)"/i);
  if (!meta) return ['no Content-Security-Policy <meta> tag'];
  const policy = meta[1];
  for (const bad of ["'unsafe-inline'", "'unsafe-eval'", "'unsafe-hashes'", '*', 'http:', 'https:', 'data: ']) {
    const directives = policy.split(';').map((d) => d.trim().split(/\s+/));
    for (const [name, ...values] of directives) {
      if (name === 'img-src' && bad === 'data: ') continue;
      if (values.includes(bad.trim())) problems.push(`CSP ${name} allows ${bad.trim()}`);
    }
  }
  if (!/(^|;)\s*default-src 'self'/.test(policy)) problems.push("CSP lacks default-src 'self'");
  // Trusted Types: no HTML string can reach innerHTML & co., so DOM injection is impossible.
  if (!/(^|;)\s*require-trusted-types-for 'script'/.test(policy)) problems.push("CSP lacks require-trusted-types-for 'script'");
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const type = attrs.match(/\stype="([^"]*)"/i)?.[1] ?? '';
    if (/\ssrc=/.test(attrs) || DATA_SCRIPT.test(type)) continue;
    const hash = `'sha256-${createHash('sha256').update(m[2]).digest('base64')}'`;
    if (m[2].trim() && !policy.includes(hash)) problems.push(`inline <script${attrs}> without its hash in the CSP`);
  }
  const handler = html.match(/<[a-z][^>]*\s(on[a-z]+)\s*=/i);
  if (handler) problems.push(`inline event handler ${handler[1]}=""`);
  if (/<[a-z][^>]*\sstyle\s*=/i.test(html)) problems.push('style="" attribute (blocked by the CSP; use a class)');
  if (/\shref\s*=\s*["']?\s*javascript:/i.test(html)) problems.push('javascript: link');
  return problems;
}

/**
 * Icons drawn from the page's sprite (src/lib/icons.ts): every `<use href="#…">` needs its
 * `<symbol id="…">` on the same page, and each symbol is there once. A page that forgets to name an
 * icon in `<Base icons>` would otherwise show an empty space where the icon was.
 */
export function iconSpriteProblems(html) {
  const problems = [];
  const symbols = [...html.matchAll(/<symbol\b[^>]*\sid="([^"]+)"/gi)].map((m) => m[1]);
  const seen = new Set();
  for (const id of symbols) {
    if (seen.has(id)) problems.push(`<symbol id="${id}"> twice on the page`);
    seen.add(id);
  }
  const used = new Set([...html.matchAll(/<use\b[^>]*\shref="#([^"]+)"/gi)].map((m) => m[1]));
  for (const id of used) {
    if (!seen.has(id)) problems.push(`<use href="#${id}"> without its <symbol> on the page (name the icon in <Base icons>)`);
  }
  return problems;
}
