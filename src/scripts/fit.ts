/**
 * The first screen of a step (docs/DESIGN.md, "Lesson player"; tests/e2e/fold.spec.ts).
 * - Any screen, any language: the top keys and Back / Next keep one row each (src/scripts/squeeze.ts).
 * - Phone: the title, the picture and the first line of the text, all above the Back / Next keys.
 *   On a step with the come-back card (under the title), the card takes the place of part of the
 *   picture: the picture shrinks as far as it may, and gets its room back when the card closes.
 *   The picture gives way: when the first line would be under the keys, the picture gets just that
 *   much smaller (never below 160px; less on a short phone, see minPicture). Only while the keys
 *   are stuck to the bottom of a one-column screen; the CSS cap (player.css) is what a browser
 *   without JavaScript gets.
 * - Phone, a step with the "Open gmail.com" key or the one way back under its title
 *   (src/components/OpenKey.astro, WayBack.astro): the key and the way back come first. When the first line cannot come up even with the picture at
 *   its smallest, the picture and its zoom key stand whole above the keys instead (the text follows
 *   them); on a phone too short for that, the picture reaches down to the keys and its zoom key
 *   waits whole under them, never cut in two.
 * - Phone, a picture with marks: its window (src/lib/crop.ts) takes the shape of the box it gets, so
 *   a lower box shows a wider strip around the same marks instead of a small picture with grey bars.
 *   Never so low that its smallest mark shows under 24px (windowFloor); it may reach down to the
 *   keys instead, the text then follows.
 * - Any screen: the keys never cut a control in two (WCAG 2.5.8: a key half under them is too small
 *   to press). What comes after the step's text (help, the "I did it" tick, "Skip this step") and
 *   each part of "Try it" (the task, the look-alike screen with its drawn keys, our panel): one that
 *   would peek out from under the keys moves down, whole, just below their top edge (the main key,
 *   "I did it, next", ticks too). One wholly under the keys that runs out of the window moves down
 *   out of it, whole. A link inside the text that the keys would cut: the picture above the text
 *   gives way when it may, else the text moves down until that line waits whole under them.
 *   Only what stands under the keys counts: on a laptop they are under the words' column, and Try
 *   it's screen beside them never moves for them. Never the step's own action, the Do block
 *   (DO_BLOCK): it stays where the words leave it, a key of it cut by the keys says there is more.
 *   On a phone the look-alike screen places its own parts instead (src/scripts/try-it.ts, `is-placed`):
 *   what the task asks to press in view, the parts under the keys unseen until the page moves.
 * - When the Open key or the come-back card's keys would still wait under the keys (text twice as
 *   big on a laptop), the step's head gives way as on a short phone (`is-snug`, player.css: "Step 2
 *   of 7" left to the stones, a smaller title; one column only) and the step fits again.
 * - Any screen: the step fits itself again when the window changes (a small change of height once
 *   it settles, with the page at its top) and when the text size changes.
 */
import { type Crop, windowAround } from '../lib/crop';
import { LAYOUT_CHANGED } from './come-back';
import { squeezeRows } from './squeeze';

/**
 * px: the smallest a picture gets, so its marks stay big enough to see; the zoom shows it whole.
 * A short phone (as player.css's short-phone rules) has less: a window around marks keeps 140px,
 * a whole picture or a clip 120px (a long lesson name and a long title on the first SE).
 */
const minPicture = (picture: Element) => {
  if (window.innerHeight >= 700) return 160;
  return picture.matches('.crop') ? 140 : 120;
};
const AIR = 8; // px between the first line and the keys
/** What a learner presses: the keys must never cut one in two. */
const CONTROLS = 'a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])';
/** px: the smallest a mark may show in a window around the marks (tests/e2e/fold.spec.ts). */
const MARK = 24;
/**
 * The step's own action, the Do block (docs/LESSONS.md, "See, Do, Your own, Test"): the way to a
 * skill it needs, the words to copy with their Copy key, the Open key with lines 3 and 4, the box
 * to paste into, the screenshot to pick. Never moved down under Back / Next (live review
 * 2026-12-24, F2): moved whole out of sight it left a screen that looked finished (at 320px no amber
 * key was in sight after Copy, with the text 1.3 times bigger not even Copy), and learners pressed
 * Continue past the task. Cut by the keys it shows there is more; a key that turns amber scrolls
 * into sight (showAboveKeys). tests/e2e/fold.spec.ts holds it to that (the same selector:
 * tests/e2e/helpers.ts › DO_BLOCK).
 */
