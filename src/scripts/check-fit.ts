/**
 * The test's Back / "Finish the lesson" stand stuck to the bottom of the screen, as a step's keys
 * do (src/components/CheckYourself.astro). With the page at its top, their edge never cuts an
 * answer or a picture's zoom key in two (text twice as big at 768 and 1024px, review 2026-12-24:
 * "Liko atverta. Paspaudžiu…" stood half above, half under them): what it runs through waits whole
 * under them, as a step's blocks do (src/scripts/fit.ts › clearCuts). Keys not stuck (a short
 * screen, very big text): they wait at the end, nothing to make room for.
 */

/** What the keys may not cut: an answer's key, a picture's zoom key (the picture itself may run under them). */
const CONTROLS = 'summary, button, a[href]:not(.zoom-link), .zoom-hint';

export function initCheckFit() {
  const nav = document.querySelector<HTMLElement>('.player-nav');
  if (!nav) return;
  // Top to bottom: a block that moves takes the ones under it along.
  const blocks = [...document.querySelectorAll<HTMLElement>('.check-question > .step-figure, .check-answers > li')];
  const stuck = () => getComputedStyle(nav).position === 'sticky' && Number.parseFloat(getComputedStyle(nav).bottom) === 0;

  /** px: how far the block must move down so that the keys' top edge runs through none of its controls. */
  const cutBy = (block: HTMLElement, edge: number) => {
    const cut = [...block.querySelectorAll<HTMLElement>(CONTROLS)]
      .map((control) => control.getBoundingClientRect())
      .filter((box) => box.height > 0 && box.top + window.scrollY < edge - 0.5 && box.bottom + window.scrollY > edge + 0.5)
      .map((box) => box.top + window.scrollY);
    return cut.length ? Math.ceil(edge - Math.min(...cut)) : 0;
  };

  const makeRoom = () => {
    for (const block of blocks) block.style.removeProperty('margin-top');
    if (!stuck()) return;
    // Where the top of the keys stands, in page coordinates, while the page is at its top.
    const edge = window.innerHeight - nav.getBoundingClientRect().height;
    for (const block of blocks) {
      // A top margin that collapses with the one above it (a picture under the question) moves the
      // block only past the larger of the two: grow the room it has now, the gap to the block above,
      // as fit.ts does. In the answers' grid nothing collapses: the margin moves it all the way.
      const collapses = !/grid|flex/.test(getComputedStyle(block.parentElement ?? block).display);
      for (let tries = 0, by = cutBy(block, edge); by > 0 && tries < 3; tries++, by = cutBy(block, edge)) {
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
  watch(nav, () => nav.getBoundingClientRect().height);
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
