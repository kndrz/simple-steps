/**
 * Find a lesson by words (the search box on the lessons list, src/scripts/lesson-search.ts). Plain
 * string matching in the browser over the cards already on the page: nothing is sent anywhere, and
 * nothing is stored. Written for any language, not one: accents are dropped (a phone keyboard
 * without ą, č, š still finds „žadintuvą“), and a long word loses its last two letters, so another
 * ending of it still matches („žadintuvas“ finds „žadintuvą“, "passwords" finds "password"). A short
 * word (under 5 letters) must start a word on the card, so "art" does not find "start"; a longer one
 * may sit inside a word, so „blokuoti“ still finds „užblokuokite“. A word of one or two letters is a
 * whole word on the card, so "AI" does not find „aiškiai“ (live review 2026-12-28, finding 4). Words
 * that mean the same (locales › lessons.searchSame) find each other: "AI" finds „DI“.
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
 * Which cards a search shows, by index, in the list's own order. Each word of the search weighs by
 * how few cards hold it: one on many cards ("how", „kaip“) says little, a rare one a lot. The cards
 * that score at least three quarters of the best one stay, so "how do I block a number" finds the
 * lesson about blocking, not every "how". Words of one or two letters count only when the search
 * has nothing longer ("qr"). An empty search shows every card.
 */
export function matching(cards: readonly string[], query: string, same: readonly string[][] = []): number[] {
  const all = cards.map((_, i) => i);
  const typed = searchWords(query);
  if (typed.length === 0) return all;
  const inGroup = (w: string) => same.find((group) => group.some((g) => sameWord(g, w)));
  // A word of a group counts as any word of it; "dirbtinis intelektas" is then one word, not two.
  const long = typed.filter((w) => w.length >= 3 || inGroup(w));
  const terms = new Map<string, readonly string[]>();
  for (const w of long.length > 0 ? long : typed) {
    const group = inGroup(w);
    terms.set(group ? group.join(' ') : w, group ?? [w]);
  }
  const has = (i: number, term: readonly string[]) => term.some((w) => holds(cards[i]!, w));
  const weight = new Map<readonly string[], number>();
  for (const term of terms.values()) {
    const on = all.filter((i) => has(i, term)).length;
    if (on > 0) weight.set(term, Math.log((cards.length + 1) / on));
  }
  const score = all.map((i) => [...weight].reduce((sum, [term, v]) => sum + (has(i, term) ? v : 0), 0));
  const best = Math.max(0, ...score);
  return best === 0 ? [] : all.filter((i) => score[i]! >= best * 0.75);
}