const DO_BLOCK = '.player-say > :is(.detour, [data-prompt], [data-open-site], [data-proof], .practice-field)';

/** Four numbers from a data attribute ("x y width height"), or null. */
function numbers(text: string | undefined): number[] | null {
  const list = (text ?? '').split(' ').map(Number);
  return list.length >= 2 && list.every(Number.isFinite) ? list : null;
}

/** Give a window around the marks (svg.crop) the shape of its box, `height` pixels high. */
function shapeWindow(crop: SVGSVGElement, height: number | null) {
  crop.dataset.view ??= crop.getAttribute('viewBox') ?? '';
  crop.style.removeProperty('--crop-h');
  crop.setAttribute('viewBox', crop.dataset.view);
  const size = numbers(crop.dataset.size);
  const keep = numbers(crop.dataset.keep);
  const width = crop.getBoundingClientRect().width;
  if (height === null || !size || !keep || width <= 0 || height <= 0) return;
  const [W = 0, H = 0] = size;
  const [x = 0, y = 0, w = 0, h = 0] = keep;
  const box: Crop = windowAround({ width: W, height: H }, { x, y, width: w, height: h }, width / height);
  crop.style.setProperty('--crop-h', `${height}px`);
  crop.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`);
}

/**
 * px: the lowest box a window around the marks (svg.crop), `width` pixels wide, may get. A lower box
 * widens the window (it takes the box's shape) and its marks shrink: the smallest one
 * (`data-mark`, pixels of the file) stays MARK px or more. 0 when the window does not say.
 */
function windowFloor(crop: SVGSVGElement, width: number): number {
  const size = numbers(crop.dataset.size);
  const keep = numbers(crop.dataset.keep);
  const mark = Number(crop.dataset.mark);
  if (!size || !keep || !(mark > 0) || width <= 0) return 0;
  const [W = 0, H = 0] = size;
  const [x = 0, y = 0, w = 0, h = 0] = keep;
  for (let height = 1; height <= 3 * width; height++) {
    const view = windowAround({ width: W, height: H }, { x, y, width: w, height: h }, width / height);
    if ((width / view.width) * mark >= MARK) return height;
  }
  return 0;
}

/**
 * The lines of words of the way back under the title (read, not pressed): the keys' edge falls
 * between two of them, never through one (look round 4: with the text twice as big on a laptop a
 * line stood half under Back / Next). Other blocks: none (their controls count).
 */
function linesOf(block: Element): DOMRect[] {
  if (!block.matches('.way-back')) return [];
  const lines: DOMRect[] = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    lines.push(...range.getClientRects());
  }
  return lines;
}

/**
 * Brings a block whole into sight above Back / Next (live review 2026-12-24, F1): after Copy, the
 * Open key that turns amber, line 3 (what to do there) and line 4 (the way back), which stood under
 * the keys at 360 × 640, so learners left for ChatGPT without reading them. Scrolls as little as
 * that takes and never past the block's top: a block taller than the room starts at the top of the
 * screen. Smooth, unless the learner asked for less motion.
 */
export function showAboveKeys(block: Element) {
  const nav = document.querySelector<HTMLElement>('.player-nav');
  const keys =
    nav && getComputedStyle(nav).position === 'sticky' ? Math.min(nav.getBoundingClientRect().top, window.innerHeight) : window.innerHeight;
  const box = block.getBoundingClientRect();
  const by = Math.min(box.bottom + AIR - keys, box.top - AIR);
  if (by < 1) return;
  const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.scrollBy({ top: by, behavior: calm ? 'auto' : 'smooth' });
}

function firstLineBottom(text: Element): number | null {
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const line = range.getClientRects()[0];
    if (line) return line.bottom;
  }
  return null;
}

export function initFit() {
  const nav = document.querySelector<HTMLElement>('.player-nav');
  const text = document.querySelector<HTMLElement>('.step-text');
  const media = document.querySelector<HTMLElement>('[data-fit-media]');
  // The Open key or the one way back under the title: read first, before the text (see above).
  const openKey = document.querySelector(':is(.player-head, .player-say) :is([data-open], [data-way-back])');
  // What the keys must never cut in two, top to bottom (see above); a block moves whole. The
  // come-back card's keys too: on the first iPhone SE its text leaves them at the keys' edge. The
  // Open key and the way back under it each on its own (text twice as big on a laptop, look round
  // 3): the way back may wait under the keys while the Open key stays in sight. The picture under
  // the step's words (2026-12-23: the words come first) by its zoom key: at 768 × 1000 the keys ran
  // through "Make the picture bigger". Not the Do block (DO_BLOCK): it stays where the step's words
  // leave it, cut by the keys or not.
  const blocks = [
    ...document.querySelectorAll<HTMLElement>(
      '.player-head :is(.come-back-keys, .open-site > [data-open], .way-back), :is(.player-say, .player-body) > :not(.step-text), [data-fit-media], .player-try [data-try]:not([hidden]) > :not(template, script)',
    ),
  ].filter((block) => !block.matches(DO_BLOCK));

  // Keys not stuck (a short screen, very big text): they wait at the end, nothing to make room for.
  const stuck = () => !!nav && getComputedStyle(nav).position === 'sticky' && Number.parseFloat(getComputedStyle(nav).bottom) === 0;
  // Where the top of the keys stands, in page coordinates, while the page is at its top.
  const keysTop = () => window.innerHeight - (nav?.getBoundingClientRect().height ?? 0);

  /**
   * The picture above the text in one column, its height and the smallest it may get; null when
   * there is none, or it stands beside the text (wide screens: nothing to fit).
   */
  const pictureAbove = () => {
    if (!media || !text) return null;
    const crop = media.querySelector<SVGSVGElement>('svg.crop');
    // The picture shown: the file, its window around the marks (a phone, src/lib/crop.ts), or a video.
    const picture = [...media.querySelectorAll('img, video, .crop')].find((el) => el.getClientRects().length);
    const oneColumn = media.getBoundingClientRect().bottom <= text.getBoundingClientRect().top + 1;
    if (!picture || !oneColumn) return null;
    const height = picture.getBoundingClientRect().height;
    // A window around the marks takes any height (its shape follows the box), never one that makes its marks too small.
    const floor = picture === crop ? windowFloor(crop, picture.getBoundingClientRect().width) : 0;
    return { picture, crop: picture === crop ? crop : null, height, smallest: Math.max(Math.min(minPicture(picture), height), floor) };
  };

  const fitPicture = () => {
    if (!media || !text) return;
    media.style.removeProperty('--fit');
    // The window shown: a step with a version for the learner's browser has one per version (Player.astro, data-step-way).
    const crop = [...media.querySelectorAll<SVGSVGElement>('svg.crop')].find((el) => !el.closest('[hidden]')) ?? null;
    if (crop) shapeWindow(crop, null);
    const above = pictureAbove();
    if (!above) return;
    const { picture, height, smallest } = above;
    const line = firstLineBottom(text);
    const over = line === null ? 0 : line + window.scrollY - keysTop() + AIR;
    let fitted = over > 0 ? Math.max(smallest, Math.floor(height - over)) : Math.floor(height);
    const top = picture.getBoundingClientRect().top + window.scrollY;
    const below = media.getBoundingClientRect().bottom - picture.getBoundingClientRect().bottom; // the zoom key
    const toKeys = Math.ceil(keysTop() - top);
    if (openKey && over > height - smallest) {
      const whole = Math.floor(keysTop() - AIR - below - top);
      fitted = whole >= smallest ? Math.min(height, whole) : toKeys <= height || picture === crop ? Math.max(smallest, toKeys) : whole;
    } else if (below > 0 && top + fitted < keysTop() && top + fitted + below > keysTop() + 0.5 && (toKeys <= height || picture === crop)) {
      // The zoom key under the smallest picture would be cut in two (text twice as big, look
      // round 3): the picture reaches down to the keys instead, its zoom key waits whole under them.
      fitted = Math.max(smallest, toKeys);
    }
    if (over > 0 || fitted !== Math.floor(height)) media.style.setProperty('--fit', `${fitted}px`);
    if (picture === crop) shapeWindow(crop, fitted);
  };

  /**
   * px: how far the block must move down so that the keys' top edge (page top) runs through none of
   * its controls, nor the window's bottom edge through a block wholly under the keys; 0 when none
   * does already. The least move: the edge then falls between two controls (a column of links
   * touching each other moves just enough for the cut one).
   */
  const cutBy = (block: HTMLElement) => {
    const edge = keysTop();
    // The tick's row, or a block that is itself a key (the Open key), is measured whole. The picture
    // by its zoom key (and a video's keys): the picture itself may run under the keys, its top in sight.
    const controls = block.matches(`[data-did-it], ${CONTROLS}`)
      ? [block]
      : block.matches('[data-fit-media]')
        ? [...block.querySelectorAll<HTMLElement>(`.zoom-hint, ${CONTROLS}`)].filter((control) => !control.matches('.zoom-link'))
        : [...block.querySelectorAll<HTMLElement>(CONTROLS)];
    // Only what stands under the keys: on a laptop they stand under the words' column, and the
    // practice screen beside them is never under them (look round 4: Try it's phone moved down
    // for nothing, an empty band under its task).
    const keys = nav?.getBoundingClientRect();
    const under = (box: DOMRect) => !keys || (box.right > keys.left + 0.5 && box.left < keys.right - 0.5);
    const spans = [...controls.map((control) => control.getBoundingClientRect()), ...linesOf(block)]
      .filter((box) => box.height > 0 && under(box))
      .map((box) => [box.top + window.scrollY, box.bottom + window.scrollY] as const);
    // Half a pixel either way: a control that only touches the edge is not cut.
    const cutAt = (line: number) => spans.some(([top, bottom]) => top < line - 0.5 && bottom > line + 0.5);
    if (!cutAt(edge)) {
      // A block wholly under the keys that runs out of the window is half hidden too (axe
      // target-size): it waits whole under the window's bottom edge instead.
      const top = block.getBoundingClientRect().top + window.scrollY;
      const out = spans.some(([, bottom]) => bottom > window.innerHeight + 0.5);
      return top >= edge - 0.5 && out ? Math.max(0, window.innerHeight - top) : 0;
    }
    // Where the edge may fall instead: on the top of a control above it (the block moves edge - top).
    const tops = spans
      .map(([top]) => top)
      .filter((top) => top < edge)
      .sort((x, y) => y - x);
    const free = tops.find((top) => !cutAt(top));
    return free === undefined ? 0 : edge - free;
  };

  const unclear = () => {
    for (const block of blocks) block.style.removeProperty('margin-top');
  };
  const clearCuts = () => {
    unclear();
    // One by one, top to bottom: a block that moves takes the ones under it along.
    for (const block of blocks) {
      if (block.matches('.is-placed')) continue;
      // A top margin that collapses with the one above it moves the block only past the larger of
      // the two: grow the room the block has now (the gap to the block above), not the margin.
      for (let tries = 0, by = cutBy(block); by > 0 && tries < 3; tries++, by = cutBy(block)) {
        const margin = Number.parseFloat(getComputedStyle(block).marginTop) || 0;
        let above = block.previousElementSibling;
        while (above && !above.getClientRects().length) above = above.previousElementSibling;
        const gap = above ? block.getBoundingClientRect().top - above.getBoundingClientRect().bottom : margin;
        block.style.setProperty('margin-top', `${Math.max(margin, gap) + by}px`);
      }
    }
  };

  /**
   * A link inside the step's text that the keys' top edge runs through, as page coordinates of
   * its line (the first such line), or null. The text itself never moves a line alone.
   */
  const cutLink = () => {
    const edge = keysTop();
    for (const link of text?.querySelectorAll('a[href]') ?? [])
      for (const line of link.getClientRects()) {
        const top = line.top + window.scrollY;
        const bottom = line.bottom + window.scrollY;
        if (line.height > 0 && top < edge - 0.5 && bottom > edge + 0.5) return { top, bottom };
      }
    return null;
  };
  /**
   * Links in the text are never cut in two by the keys either (look round 3, WCAG 2.5.8): the
   * picture above the text gives way just enough for the link's line to stand whole above them,
   * never below its smallest; when it cannot (or beside the text, or under an Open key, whose
   * picture fitted itself), the text moves down just enough for that line to wait whole under them.
   */
  const clearLinks = () => {
    if (!text) return;
    text.style.removeProperty('padding-top');
    for (let tries = 0, line = cutLink(); line && tries < 3; tries++, line = cutLink()) {
      const above = openKey ? null : pictureAbove();
      const lower = above ? Math.floor(above.height - (line.bottom - keysTop()) - AIR) : 0;
      if (above && media && lower >= above.smallest) {
        media.style.setProperty('--fit', `${lower}px`);
        if (above.crop) shapeWindow(above.crop, lower);
      } else {
        const pad = Number.parseFloat(text.style.paddingTop) || 0;
        text.style.setProperty('padding-top', `${pad + Math.ceil(keysTop() - line.top)}px`);
      }
    }
  };

  const player = document.querySelector<HTMLElement>('.player');
  // The Open key or the come-back card's keys under the title, moved to wait under the keys.
  const headWaits = () =>
    blocks.some(
      (block) => block.matches(':is(.player-head, .player-say) :is(.come-back-keys, [data-open])') && block.style.marginTop !== '',
    );
  const fitAll = () => {
    fitPicture();
    clearLinks();
    clearCuts();
  };

  const refit = () => {
    player?.classList.remove('is-snug');
    squeezeRows();
    if (!stuck()) {
      media?.style.removeProperty('--fit');
      const crop = [...(media?.querySelectorAll<SVGSVGElement>('svg.crop') ?? [])].find((el) => !el.closest('[hidden]'));
      if (crop) shapeWindow(crop, null);
      text?.style.removeProperty('padding-top');
      unclear();
      return;
    }
    fitAll();
    // Still waiting under the keys: the step's head gives way as on a short phone ("Step 2 of 7"
    // left to the stones, a smaller title; player.css, one column only), then the step fits again
    // (look round 4: with the text twice as big a laptop showed the title and Back / Next only).
    if (player && headWaits()) {
      player.classList.add('is-snug');
      fitAll();
    }
  };

  refit();
  void document.fonts?.ready.then(refit);
  // The text made bigger or smaller while the step is open (the browser's text size, a reader's
  // own style sheet): the step may change its columns, and no resize comes. A probe 1rem wide,
  // unseen, says so. Told as a change of the layout: Try it places its screen again too (its page
  // scrolled for the old text size would hide what the task asks to press), then the step fits.
  const probe = document.createElement('span');
  probe.setAttribute('aria-hidden', 'true');
  Object.assign(probe.style, { position: 'absolute', top: '0', left: '0', width: '1rem', height: '0', visibility: 'hidden' });
  document.body.append(probe);
  let rem = probe.getBoundingClientRect().width;
  new ResizeObserver(() => {
    const now = probe.getBoundingClientRect().width;
    if (Math.abs(now - rem) < 0.5) return;
    rem = now;
    document.dispatchEvent(new Event(LAYOUT_CHANGED));
  }).observe(probe);
  // The web font come late (font-display: swap, a slow line): the words were placed in the
  // fallback font, and document.fonts.ready above had nothing to wait for yet as the step opened.
  // Its rows change, with nothing scrolled: told as a change of the layout, so Try it places its
  // screen again too (2026-12-24: at 320 × 568 the bubble to press, unseen under Back / Next in
  // the fallback font, stayed unseen above them once the font came), then the step fits.
  document.fonts?.addEventListener('loadingdone', () => {
    if (window.scrollY < 1) document.dispatchEvent(new Event(LAYOUT_CHANGED));
  });
  // The come-back card above the picture closed: the picture takes its room back.
  document.addEventListener(LAYOUT_CHANGED, refit);
  let width = window.innerWidth;
  let height = window.innerHeight;
  let settle = 0;
  const again = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    refit();
  };
  window.addEventListener('resize', () => {
    window.clearTimeout(settle);
    if (Math.abs(window.innerWidth - width) >= 1 || Math.abs(window.innerHeight - height) >= 60) return again();
    if (Math.abs(window.innerHeight - height) < 1) return;
    // A small change of height (a window made a little lower, a browser's bar shown or hidden; the
    // outside review of look round 3: 800 → 844px left half the Open key under the keys): once it
    // settles, with the page at its top. While a phone's address bar slides away the page is
    // scrolled: nothing moves under the finger, and back at the top the bar is back too.
    settle = window.setTimeout(() => {
      if (window.scrollY < 1) again();
    }, 150);
  });
}
