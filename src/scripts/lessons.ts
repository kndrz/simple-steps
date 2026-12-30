/**
 * A list of lessons (by level, by topic, one level), in the browser: finished lessons (every task
 * done, src/lib/progress/state.ts) get the green tick, and "Updated" when we changed them since;
 * started ones a "Continue from step n" key
 * (after the end with a task skipped: that task), and one lesson, the next one, gets the marker
 * key. The next one follows the site's one rule (src/lib/progress/state.ts › nextLessonId, over the
 * walking order of the whole site, the list's data-walk-src: every lesson with steps, with its steps,
 * tasks and questions), so every list, home and the end of a lesson name the same lesson, whatever
 * order a list shows them in, and a list that does not hold it (one level) marks none. The walking
 * order is fetched (src/lib/lesson-data.ts) only once the device holds progress: a first visit needs none. A lesson
 * whose steps are all done with only its questions left leads to its questions ("Answer the questions").
 * A first-time visitor gets no marker at all: they came for something, and pick it themselves.
 * Lessons that only have their short version yet (drafts) have no steps to follow, so no state.
 * A lesson with steps per device (data-variants) is counted over the learner's device; when the
 * steps seen do not tell the device, "Continue" opens the lesson's first page, which asks for it.
 * Logged in with the optional backend: drawn again once progress from other devices arrives.
 */
import { anyLessonProgress, lessonDataText } from '../lib/client/lesson-data';
import { $ } from '../lib/client/ui';
import { myDevices, onProgressChange, progressStore, syncInBackground, type ProgressData } from '../lib/progress';
import { parseVariants } from '../lib/progress/devices';
import { notForMine, ownHref, saidDevice } from '../lib/progress/my-device';
import { continueHref, type LessonFacts, factsById, lessonView, nextLessonId, underWay } from '../lib/progress/state';

const list = document.querySelector<HTMLElement>('[data-lesson-list]');

/** The site's lessons with steps, in the walking order, with their steps and tasks (data-walk-src on the list). */
function walkingOrder(text: string | undefined): (LessonFacts & { id: string })[] {
  return [...factsById(text)].map(([id, facts]) => ({ id, ...facts }));
}

/** The walking order, once fetched; undefined before. */
let walkText: string | undefined;

function render(data: ProgressData) {
  if (!list) return;
  const progress = data.lessons;
  // Nothing on this device yet: no lesson begun, no marker, so no walking order to fetch; the cards
  // still lead to the device the learner said they have.
  const fresh = !anyLessonProgress(progress);
  if (walkText === undefined && !fresh) {
    void lessonDataText(list.dataset.walkSrc).then((text) => {
      if (walkText !== undefined || text === undefined) return;
      walkText = text;
      render(progressStore().get());
      if (location.hash.startsWith('#lesson-')) requestAnimationFrame(() => requestAnimationFrame(revealKey));
    });
    return;
  }
  const at = (id: string) => (Object.hasOwn(progress, id) ? progress[id] : undefined);
  const walk = walkingOrder(fresh ? undefined : walkText);
  const facts = new Map(walk.map((l) => [l.id, l]));
  const cards = [...list.querySelectorAll<HTMLElement>('[data-lesson-id]:not([data-draft])')];
  // Finished means every task done (src/lib/progress/state.ts): a lesson with a task skipped is not.
  const finished = (id: string) => {
    const f = facts.get(id);
    return !!f && lessonView(at(id), f).status.state === 'finished';
  };
  // Not for the learner's devices (a phone-only lesson on a laptop): passed over (my-device.ts).
  const mine = myDevices().get(progressStore().activeProfile().id);
  const next = nextLessonId(walk, progress, finished, undefined, (id) => notForMine(facts.get(id)?.platforms, mine));
  // "Practise" in the row on top, once a lesson is finished: before that there is nothing to practise
  // (src/components/LessonViews.astro; as My progress).
  const practise = document.querySelector<HTMLElement>('[data-practice-item]');
  if (practise) practise.hidden = !walk.some((l) => finished(l.id));
  // At the top: a link down to that lesson's card, when this list holds it (src/components/ListNext.astro).
  const jump = document.querySelector<HTMLElement>('[data-list-next]');
  const target = next === undefined ? null : list.querySelector<HTMLElement>(`[data-lesson-id="${next}"]`);
  if (jump) {
    jump.hidden = !target;
    if (target) {
      $<HTMLAnchorElement>('a', jump).href = `#${target.id}`;
      $<HTMLElement>('[data-list-next-words]', jump).textContent = (jump.dataset.text ?? '').replace(
        '{title}',
        $<HTMLElement>('[data-lesson-link]', target).textContent?.trim() ?? '',
      );
    }
  }
  for (const card of cards) {
    const id = card.dataset.lessonId ?? '';
    const p = at(id);
    const go = $<HTMLAnchorElement>('[data-go]', card);
    const link = $<HTMLAnchorElement>('[data-lesson-link]', card);
    card.dataset.base ??= link.pathname;
    const base = card.dataset.base;
    const first = ownHref(base, parseVariants(card.dataset.variants), mine);
    link.href = first;
    // Back to the built state first, so drawing twice (after a sync) gives the same result.
    go.dataset.href ??= go.getAttribute('href') ?? '';
    go.dataset.text ??= go.textContent ?? '';
    go.href = first === base ? go.dataset.href : first;
    go.textContent = go.dataset.text;
    go.classList.remove('button-secondary');
    card.classList.remove('is-done', 'is-next');
    show($<HTMLElement>('[data-done]', card), false);
    show($<HTMLElement>('[data-next]', card), false);

    // The device they said they have counts as known: "Continue" opens the step itself (my-device.ts › saidDevice).
    const lv = lessonView(
      p,
      facts.get(id) ?? { steps: parseVariants(card.dataset.variants) ?? Number(card.dataset.steps), ticks: [] },
      undefined,
      saidDevice(mine),
    );
    const { status, view } = lv;
    if (status.state === 'finished') {
      card.classList.add('is-done');
      show($<HTMLElement>('[data-done]', card), true);
      show($<HTMLElement>('[data-updated]', card), !!status.updated);
      show(go, false);
      continue;
    }
    // Under way: "Continue" leads where they stopped, to the questions once only they are left, or
    // after the end to the first task they skipped.
    const started = underWay(status.state);
    const isNext = id === next;
    if (started) {
      go.href = continueHref(base, lv);
      go.textContent =
        status.state === 'questions' ? (list.dataset.toCheck ?? '') : (list.dataset.continue ?? '').replace('{n}', String(view.position));
    }
    if (isNext) {
      card.classList.add('is-next');
      show($<HTMLElement>('[data-next]', card), true);
    } else {
      go.classList.add('button-secondary');
    }
    show(go, started || isNext);
  }
}

