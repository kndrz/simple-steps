/**
 * Relative links in the Markdown docs: does the file exist, and does the #anchor match a heading?
 * Used by scripts/check-doc-links.mjs (gate) and its unit test. Outside links (https:, mailto:)
 * are not fetched here: the gate runs offline.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';

/** Folders that hold no docs of ours: dependencies, build output, lesson content, licence texts. */
const SKIP = new Set([
  '.git',
  'node_modules',
  'dist',
  'dist-sync',
  '.astro',
  '.cache',
  '.fork-test',
  'test-results',
  'playwright-report',
  'content',
  'LICENSES',
  'state',
  'server/pb_data',
]);

/** The project's Markdown files (relative paths), without SKIP folders. */
export function markdownFiles(root = '.', dir = '') {
  const out = [];
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const rel = dir ? `${dir}/${entry.name}` : entry.name;
    if (SKIP.has(rel) || SKIP.has(entry.name)) continue;
    if (entry.isDirectory()) out.push(...markdownFiles(root, rel));
    else if (entry.name.endsWith('.md')) out.push(rel);
  }
  return out.sort();
}

/** GitHub's anchor for a heading: lower case, punctuation dropped, spaces → hyphens. */
export function slug(heading) {
  return heading
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

/** Every anchor a Markdown file offers (headings, with -1, -2 … for repeats, and <a id/name>). */
export function anchors(markdown) {
  const seen = new Map();
  const out = new Set();
  for (const line of withoutFences(markdown).split('\n')) {
    const h = /^#{1,6}\s+(.*?)\s*#*\s*$/.exec(line);
    if (h) {
      const base = slug(h[1]);
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      out.add(n ? `${base}-${n}` : base);
    }
    for (const a of line.matchAll(/<a\s[^>]*(?:id|name)="([^"]+)"/g)) out.add(a[1]);
  }
  return out;
}

/** The text with fenced code blocks blanked out (same line numbers). */
export function withoutFences(markdown) {
  return markdown.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, (block) => block.replace(/[^\n]/g, ' '));
}

/** The text with code blocks and inline code blanked out (links there are examples). */
export function withoutCode(markdown) {
  return withoutFences(markdown).replace(/`[^`\n]*`/g, (s) => ' '.repeat(s.length));
}

/** Link targets in a Markdown file: [text](target), [text]: target, <img src>, <a href>. */
export function links(markdown) {
  const text = withoutCode(markdown);
  const out = [];
  const add = (target, index) => out.push({ target, line: text.slice(0, index).split('\n').length });
  for (const m of text.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) add(m[1], m.index);
  for (const m of text.matchAll(/^\s*\[[^\]]+\]:\s*(\S+)/gm)) add(m[1], m.index);
  for (const m of text.matchAll(/<(?:img|a|source)\s[^>]*(?:src|href)="([^"]+)"/g)) add(m[1], m.index);
  return out;
}

/** Problems with the relative links of one file (none: an empty list). */
export function linkProblems(file, root = '.') {
  const problems = [];
  const markdown = readFileSync(join(root, file), 'utf8');
  for (const { target, line } of links(markdown)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue; // https:, mailto:, lesson: …
    const [path, anchor] = target.split('#');
    const resolved = path ? normalize(join(dirname(file), decodeURIComponent(path))) : file;
    const where = `${file}:${line}: ${target}`;
    if (resolved.startsWith('..')) {
      problems.push(`${where} points outside the repository`);
      continue;
    }
    if (!existsSync(join(root, resolved))) {
      problems.push(`${where} → no such file`);
      continue;
    }
    if (anchor && /\.md$/i.test(resolved) && statSync(join(root, resolved)).isFile()) {
      if (!anchors(readFileSync(join(root, resolved), 'utf8')).has(decodeURIComponent(anchor))) {
        problems.push(`${where} → no heading #${anchor} in ${resolved}`);
      }
    }
  }
  return problems;
}
