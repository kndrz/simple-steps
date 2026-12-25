/**
 * How a "Try it" screen judges what the learner typed (docs/LESSONS.md, "Try it"). Pure and tiny:
 * the browser script and the checks share it. A typed answer counts when it matches one of the
 * accepted answers after both are normalised: case, spaces, accents and punctuation do not matter,
 * and small typos are forgiven unless the task says `typos: false`.
 *
 * A web address is different: one letter, or one accent, opens another site (chátgpt.com is
 * xn--chtgpt-qta.com, not chatgpt.com). An accepted answer that is a web address counts only when
 * the typed one names the very same host, as the browser reads both (punycode, small letters),
 * and the same path: "https://" and a slash at the end do not matter, nothing else is forgiven
 * ("www.", a dot at the end, a letter or an accent off). A near miss is "close", never right,
 * whatever `typos` says.
 */

/**
 * Lower case, no accents (ą → a, é → e), no quotes or end marks, single spaces; a web address
 * keeps its dots and slashes but loses "https://", "www." and a slash at the end.
 */
export function normalise(text: string, lang?: string): string {
  // The word joiner that keeps "Wi-Fi" on one line (src/lib/hyphens.ts) is never part of an answer.
  let s = text.replaceAll('\u2060', '').normalize('NFKD').replace(/\p{M}/gu, '');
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
    const site = isAddress(answer) ? siteOf(answer) : null;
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

/**
 * An accepted answer that is a web address: a host of labels split by dots (letters of any
 * language, digits, hyphens), its last label letters (gmail.com, žinios.lt) or punycode
 * (example.xn--p1ai), maybe "https://" before and a path after. Anything else is words.
 */
const ADDRESS = /^(?:https?:\/{2})?(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+(?:\p{L}{2,}|xn--[a-z0-9-]+)(?:[/?#]\S*)?$/iu;

/** True when an accepted answer is a web address (ADDRESS): the typed one must then open the very same site. */
export function isAddress(answer: string): boolean {
  return ADDRESS.test(answer.replaceAll('\u2060', '').trim());
}

/**
 * The site a typed web address opens, as the browser reads it: the host (and a port that is not
 * the usual one) in small letters and punycode (chátgpt.com → xn--chtgpt-qta.com), exactly as
 * typed otherwise ("www." and a dot at the end stay: www.chatgpt.com is another host name), then
 * the path without a slash at the end. null when the text cannot be an address: spaces in it, no
 * dot, a name and password before the host, or what the browser cannot read.
 */
export function siteOf(text: string): string | null {
  const s = text.replaceAll('\u2060', '').trim();
  if (!s || /\s/u.test(s) || !s.includes('.')) return null;
  try {
    // \/{2}, not two escaped slashes: check-dist would read the built "//i.test" as an outside address.
    const url = new URL(/^https?:\/{2}/i.test(s) ? s : `https://${s}`);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || !url.hostname.includes('.')) return null;
    return `${url.host}${url.pathname.replace(/\/+$/u, '')}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

/** Small letters, without "https://", "www." and end marks, but with every accent: for how far off an address is. */
function asTyped(text: string, lang?: string): string {
  let s = text.replaceAll('\u2060', '').normalize('NFC');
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
