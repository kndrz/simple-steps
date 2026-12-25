/**
 * Find a lesson by words (the search box on the lessons list, src/scripts/lesson-search.ts). Plain
 * string matching in the browser over the cards already on the page: nothing is sent anywhere, and
 * nothing is stored. Written for any language, not one: accents are dropped (a phone keyboard
 * without ą, č, š still finds „žadintuvą“), and a long word loses its last two letters, so another
 * ending of it still matches („žadintuvas“ finds „žadintuvą“, "passwords" finds "password"). A short
 * word (under 5 letters) must start a word on the card, so "art" does not find "start"; a longer one
 * may sit inside a word, so „blokuoti“ still finds „užblokuokite“.
 */

/** Whether a card (a haystack) holds a search word, by the rule above. */
export function holds(card: string, word: string): boolean {
  return word.length < 5 ? card.includes(` ${word}`) : card.includes(word);
}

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
export function matching(cards: readonly string[], query: string): number[] {
  const all = cards.map((_, i) => i);
  const typed = searchWords(query);
  if (typed.length === 0) return all;
  const long = typed.filter((w) => w.length >= 3);
  const words = new Set(long.length > 0 ? long : typed);
  const weight = new Map<string, number>();
  for (const w of words) {
    const on = all.filter((i) => holds(cards[i]!, w)).length;
    if (on > 0) weight.set(w, Math.log((cards.length + 1) / on));
  }
  const score = all.map((i) => [...weight].reduce((sum, [w, v]) => sum + (holds(cards[i]!, w) ? v : 0), 0));
  const best = Math.max(0, ...score);
  return best === 0 ? [] : all.filter((i) => score[i]! >= best * 0.75);
}
