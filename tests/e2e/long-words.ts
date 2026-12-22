/**
 * A made-up language for layout tests (tests/e2e/fold.spec.ts, tests/e2e/practice-page.spec.ts):
 * every word of the site's own texts 40% longer, what a German or Finnish fork brings.
 */
import { readFileSync } from 'node:fs';

/**
 * A made-up language for the layout: every word of the site's own texts (locales/en.json) 40%
 * longer, at least one letter, the {placeholders} kept. Lesson texts stay as they are.
 */
export function stretched(text: string): string {
  return text
    .split(/(\{\w+\})/)
    .map((part) =>
      part.startsWith('{')
        ? part
        : part.replace(/\p{L}+/gu, (word) => word + word.repeat(2).slice(0, Math.max(1, Math.ceil(word.length * 0.4)))),
    )
    .join('');
}

/**
 * The page's HTML with every text of a locale file stretched: a text between tags (spaces around it
 * kept) or a whole attribute value (aria-label, data-* texts, not ids) that is one of the file's texts.
 * Texts with {placeholders} match with any number in their place.
 */
export function stretcher(file: string): (html: string) => string {
  const leaves: string[] = [];
  const walk = (o: unknown) => {
    if (typeof o === 'string') leaves.push(o);
    else if (o && typeof o === 'object') for (const v of Object.values(o)) walk(v);
  };
  walk(JSON.parse(readFileSync(file, 'utf8')));
  const esc = (t: string) =>
    t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const literal = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const texts = [...new Set(leaves)].filter((t) => /\p{L}/u.test(t) && t.length > 1);
  // One lookup for plain texts, a short list of patterns for texts with numbers in them.
  const plain = new Map(texts.filter((t) => !/\{\w+\}/.test(t)).map((t) => [esc(t), esc(stretched(t))]));
  const numbered = texts
    .filter((t) => /\{\w+\}/.test(t))
    .map((t) => ({
      pattern: new RegExp(`^${literal(esc(t)).replace(/\\\{\w+\\\}/g, '(\\d+)')}$`),
      long: esc(stretched(t)).split(/\{\w+\}/),
    }));
  const swap = (text: string): string => {
    const found = plain.get(text);
    if (found !== undefined) return found;
    for (const { pattern, long } of numbered) {
      const m = text.match(pattern);
      if (m) return long.map((piece, i) => piece + (i < long.length - 1 ? (m[i + 1] ?? '') : '')).join('');
    }
    return text;
  };
  return (html) =>
    html
      .replace(/>(\s*)([^<]+?)(\s*)</g, (_, a: string, text: string, b: string) => `>${a}${swap(text)}${b}<`)
      // Not a name the page and its scripts find things by: a practice part or page may be called
      // like a text ("settings" is also the name of the settings screen).
      .replace(/([\w:-]+)="([^"]+)"/g, (all, name: string, value: string) =>
        /^(id|class|for|href|src|dir|data-part|data-try-state|data-switch|data-tick)$/.test(name) ? all : `${name}="${swap(value)}"`,
      );
}
