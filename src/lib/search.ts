/**
 * Find a lesson by words (the search box on the lessons list, src/scripts/lesson-search.ts). Plain
 * string matching in the browser over the cards already on the page: nothing is sent anywhere, and
 * nothing is stored. Written for any language, not one: accents are dropped (a phone keyboard
 * without ą, č, š still finds „žadintuvą“), and a long word loses its last two letters, so another
 * ending of it still matches („žadintuvas“ finds „žadintuvą“, "passwords" finds "password"). A short
 * word (under 5 letters) must start a word on the card, so "art" does not find "start"; a longer one
 * may sit inside a word, so „blokuoti“ still finds „užblokuokite“. A word of one or two letters is a
 * whole word on the card, so "AI" does not find „aiškiai“ (live review 2026-12-28, finding 4). Words
 * that mean the same (locales › lessons.searchSame) find each other: "AI" finds „DI“. The best
 * matches come first (a word in the title counts twice), and a long word typed with one letter
 * wrong still finds its lesson when nothing else does.
 */

/** Whether a card (a haystack) holds a search word, by the rule above. */
export function holds(card: string, word: string): boolean {
  if (word.length < 3) return card.includes(` ${word} `);
  return word.length < 5 ? card.includes(` ${word}`) : card.includes(word);
}

/**
 * Groups of words that mean the same in a search, from one line of the language's words: groups
 * split by ";", words by spaces ("di ai dirbtinis intelektas; el paštas e-mail"). Each word is ready
 * to search (folded, a long one cut to its stem), as a typed one is.
 */
export function sameWords(line: string): string[][] {
  return line
    .split(';')
    .map((group) => searchWords(group))
    .filter((group) => group.length > 1);
}

/** Whether two search words are one: the same, or (both of 4 letters or more) one the start of the other, another ending. */
const sameWord = (a: string, b: string) => a === b || (a.length >= 4 && b.length >= 4 && (a.startsWith(b) || b.startsWith(a)));

/** Lower case, accents and marks off ("Žadintuvą" → "zadintuva"). */
export function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/** A card's words ready to search: folded, every run of other characters one space, and once more with
 * the marks inside a word dropped instead, so "wifi" finds "Wi-Fi". */
export function haystack(text: string): string {
  const folded = fold(text);
  const apart = folded.replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const joined = folded
    .replace(/[^\p{L}\p{N}\s]+/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  return ` ${apart} ${joined} `;
}

/** The words of a search: folded, a long word cut to its stem (at least 4 letters kept). */
export function searchWords(query: string): string[] {
  return fold(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map((w) => (w.length > 4 ? w.slice(0, Math.max(4, w.length - 2)) : w));
}

/**
 * Whether two words are one but for a single letter: one wrong, one missing, one too many, or two
 * side by side swapped ("passwrod").
 */
export function oneLetterOff(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

/** Whether a word on the card starts with the search word but for one letter (the search word is a stem). */
export function holdsNear(card: string, word: string): boolean {
  return card.split(' ').some((w) => {
    for (let n = word.length - 1; n <= word.length + 1; n++) if (w.length >= n && oneLetterOff(w.slice(0, n), word)) return true;
    return false;
  });
}

/** Typed words of this length or more may match with one letter off, when nothing matches as typed. */
const NEAR_FROM = 6;

/**
 * Each card's score for a search, the score that decides what is shown, and the one that orders it
 * (the words in its title count twice). With `near`, the long words match with one letter off.
 */
function scores(cards: readonly string[], query: string, same: readonly string[][], titles: readonly string[], near: boolean) {
  const all = cards.map((_, i) => i);
  const typedRaw = fold(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
  const typed = searchWords(query);
  const inGroup = (w: string) => same.find((group) => group.some((g) => sameWord(g, w)));
  // A word of a group counts as any word of it; "dirbtinis intelektas" is then one word, not two.
  const long = typed.filter((w) => w.length >= 3 || inGroup(w));
  const terms = new Map<string, { words: readonly string[]; near: boolean }>();
  for (const w of long.length > 0 ? long : typed) {
    const group = inGroup(w);
    const raw = typedRaw[typed.indexOf(w)] ?? w;
    terms.set(group ? group.join(' ') : w, { words: group ?? [w], near: near && !group && raw.length >= NEAR_FROM });
  }
  const has = (text: string | undefined, term: { words: readonly string[]; near: boolean }) =>
    text !== undefined && term.words.some((w) => (term.near ? holdsNear(text, w) : holds(text, w)));
  const weight = new Map<{ words: readonly string[]; near: boolean }, number>();
  for (const term of terms.values()) {
    const on = all.filter((i) => has(cards[i], term)).length;
    if (on > 0) weight.set(term, Math.log((cards.length + 1) / on));
  }
  const score = all.map((i) => [...weight].reduce((sum, [term, v]) => sum + (has(cards[i], term) ? v : 0), 0));
  const rank = all.map((i) => [...weight].reduce((sum, [term, v]) => sum + (has(titles[i], term) ? v : 0), score[i]!));
  return { all, score, rank, typed };
}

/**
 * Which cards a search shows, best first. Each word of the search weighs by how few cards hold it:
 * one on many cards ("how", „kaip“) says little, a rare one a lot. The cards that score at least
 * three quarters of the best one stay, so "how do I block a number" finds the lesson about
 * blocking, not every "how". Words of one or two letters count only when the search has nothing
 * longer ("qr"). Then they are ordered by score, a word in the card's title (`titles`, ready as
 * haystacks) counting twice, ties in the list's own order. Nothing found as typed: a word of six
 * letters or more may then have one letter wrong ("passwrod" finds "password"). An empty search
 * shows every card, in the list's order.
 */
export function ranked(cards: readonly string[], query: string, same: readonly string[][] = [], titles: readonly string[] = []): number[] {
  for (const near of [false, true]) {
    const { all, score, rank, typed } = scores(cards, query, same, titles, near);
    if (typed.length === 0) return all;
    const best = Math.max(0, ...score);
    if (best === 0) continue;
    return all.filter((i) => score[i]! >= best * 0.75).sort((a, b) => rank[b]! - rank[a]! || a - b);
  }
  return [];
}

/** The cards a search shows (as `ranked`), in the list's own order. */
export function matching(cards: readonly string[], query: string, same: readonly string[][] = []): number[] {
  return ranked(cards, query, same).sort((a, b) => a - b);
}
