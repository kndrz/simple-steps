/**
 * The test's Back / "Finish the lesson" stand stuck to the bottom of the screen, as a step's keys
 * do (src/components/CheckYourself.astro). With the page at its top, their edge never cuts an
 * answer, a picture's zoom key or a question's words in two (text twice as big at 768 and 1024px,
 * review 2026-12-24: "Liko atverta. Paspaudžiu…" stood half above, half under them; 1366 × 768,
 * PR 292 review: the bar ran through question 2's words): what it runs through waits whole under
 * them, as a step's blocks do (src/scripts/fit.ts › clearCuts).
 * While something waits under them, "More below" stands over the keys with the page at its top, as
 * on a step (src/scripts/more-below.ts; a phone says the short words), and goes once the page is
 * scrolled. The first screen shows the question and at least its first answer (320 × 568, PR 292
 * review: lessons 12, 26 and 38 pushed their first answer under the keys and left the question over
 * an empty band, a page that looked finished): on a phone, when it does not fit, the gaps close
 * first (`is-snug`), then the question and the answers take the body's size (`is-words-close`,
 * practice.css). Keys not stuck (a short screen, very big text): they wait at the end, nothing to
 * make room for.
 */

/** What the keys may not cut: an answer's key, a picture's zoom key (the picture itself may run under them). */
const CONTROLS = 'summary, button, a[href]:not(.zoom-link), .zoom-hint';
/** A question's own words: its count and the question, moved together (the question's answers follow it). */
const WORDS = ':scope > :is(.check-count, h2)';
/** The words' column beside the picture (more-below.ts): narrower, a phone's layout. */
const TWO_COLUMNS_REM = 45.6;

export function initCheckFit() {
  const nav = document.querySelector<HTMLElement>('.player-nav');
  if (!nav) return;
  // Top to bottom: a block that moves takes the ones under it along.
  const player = nav.closest<HTMLElement>('.player');
  const blocks = [...document.querySelectorAll<HTMLElement>('.check-question, .check-question > .step-figure, .check-answers > li')];
  // The first answer's key, not its item: opened, its verdict makes the item taller, and measured by
  // the item the first answer pressed shrank the whole page under the finger (design council: player 5).
  const firstItem = document.querySelector<HTMLElement>('.check-answers > li');
  const first = firstItem?.querySelector<HTMLElement>(':scope > details > summary') ?? firstItem;
  const stuck = () => getComputedStyle(nav).position === 'sticky' && Number.parseFloat(getComputedStyle(nav).bottom) === 0;

  /**
   * px: how far the block must move down so that the keys' top edge runs through none of its
   * controls. A question's words go together: its count with it when the question is cut.
   */
  const cutBy = (block: HTMLElement, edge: number) => {
    const words = block.matches('.check-question');
    const boxes = [...block.querySelectorAll<HTMLElement>(words ? WORDS : CONTROLS)]
      .map((part) => part.getBoundingClientRect())
      .filter((box) => box.height > 0);
    const cut = boxes.filter((box) => box.top + window.scrollY < edge - 0.5 && box.bottom + window.scrollY > edge + 0.5);
    if (!cut.length) return 0;
    return Math.ceil(edge - Math.min(...(words ? boxes : cut).map((box) => box.top + window.scrollY)));
  };

  /** Whether "More below" stands over the keys with the page at its top (it goes once the page is scrolled). */
  let waits = false;
  const cue = () => nav.toggleAttribute('data-more-below', waits && window.scrollY < 1);
  /** Where the top of the keys' bar stands, in page coordinates, while the page is at its top. */
  const edge = () => window.innerHeight - nav.getBoundingClientRect().height;
  const below = (el: Element | null, at: number) => !!el && el.getBoundingClientRect().bottom + window.scrollY > at + 0.5;

  const makeRoom = () => {
    for (const block of blocks) block.style.removeProperty('margin-top');
    player?.classList.remove('is-snug', 'is-words-close');
    waits = false;
    cue();
    if (!stuck()) return;
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const phone = (player?.clientWidth ?? window.innerWidth) < TWO_COLUMNS_REM * rem;
    nav.toggleAttribute('data-more-first', phone);
    // Something of the questions waits under the keys (on a phone, always): the line over them first,
    // then the room is made under its edge.
    waits = [...blocks, ...document.querySelectorAll('.player-say > *')].some((el) => below(el, edge()));
    cue();
    // The first answer whole on the first screen: the gaps close, then the words take the body's size.
    for (const tighter of ['is-snug', 'is-words-close']) if (phone && first && below(first, edge())) player?.classList.add(tighter);
    const at = edge();
    for (const block of blocks) {
      // The first question's words stay where they are: moved, the first screen would hold the title alone.
      if (block === blocks[0]) continue;
      // A top margin that collapses with the one above it (a picture under the question, a question
      // under the one before) moves the block only past the larger of the two: grow the room it has
      // now, the gap to the block above, as fit.ts does. In the answers' grid nothing collapses: the
      // margin moves it all the way.
      const collapses = !/grid|flex/.test(getComputedStyle(block.parentElement ?? block).display);
      for (let tries = 0, by = cutBy(block, at); by > 0 && tries < 3; tries++, by = cutBy(block, at)) {
        const margin = Number.parseFloat(getComputedStyle(block).marginTop) || 0;
        const above = block.previousElementSibling;
        const gap = collapses && above ? block.getBoundingClientRect().top - above.getBoundingClientRect().bottom : 0;
        block.style.setProperty('margin-top', `${Math.max(margin, gap) + by}px`);
      }
    }
  };

  makeRoom();
  void document.fonts?.ready.then(makeRoom);
  // The keys' own rows change (the text made bigger, the font come late, a narrower window), and
  // with them the edge; the text made bigger or smaller sends no resize: a probe 1rem wide says so.
  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  Object.assign(probe.style, { position: 'absolute', top: '0', left: '0', width: '1rem', height: '0', visibility: 'hidden' });
  document.body.append(probe);
  const watch = (el: HTMLElement, size: () => number) => {
    let was = size();
    new ResizeObserver(() => {
      const now = size();
      if (Math.abs(now - was) < 0.5) return;
      was = now;
      makeRoom();
    }).observe(el);
  };
  watch(probe, () => probe.getBoundingClientRect().width);
  // The keys' own rows, not the line over them (it comes and goes as the page scrolls).
  watch(nav, () => nav.getBoundingClientRect().bottom - (nav.querySelector('.button')?.getBoundingClientRect().top ?? 0));
  window.addEventListener('scroll', cue, { passive: true });
  // An answer opened pushes the ones under it down, with the page at its top a later one may stand
  // cut (review of the player round). `toggle` does not bubble: caught on its way down.
  document.addEventListener(
    'toggle',
    (event) => {
      if (window.scrollY < 1 && event.target instanceof HTMLDetailsElement && event.target.closest('.check-answers')) makeRoom();
    },
    true,
  );
  let width = window.innerWidth;
  window.addEventListener('resize', () => {
    // With the page scrolled (a phone's address bar sliding away) nothing moves under the finger.
    if (window.innerWidth === width && window.scrollY >= 1) return;
    width = window.innerWidth;
    makeRoom();
  });
}
