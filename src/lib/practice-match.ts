/**
 * How a "Try it" screen judges what the learner typed (docs/LESSONS.md, "Try it"). Pure and tiny:
 * the browser script and the checks share it. A typed answer counts when it matches one of the
 * accepted answers after both are normalised: case, spaces, accents and punctuation do not matter,
 * and small typos are forgiven unless the task says `typos: false` (a web address, where one wrong
 * letter opens another site).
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
 * right: one of `accept` after normalising (with small typos, unless `typos` is false).
 * close: not right, but a letter or two away (worth saying "almost"). wrong: anything else.
 */
export function judge(typed: string, accept: readonly string[], options: { typos?: boolean; lang?: string } = {}): Verdict {
  const text = normalise(typed, options.lang);
  if (!text) return 'wrong';
  let best = Number.POSITIVE_INFINITY;
  let allowed = 0;
  for (const answer of accept) {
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
