/**
 * How a "Try it" screen judges what the learner typed (docs/LESSONS.md, "Try it"). Pure and tiny:
 * the browser script and the checks share it. A typed answer counts when it matches one of the
 * accepted answers after both are normalised: case, spaces, accents and punctuation do not matter,
 * and small typos are forgiven unless the task says `typos: false`.
 *
 * A web address is different: one letter, or one accent, opens another site (chátgpt.com is
 * xn--chtgpt-qta.com, not chatgpt.com). An accepted answer that is a web address counts only when
 * the typed one opens the very same site, as the browser reads both (its host in punycode, then
 * the path); "https://", "www." and a slash at the end still do not matter. A letter or two off is
 * "close", never right, whatever `typos` says.
 */

/**
 * Lower case, no accents (ą → a, é → e), no quotes or end marks, single spaces; a web address
 * keeps its dots and slashes but loses "https://", "www." and a slash at the end.
 */
export function normalise(text: string, lang?: string): string {
  let s = text.normalize('NFKD').replace(/\p{M}/gu, '');
  try {
    s = s.toLocaleLowerCase(lang);
  } catch {
    s = s.toLowerCase(); // an unknown language tag
  }
  return s
    .replace(/^\s*(https?:\/\/)?(www\.)?/, '')
    .replace(/[\s,;:!?"'„“”«»‘’()[\]{}…]+/gu, ' ')
    .replace(/[\s.]+$/u, '')
    .replace(/\/+$/u, '')
    .trim();
}

/** Edits (a letter added, dropped, changed, or two swapped) between two texts. */
export function distance(a: string, b: string): number {
  if (a === b) return 0;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d: number[][] = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const row = d[i] as number[];
      const prev = d[i - 1] as number[];
      row[j] = Math.min((prev[j] as number) + 1, (row[j - 1] as number) + 1, (prev[j - 1] as number) + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j] as number, ((d[i - 2] as number[])[j - 2] as number) + 1);
      }
    }
  }
  return (d[rows - 1] as number[])[cols - 1] as number;
}

/** Typos forgiven for an answer of this length: none for short words, one up to 10 letters, then two. */
export const typosAllowed = (answer: string) => (answer.length <= 4 ? 0 : answer.length <= 10 ? 1 : 2);

export type Verdict = 'right' | 'close' | 'wrong';

/**
 * right: one of `accept` after normalising (with small typos, unless `typos` is false); for an
 * accepted web address, the very same site (siteOf). close: not right, but a letter or two away
 * (worth saying "almost"). wrong: anything else.
 */
export function judge(typed: string, accept: readonly string[], options: { typos?: boolean; lang?: string } = {}): Verdict {
  const text = normalise(typed, options.lang);
  if (!text) return 'wrong';
  let best = Number.POSITIVE_INFINITY;
  let allowed = 0;
  for (const answer of accept) {
    const site = siteOf(answer);
    if (site !== null) {
      if (siteOf(typed) === site) return 'right';
      // Another site: how far off it is, accents kept (á is not a), so a look-alike is "close".
      const d = Math.max(1, distance(asTyped(typed, options.lang), asTyped(answer, options.lang)));
      if (d < best) {
        best = d;
        allowed = 0;
      }
      continue;
    }
    const a = normalise(answer, options.lang);
    const d = distance(text, a);
    if (d < best) {
      best = d;
      allowed = options.typos === false ? 0 : typosAllowed(a);
    }
  }
  if (best <= allowed) return 'right';
  return best <= allowed + 2 ? 'close' : 'wrong';
}

/** A web address as people type it: a host with a dot and a last part of letters (gmail.com, žinios.lt), maybe a path. */
const ADDRESS = /^(?:https?:\/\/)?(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}{2,}(?:[/?#]\S*)?$/iu;

/**
 * The site a web address opens, as the browser reads it: the host in punycode (chátgpt.com →
 * xn--chtgpt-qta.com) without "www.", then the path without a slash at the end, in small letters.
 * null when the text is no web address (words, or an address with spaces in it).
 */
export function siteOf(text: string): string | null {
  const s = text.trim().replace(/\.+$/u, '');
  if (!ADDRESS.test(s)) return null;
  try {
    // \/{2}, not two escaped slashes: check-dist would read the built "//i.test" as an outside address.
    const url = new URL(/^https?:\/{2}/i.test(s) ? s : `https://${s}`);
    const rest = `${url.pathname.replace(/\/+$/u, '')}${url.search}${url.hash}`.toLowerCase();
    return `${url.hostname.replace(/^www\./, '')}${rest}`;
  } catch {
    return null;
  }
}

/** Small letters, without "https://", "www." and end marks, but with every accent: for how far off an address is. */
function asTyped(text: string, lang?: string): string {
  let s = text.normalize('NFC');
  try {
    s = s.toLocaleLowerCase(lang);
  } catch {
    s = s.toLowerCase();
  }
  return s
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?/, '')
    .replace(/[\s.]+$/u, '')
    .replace(/\/+$/u, '');
}
