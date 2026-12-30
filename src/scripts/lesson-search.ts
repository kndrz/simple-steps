/**
 * The search box on the lessons list (src/components/LessonSearch.astro): as the learner types, only
 * the cards that match stay (src/lib/search.ts), a level with none left is hidden, and one line says
 * how many were found (read out by screen readers) or, with none, points to the list by topic.
 * Without JavaScript the box stays hidden and the whole list is there, as before.
 */
import { lessonDataText } from '../lib/client/lesson-data';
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
  input.addEventListener('focus', ask);
  input.addEventListener('input', () => {
    ask();
    run();
  });
  // Back to this page with words still in the box (the browser keeps them): show what they find.
  if (input.value) {
    ask();
    run();
  }
}
