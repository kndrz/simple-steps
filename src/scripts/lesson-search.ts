/**
 * The search box on the lessons list (src/components/LessonSearch.astro): as the learner types, the
 * cards that match (src/lib/search.ts) stand in one list of their own under the box, best first, and
 * the level sections step aside; one line says how many were found (read out by screen readers) or,
 * with none, points to the list by topic. Enter (the keyboard's Search key) closes the phone's
 * keyboard and brings that line to the top of the screen, the results under it. The words stay in
 * the address (`#q=…`, never sent to the server), so Back from a lesson finds them again, even when
 * the browser did not keep the page. Emptied, every card goes back to its place, folds as built.
 * Without JavaScript the box stays hidden and the whole list is there, as before.
 */
import { lessonDataText } from '../lib/client/lesson-data';
import { formatMessage } from '../lib/strings';
import { haystack, ranked, sameWords } from '../lib/search';

const box = document.querySelector<HTMLElement>('[data-lesson-search]');
const list = document.querySelector<HTMLElement>('[data-lesson-list]');

/** The words kept in the address: `#q=…`. */
const ADDRESS = '#q=';

if (box && list) {
  const input = box.querySelector<HTMLInputElement>('input[type="search"]')!;
  const status = box.querySelector<HTMLElement>('[data-search-status]')!;
  const none = box.querySelector<HTMLElement>('[data-search-none]')!;
  const jump = document.querySelector<HTMLElement>('.group-jump');
  const cards = [...list.querySelectorAll<HTMLElement>('[data-lesson-id]')];
  // Each card's own list, to go back to (the cards of one list come back in their order).
  const homes = cards.map((c) => c.parentElement!);
  // The found cards, best first: a list of their own on top of the list, hidden until a search.
  const results = document.createElement('ol');
  results.className = 'lesson-list search-results';
  results.dataset.searchResults = '';
  results.hidden = true;
  list.prepend(results);
  const titleOf = (c: HTMLElement) => c.querySelector('h3')?.textContent ?? '';
  const titles = cards.map((c) => haystack(titleOf(c)));
  // Until the words arrive (src/lib/lesson-data.ts, asked for when the box is first used): each card's
  // title and summary.
  const own = (c: HTMLElement) => [...c.querySelectorAll('h3, h3 + p')].map((e) => e.textContent ?? '').join(' ');
  let texts = cards.map((c) => haystack(own(c)));
  let asked = false;
  const ask = () => {
    if (asked) return;
    asked = true;
    void lessonDataText(box.dataset.searchSrc).then((text) => {
      let words: Record<string, unknown> = {};
      try {
        words = JSON.parse(text ?? '{}') ?? {};
      } catch {
        /* not readable: titles and summaries stay */
      }
      texts = cards.map((c, i) => {
        const w = words[c.dataset.lessonId ?? ''];
        return typeof w === 'string' ? haystack(w) : texts[i]!;
      });
      if (input.value.trim()) run();
    });
  };
  const sections = [...list.querySelectorAll<HTMLElement>('.lesson-group')];
  const lang = document.documentElement.lang;
  const same = sameWords(box.dataset.same ?? '');

  /** Keeps the words in the address without a new history entry; no words, no `#q=`. */
  const keep = (query: string) => {
    const hash = query ? `${ADDRESS}${encodeURIComponent(query)}` : '';
    if (hash === location.hash || (!hash && !location.hash.startsWith(ADDRESS))) return;
    history.replaceState(history.state, '', `${location.pathname}${location.search}${hash}`);
  };

  /** Whether cards stand in the results, not in their own lists. */
  let moved = false;
  const run = () => {
    const query = input.value.trim();
    const found = query ? ranked(texts, query, same, titles) : [];
    // Every card back in its own list first (in order, as built), then the found ones into the results:
    // the cards not found stay in the page, in their hidden sections (src/scripts/lessons.ts still draws them).
    if (moved) {
      cards.forEach((c, i) => {
        homes[i]!.append(c);
      });
      moved = false;
    }
    if (query) {
      results.append(...found.map((i) => cards[i]!));
      moved = found.length > 0;
    }
    results.hidden = !query;
    for (const s of sections) s.hidden = query !== '';
    if (jump) jump.hidden = query !== '';
    // One live line says what happened, the count or "nothing found", so a screen reader hears both.
    status.textContent = !query
      ? ''
      : found.length
        ? formatMessage(lang, box.dataset.found ?? '', { n: found.length })
        : (box.dataset.none ?? '');
    none.hidden = !query || found.length > 0;
    keep(query);
  };

  /** The words in the address (`#q=…`), if any. */
  const fromAddress = () => {
    if (!location.hash.startsWith(ADDRESS)) return undefined;
    try {
      return decodeURIComponent(location.hash.slice(ADDRESS.length));
    } catch {
      return undefined;
    }
  };

  box.hidden = false;
  input.addEventListener('focus', ask);
  input.addEventListener('input', () => {
    ask();
    run();
  });
  // Enter, the phone keyboard's Search key: the keyboard closes, and the line with the count comes to
  // the top of the screen, the best matches under it.
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    input.blur();
    if (input.value.trim()) requestAnimationFrame(() => status.scrollIntoView({ block: 'start' }));
  });
  // Back to this page with words in the address, or still in the box (the browser kept them): show what they find.
  const kept = fromAddress();
  if (kept !== undefined) input.value = kept;
  if (input.value) {
    ask();
    run();
  }
  // Back or Forward between two searches in this page (or to the list without one).
  window.addEventListener('hashchange', () => {
    const words = fromAddress();
    if (words === undefined && location.hash !== '') return;
    if ((words ?? '') === input.value.trim()) return;
    input.value = words ?? '';
    run();
  });
}