/**
 * Opened at a card (`#lesson-<id>`, from a lesson's "Lessons" key or the "Your next lesson" link at the
 * top): the browser shows the card's top; on a short phone a long card's "Continue" can still be
 * under the screen's edge. Then the key's bottom comes into view instead (the card's title may go
 * above the edge: a card taller than the screen cannot show both, and the key is the way on). On
 * opening, after the browser's own jump to the card, which would undo an earlier scroll.
 */
function revealKey() {
  const card = cardInAddress();
  if (!card) return;
  openFoldAt(card);
  // Out of sight, cards are laid out at an estimated height (content-visibility, pages.css); once
  // drawn, the ones above this card take their real height and would move it off the screen. Opened
  // at a card, the list lays out every card at its real height, then goes back to the card's top.
  list?.classList.add('is-whole');
  card.scrollIntoView({ block: 'start' });
  const go = card.querySelector<HTMLElement>('[data-go]:not([hidden])');
  const below = go ? go.getBoundingClientRect().bottom - window.innerHeight : 0;
  // A little room under it, for its shadow edge.
  if (below > 0) window.scrollBy(0, Math.ceil(below) + 12);
}

/** The card the address points at (`#lesson-<id>`), if this list holds it. */
function cardInAddress(): HTMLElement | null {
  const el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  return el?.matches('.lesson-card') ? el : null;
}

/**
 * A card past a group's first few sits in its fold ("Show all (n)", src/components/LessonFold.astro):
 * opened at that card, the fold opens, so the card is there to land on.
 */
function openFoldAt(card: Element) {
  const fold = card.closest('details');
  if (fold && !fold.open) fold.open = true;
}

if (list) {
  // Opened at a card: its fold open and every card at its real height from the start, so the browser's own jump lands.
  if (location.hash.startsWith('#lesson-')) {
    list.classList.add('is-whole');
    const card = cardInAddress();
    if (card) {
      openFoldAt(card);
      card.scrollIntoView({ block: 'start' });
    }
  }
  // The text made bigger or smaller with the list open (the browser's text size): out of sight, a card
  // keeps the height it had at the old size (content-visibility, pages.css), and its words, laid out
  // at the new one, run into the next card. A probe 1rem wide, unseen, says so (as in fit.ts); from
  // then on every card is laid out at its real height.
  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  Object.assign(probe.style, { position: 'absolute', top: '0', left: '0', width: '1rem', height: '0', visibility: 'hidden' });
  document.body.append(probe);
  const rem = probe.getBoundingClientRect().width;
  const sizes = new ResizeObserver(() => {
    if (Math.abs(probe.getBoundingClientRect().width - rem) < 0.5) return;
    list.classList.add('is-whole');
    sizes.disconnect();
  });
  sizes.observe(probe);
  render(progressStore().get());
  const afterJump = () => requestAnimationFrame(() => requestAnimationFrame(revealKey));
  if (document.readyState === 'complete') afterJump();
  else window.addEventListener('load', afterJump, { once: true });
  window.addEventListener('hashchange', revealKey);
  // "Your next lesson" pointing at the hash already in the address fires no hashchange: reveal on its press too.
  document.querySelector('[data-list-next] a')?.addEventListener('click', afterJump);
  onProgressChange(() => render(progressStore().get()));
  syncInBackground(render);
}

/**
 * Shows or hides a part of a card. `hidden` alone is not enough: a card out of sight is not styled
 * (content-visibility), so Chrome would read its hidden parts to a screen reader ("Done", "Start the
 * lesson" on every card); aria-hidden goes with it.
 */
function show(el: HTMLElement, on: boolean) {
  el.hidden = !on;
  if (on) el.removeAttribute('aria-hidden');
  else el.setAttribute('aria-hidden', 'true');
}
