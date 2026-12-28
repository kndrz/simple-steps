/**
 * The search box on the lessons list (src/components/LessonSearch.astro): as the learner types, only
 * the cards that match stay (src/lib/search.ts), a level with none left is hidden, and one line says
 * how many were found (read out by screen readers) or, with none, points to the list by topic.
 * Without JavaScript the box stays hidden and the whole list is there, as before.
 */
import { formatMessage } from '../lib/strings';
import { haystack, matching, sameWords } from '../lib/search';

const box = document.querySelector<HTMLElement>('[data-lesson-search]');
const list = document.querySelector<HTMLElement>('[data-lesson-list]');

if (box && list) {
  const input = box.querySelector<HTMLInputElement>('input[type="search"]')!;
  const status = box.querySelector<HTMLElement>('[data-search-status]')!;
  const none = box.querySelector<HTMLElement>('[data-search-none]')!;
  const jump = document.querySelector<HTMLElement>('.group-jump');
  const cards = [...list.querySelectorAll<HTMLElement>('[data-lesson-id]')];
  const texts = cards.map((c) => haystack(c.dataset.search ?? c.textContent ?? ''));
  const sections = [...list.querySelectorAll<HTMLElement>('.lesson-group')];
  const lang = document.documentElement.lang;
  const same = sameWords(box.dataset.same ?? '');

  const run = () => {
    const query = input.value.trim();
    const shown = new Set(matching(texts, query, same));
    cards.forEach((c, i) => {
      c.hidden = !shown.has(i);
    });
    for (const s of sections) s.hidden = !s.querySelector('[data-lesson-id]:not([hidden])');
    if (jump) jump.hidden = query !== '';
    // One live line says what happened, the count or "nothing found", so a screen reader hears both.
    status.textContent = !query
      ? ''
      : shown.size
        ? formatMessage(lang, box.dataset.found ?? '', { n: shown.size })
        : (box.dataset.none ?? '');
    none.hidden = !query || shown.size > 0;
  };

  box.hidden = false;
  input.addEventListener('input', run);
  // Back to this page with words still in the box (the browser keeps them): show what they find.
  if (input.value) run();
}
