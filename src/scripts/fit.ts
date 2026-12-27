/**
 * The first screen of a step (docs/DESIGN.md, "Lesson player"; tests/e2e/fold.spec.ts).
 * - Any screen, any language: the top keys and Back / Next keep one row each (src/scripts/squeeze.ts).
 * - Phone: the title, the first line of the step's words and the picture the step's numbers point
 *   at, all above the Back / Next keys, without pushing the Do block's amber key under them (beginner
 *   walk, round 7a: the picture stood after all of the step's lines, under the keys). The picture
 *   moves (placePicture): right after the step's words, before the Do block, when it fits there
 *   (nearly) whole; else right under the title (and the come-back card, which takes the place of
 *   part of it until it closes), before the words, when it fits there; else the first of the two
 *   where it keeps 120px (a window around marks 140px; the zoom key shows it whole). Its height
 *   gives way just enough for its zoom key, the first line of the words and the amber key under it.
 *   Neither: it stays where the page puts it, after the Do block. Only while the keys are stuck to
 *   the bottom of a phone's one column; tablets, laptops and a browser without JavaScript keep the
 *   page's order (the CSS cap in player.css).
 * - Phone, a picture with marks: its window (src/lib/crop.ts) takes the shape of the box it gets, so
 *   a lower box shows a wider strip around the same marks instead of a small picture with grey bars.
 *   Never so low that its smallest mark shows under 24px (windowFloor).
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
 * - Any screen: the Open key's lines 3 and 4 whole above the keys; when they would wait under them,
 *   the cookie line goes after them and the lines stand closer (`is-open-tight`, player.css). On a
 *   phone only where that brings line 3 whole above the keys (walkthrough round 19).
 * - Phone, a step with the Open key: when line 3, line 4, the cookie line or the step's picture still
 *   waits under the keys, "More below" stands over them (src/scripts/more-below.ts) and the step
 *   fits again for the taller bar, the head giving way as on a short phone when it must; never when
 *   that would push a key in sight under them.
 * - Any screen: the step fits itself again when the window changes (a small change of height once
 *   it settles, with the page at its top) and when the text size changes.
 */
import { type Crop, windowAround } from '../lib/crop';
import { LAYOUT_CHANGED } from './come-back';
import { phonePartsUnder } from './more-below';
import { squeezeRows } from './squeeze';

/**
 * px: the smallest a picture gets, so its marks stay big enough to see; the zoom shows it whole.
 * A short phone (as player.css's short-phone rules) has less: a window around marks keeps 140px,
 * a whole picture or a clip 120px (a long lesson name and a long title on the first SE). So has a
 * picture that otherwise would not be on the first screen at all (placePicture, `short`).
 */
const minPicture = (picture: Element, short = window.innerHeight < 700) => {
  if (!short) return 160;
  return picture.matches('.crop') ? 140 : 120;
};
const AIR = 8; // px between the first line and the keys
/** rem: the least of a key that is pressable, its words in sight (AGENTS.md: anything pressable ≥ 48px). */
const PRESSABLE = 2.4;
/** inSight: the key stands whole above Back / Next. */
const WHOLE = -1;
/** px in a rem now (the learner's text size). */
const remPx = () => Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
/** A phone, as player.css (a window around the marks instead of the whole picture): tablets and laptops keep the page's order. */
const PHONE = '(max-width: 39.99em)';
/** How much of its height a picture keeps to count as whole where it stands (placePicture). */
const NEARLY = 0.85;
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
/**
 * The Do block's lines that are read, not pressed: the cookie line, line 3 and line 4 under the Open
 * key. The keys' edge never runs through their letters nor splits one between its rows (prewalk of
 * PR 70, round 9 on a phone too), so one may move down whole (`is-open-tight` first keeps them above
 * the keys on a laptop). showAboveKeys takes that room away again once the block comes up, and a
 * refit while scrolled leaves the page alone (review of the player round).
 */
const DO_LINES = '.player-say > .open-site > :is(.open-cookies, .open-then, .open-back)';
/** The key of the Do block that is amber as the step opens (tests/e2e/fold.spec.ts holds it in sight). */
const AMBER = ':is([data-prompt-copy], [data-open], [data-proof-pick]):not(.button-secondary, [hidden])';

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
 * The lines of words of the way back (under the title, and line 4 under the Open key) and of line 3
 * and the cookie line under the Open key (read, not pressed): the keys' edge falls between two of
 * them, never through one (look round 4: with the text twice as big on a laptop a line stood half
 * under Back / Next; prewalk of PR 70: lesson 11's "3. There…" was cut through its letters on a
 * 1366×768 laptop). Other blocks: none (their controls count).
 */
function linesOf(block: Element): DOMRect[] {
  if (!block.matches('.way-back, .open-then, .open-cookies')) return [];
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
  // The room initFit made over its lines for the first screen (clearCuts: a line waits whole
  // under the keys) is only a gap once the block comes up: after Copy the Open key, line 3 and the
  // way back read as one (review of PR 164: lesson 6's line 3 stood 50px lower for it).
  for (const line of block.querySelectorAll<HTMLElement>(':scope > :is(.open-cookies, .open-then, .open-back)'))
    line.style.removeProperty('margin-top');
  const nav = document.querySelector<HTMLElement>('.player-nav');
  // A phone's "More below" (moreFirst) is for the step as it opens: the step now scrolls to what it
  // spoke of itself, and the line goes for good (till the step fits again).
  if (nav?.hasAttribute('data-more-first')) {
    nav.removeAttribute('data-more-first');
    nav.removeAttribute('data-more-below');
  }
  const keys =
    nav && getComputedStyle(nav).position === 'sticky' ? Math.min(nav.getBoundingClientRect().top, window.innerHeight) : window.innerHeight;
  const box = block.getBoundingClientRect();
  // The step's picture right after the block (a phone, placed after the Do block: placePicture),
  // its marks with it when they fit too: line 3 says "press + (1)" (round 17 walk, lesson 40 step 3
  // at 360 × 640: line 3 came up after Copy, its picture stayed under the keys). Its zoom key may
  // stay under the keys; the page scrolls on to it.
  const media = document.querySelector<HTMLElement>('[data-fit-media]');
  const picture =
    media && [...media.querySelectorAll('img, video, .crop')].find((el) => el.getClientRects().length && !el.closest('[hidden]'));
  const shown = picture?.getBoundingClientRect();
  const next = media?.getBoundingClientRect();
  const follows = !!next && !!shown && next.top >= box.bottom - 0.5 && next.top - box.bottom < 48;
  const bottom = follows && shown.bottom - box.top + 2 * AIR <= keys ? shown.bottom : box.bottom;
  const by = Math.min(bottom + AIR - keys, box.top - AIR);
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

/**
 * Where the step's first sentence ends (px from the window's top): its first full stop, question or
 * exclamation mark, or colon before a space or the end, in the words in sight (a version for
 * another device is hidden); no such mark: the end of the words. The come-back card's steps keep it
 * whole above the keys (initFit › sentenceFirst).
 */
function firstSentenceBottom(text: Element): number | null {
  const walker = document.createTreeWalker(text, NodeFilter.SHOW_TEXT);
  let last: number | null = null;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const words = node.textContent ?? '';
    if (!words.trim() || !node.parentElement?.checkVisibility()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.height > 0);
    if (!rects.length) continue;
    last = rects[rects.length - 1]!.bottom;
    const end = /[.!?…:](?=\s|$)/.exec(words);
    if (!end) continue;
    range.setStart(node, end.index);
    range.setEnd(node, end.index + 1);
    const mark = [...range.getClientRects()].filter((r) => r.height > 0);
    return mark.length ? mark[mark.length - 1]!.bottom : last;
  }
  return last;
}

/** px: the least width of a tall drawing on a short phone (the 320 × 568 walk: lessons 68, 73 and 74 drew a phone 70px wide). */
const PORTRAIT_WIDTH = 120;
/**
 * A tall picture (a drawn phone, upright) on a short screen: the height that keeps it PORTRAIT_WIDTH
 * wide, set for player.css (`data-portrait`, `--portrait-floor`) over its 30% cap; 0 for any other.
 */
function portraitFloor(picture: Element): number {
  if (!(picture instanceof HTMLImageElement)) return 0;
  const wide = picture.naturalWidth || Number(picture.getAttribute('width')) || 0;
  const high = picture.naturalHeight || Number(picture.getAttribute('height')) || 0;
  const tall = wide > 0 && high > wide * 1.2 && window.innerHeight < 600;
  picture.toggleAttribute('data-portrait', tall);
  if (!tall) {
    picture.style.removeProperty('--portrait-floor');
    return 0;
  }
  const floor = Math.ceil((Math.min(PORTRAIT_WIDTH, picture.getBoundingClientRect().width) * high) / wide);
  picture.style.setProperty('--portrait-floor', `${floor}px`);
  return floor;
}

export function initFit() {
  const nav = document.querySelector<HTMLElement>('.player-nav');
  const text = document.querySelector<HTMLElement>('.step-text');
  const media = document.querySelector<HTMLElement>('[data-fit-media]');
  const player = document.querySelector<HTMLElement>('.player');
  // The Open key or the one way back (under the title or with the step's words): clearLinks leaves the picture's size to placePicture then.
  const openKey = document.querySelector(':is(.player-head, .player-say) :is([data-open], [data-way-back])');
  // What the keys must never cut in two, top to bottom (see above); a block moves whole. The
  // come-back card's keys too: on the first iPhone SE its text leaves them at the keys' edge. The
  // Open key and the way back under it each on its own (text twice as big on a laptop, look round
  // 3): the way back may wait under the keys while the Open key stays in sight. The picture under
  // the step's words (2026-12-23: the words come first) by its zoom key: at 768 × 1000 the keys ran
  // through "Make the picture bigger". The answer cards of a comparison each on its own, whole (owner on
  // an iPhone, lesson 34: the second card cut by Back / Next). Not the Do block (DO_BLOCK): it stays
  // where the step's words leave it, cut by the keys or not. The picture under a step's example chat
  // (`.player-figure-example`, no data-fit-media: fit does not place it) by its zoom key as well
  // (lesson 92 at 412 × 915: Back / Next cut "Make the picture bigger" in half). Its read lines (DO_LINES) may wait
  // whole under the keys (clearCuts).
  const blocks = [
    ...document.querySelectorAll<HTMLElement>(
      `.player-head :is(.come-back-keys, .open-site > [data-open], .way-back), :is(.player-say, .player-body) > :not(.step-text), ${DO_LINES}, [data-fit-media], .player-figure-example, .player-try [data-try]:not([hidden]) > :not(template, script), .player-media > .compare > .compare-item`,
    ),
  ].filter((block) => !block.matches(DO_BLOCK));

  /**
   * The Open key's numbered lines, 3 (what to do there) and 4 (the way back): whole above Back /
   * Next, not waiting under them (round 13, after PR 70: at 1366 × 768 lesson 8's "4. Back to the
   * lesson" stood wholly under the keys, lesson 11's line 3 lost its end). When they would, the
   * cookie line goes after them and the lines stand closer (`is-open-tight`). On a phone only where
   * that brings line 3 whole above the keys (walkthrough round 19: at 360 × 740 the Copy key, the
   * Open key and the cookie line pushed lines 3 and 4 under them); elsewhere "More below" says so.
   */
  const openSite = document.querySelector<HTMLElement>('.player-say > .open-site');
  const cookieLine = openSite?.querySelector<HTMLElement>(':scope > .open-cookies') ?? null;
  const cookieNext = cookieLine?.nextElementSibling ?? null;
  const numberedWaits = () =>
    [...(openSite?.querySelectorAll<HTMLElement>(':scope > :is(.open-then, .open-back)') ?? [])].some((line) =>
      linesOf(line).some((box) => box.height > 0 && box.bottom + window.scrollY > keysTop() + 0.5),
    );
  /** Line 3 (line 4 on a step without it) wholly above the keys, as the step opens. */
  const lineThreeUp = () => {
    const line = openSite?.querySelector<HTMLElement>(':scope > .open-then') ?? openSite?.querySelector<HTMLElement>(':scope > .open-back');
    const shown = (line ? linesOf(line) : []).filter((box) => box.height > 0);
    return shown.length > 0 && shown.every((box) => box.bottom + window.scrollY <= keysTop() + 0.5);
  };
  const openTight = (on: boolean) => {
    if (!openSite) return;
    player?.classList.toggle('is-open-tight', on);
    if (!cookieLine) return;
    if (on) openSite.append(cookieLine);
    else if (cookieLine.nextElementSibling !== cookieNext) openSite.insertBefore(cookieLine, cookieNext);
  };

  // Keys not stuck (a short screen, very big text): they wait at the end, nothing to make room for.
  const stuck = () => !!nav && getComputedStyle(nav).position === 'sticky' && Number.parseFloat(getComputedStyle(nav).bottom) === 0;
  // Where the top of the keys stands, in page coordinates, while the page is at its top.
  const keysTop = () => window.innerHeight - (nav?.getBoundingClientRect().height ?? 0);
  // The same without "More below" (src/scripts/more-below.ts), which grows the bar upwards while
  // something waits under the keys. The Open key's read lines go by this one: measured with the
  // line, line 4 was moved under the keys, and so kept the line on (1366 × 768, lesson 30 step 2).
  const plainKeysTop = () => {
    // Measured, not worked out from the bar's padding: with the line the bar's padding is another
    // (player.css), and line 4 or the cookie line ended up to 13px under the plain edge, cut by it
    // once the line went (1366 × 768, lesson 9 step 2).
    if (!nav?.hasAttribute('data-more-below')) return keysTop();
    nav.removeAttribute('data-more-below');
    const top = keysTop();
    nav.setAttribute('data-more-below', '');
    return top;
  };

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

  /**
   * Where the picture stands (beginner walk, round 7a: on a phone the picture the step's numbers
   * point at stood under Back / Next, under all of the step's lines). 'late': where the page puts
   * it, after the step's words and its Do block (a laptop, a page without JavaScript). On a phone
   * (one column, the keys stuck): 'mid', right after the step's words and before its Do block, or
   * 'up', right under the title (and the come-back card), before the words.
   */
  /** The picture over the words keeps the first sentence in sight, not only the first line (cardSentenceUnder). */
  let sentenceFirst = false;
  type Place = 'late' | 'mid' | 'up';
  const home = media ? { parent: media.parentElement, next: media.nextElementSibling } : null;
  const say = text?.parentElement ?? null;
  let placed: Place = 'late';
  const placeAt = (where: Place) => {
    if (!media || !home?.parent || !text || !say) return;
    placed = where;
    player?.classList.toggle('is-picture-up', where === 'up');
    // Moved, not only drawn elsewhere: Tab reaches the zoom key where it is seen.
    if (where === 'mid' && text.nextElementSibling !== media) text.after(media);
    else if (where === 'up' && say.previousElementSibling !== media) say.before(media);
    else if (where === 'late' && (media.parentElement !== home.parent || media.nextElementSibling !== home.next))
      home.parent.insertBefore(media, home.next);
  };

  /**
   * The Do block's amber key (its first key when none is amber): the picture never pushes it under
   * the keys (live review 2026-12-24, F2: without it in sight the step looked finished).
   */
  const doKey = () => {
    const keys = [...document.querySelectorAll<HTMLElement>(DO_BLOCK)]
      .flatMap((block) => [...block.querySelectorAll<HTMLElement>(CONTROLS)])
      .filter((key) => key.getClientRects().length && !key.closest('[hidden]'));
    return keys.find((key) => key.matches(AMBER)) ?? keys[0] ?? null;
  };

  /**
   * The picture where it stands now, unfitted: its height, the smallest it may get, and the most it
   * may take so that what follows it on the first screen stays whole above the keys: its own zoom
   * key, the first line of the step's words (when they follow it) and the Do block's key (when it
   * follows it). null: no picture shown, or it stands beside the words (two columns).
   */
  const room = () => {
    if (!media || !text) return null;
    media.style.removeProperty('--fit');
    // The window shown: a step with a version for the learner's browser has one per version (Player.astro, data-step-way).
    const crop = [...media.querySelectorAll<SVGSVGElement>('svg.crop')].find((el) => !el.closest('[hidden]')) ?? null;
    if (crop) shapeWindow(crop, null);
    // The picture shown: the file, its window around the marks (a phone, src/lib/crop.ts), or a video.
    const picture = [...media.querySelectorAll('img, video, .crop')].find((el) => el.getClientRects().length);
    if (!picture) return null;
    const tall = portraitFloor(picture);
    const box = picture.getBoundingClientRect();
    const words = text.getBoundingClientRect();
    if (box.left >= words.right || box.right <= words.left) return null;
    // A window around the marks takes any height (its shape follows the box), never one that makes its marks too small.
    const floor = picture === crop ? windowFloor(crop, box.width) : 0;
    // On the first screen it may get as small as on a short phone (minPicture): smaller there beats
    // bigger under the keys, and its zoom key shows it whole.
    const smallest = Math.max(Math.min(minPicture(picture, true), box.height), floor, Math.min(tall, box.height));
    // Its zoom key: the bottom of what the picture's box holds (not its margin under it).
    const after = [...media.children].filter((el) => el.getClientRects().length).map((el) => el.getBoundingClientRect().bottom);
    // The first line in sight; on an away step with the come-back card, the first sentence (sentenceFirst).
    const line = sentenceFirst ? firstSentenceBottom(text) : firstLineBottom(text);
    if (line !== null && words.top >= box.bottom) after.push(line);
    const key = doKey()?.getBoundingClientRect();
    if (key && key.top >= box.bottom) after.push(key.bottom);
    // Under "More below" (moreFirst) the line itself is the air: the key keeps room for its thick edge.
    const air = nav?.hasAttribute('data-more-first') ? 0.25 * remPx() : AIR;
    const over = Math.max(...after) + window.scrollY - keysTop() + air;
    return { crop: picture === crop ? crop : null, height: box.height, smallest, most: Math.floor(box.height - over) };
  };

  /**
   * On a phone: right after the words when the picture fits there whole, else under the title when
   * it fits there whole, else the first of the two where it keeps at least its smallest size. Where
   * the page put it when neither leaves it that much: the words and the Do block keep the first
   * screen.
   */
  /**
   * Moves the picture (`move`) and gives the focus back to the key of it that had it: a node moved
   * in the page loses the focus to <body>, and a screen reader's cursor starts over (review of the
   * player round: text size, rotation, a late font and the come-back card closing each moved it).
   */
  const keepingFocus = (move: () => void) => {
    const had = media?.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
    move();
    if (had && document.activeElement !== had) had.focus({ preventScroll: true });
  };
  /**
   * What the place depends on: the window, the text size, the fonts in, the come-back card shown.
   * The same as at the last placement: the picture stays where it is, no moves to try places.
   */
  const placeFor = () =>
    [
      window.innerWidth,
      window.innerHeight,
      getComputedStyle(document.documentElement).fontSize,
      [...(document.fonts ?? [])].filter((font) => font.status === 'loaded').length,
      document.querySelector('[data-come-back]:not([hidden])') ? 1 : 0,
      player?.classList.contains('is-snug') ? 1 : 0,
    ].join(' ');
  let placedFor = '';
  const placePicture = () => {
    if (!media || !text) return;
    unclear();
    text.style.removeProperty('padding-top');
    if (!stuck() || !window.matchMedia?.(PHONE).matches) {
      placedFor = '';
      return keepingFocus(() => placeAt('late'));
    }
    const now = placeFor();
    if (now === placedFor) return;
    placedFor = now;
    keepingFocus(() => {
      const tries = (['mid', 'up'] as const).flatMap((where) => {
        placeAt(where);
        const it = room();
        return it ? [{ where, ...it }] : [];
      });
      const pick = tries.find((it) => it.most >= Math.max(it.smallest, NEARLY * it.height)) ?? tries.find((it) => it.most >= it.smallest);
      placeAt(pick?.where ?? 'late');
    });
  };

  const fitPicture = () => {
    const it = room();
    if (!media || !it || placed === 'late') return;
    const fitted = Math.max(it.smallest, Math.min(Math.floor(it.height), it.most));
    // At its smallest it gives no more room (tests/e2e/come-back.spec.ts reads it).
    media.toggleAttribute('data-fit-smallest', fitted <= it.smallest);
    if (fitted !== Math.floor(it.height)) media.style.setProperty('--fit', `${fitted}px`);
    if (it.crop) shapeWindow(it.crop, fitted);
  };

  /**
   * px: how far the block must move down so that the keys' top edge (page top) runs through none of
   * its controls, nor the window's bottom edge through a block wholly under the keys; 0 when none
   * does already. The least move: the edge then falls between two controls (a column of links
   * touching each other moves just enough for the cut one).
   */
  const cutBy = (block: HTMLElement) => {
    // A phone's "More below" (moreFirst) stays while the page is at its top: its edge is the keys' edge.
    const edge = block.matches(DO_LINES) && !nav?.hasAttribute('data-more-first') ? plainKeysTop() : keysTop();
    // The tick's row, or a block that is itself a key (the Open key), is measured whole. The picture
    // by its zoom key (and a video's keys): the picture itself may run under the keys, its top in sight.
    const card = block.matches('.compare-item');
    const controls = block.matches(`[data-did-it], .compare-item, ${CONTROLS}`)
      ? [block]
      : block.matches('[data-fit-media], .player-figure-example')
        ? [...block.querySelectorAll<HTMLElement>(`.zoom-hint, ${CONTROLS}`)].filter((control) => !control.matches('.zoom-link'))
        : [...block.querySelectorAll<HTMLElement>(CONTROLS)];
    // Only what stands under the keys: on a laptop they stand under the words' column, and the
    // practice screen beside them is never under them (look round 4: Try it's phone moved down
    // for nothing, an empty band under its task).
    const keys = nav?.getBoundingClientRect();
    const under = (box: DOMRect) => !keys || (box.right > keys.left + 0.5 && box.left < keys.right - 0.5);
    // The way back after the step's text ("If you opened another app: …") is one sentence: it
    // moves whole, never its first line above the keys and the rest under them (walkthrough round
    // 1, lesson 29 on a laptop: "… press the browser in the bar" ended at the keys' edge).
    const whole = block.matches('.player-body > .way-back') ? [block.getBoundingClientRect()] : [];
    const spans = [...controls.map((control) => control.getBoundingClientRect()), ...linesOf(block), ...whole]
      .filter((box) => box.height > 0 && under(box))
      .map((box) => [box.top + window.scrollY, box.bottom + window.scrollY] as const);
    // Half a pixel either way: a control that only touches the edge is not cut.
    const cutAt = (line: number) => spans.some(([top, bottom]) => top < line - 0.5 && bottom > line + 0.5);
    // Line 3, the cookie line and line 4 under the Open key are sentences: one the keys' edge would
    // split between its rows waits whole under the keys (round 9: a Lithuanian line 3 stopped at
    // "…spauskite Įklijuoti, tada" with nothing to say there was more, and line 4 hid under it).
    if (block.matches('.open-site > :is(.open-then, .open-cookies, .open-back)') && spans.length) {
      const top = Math.min(...spans.map(([t]) => t));
      const bottom = Math.max(...spans.map(([, b]) => b));
      if (top < edge - 0.5 && bottom > edge + 0.5) return edge - top;
    }
    if (!cutAt(edge)) {
      // A block wholly under the keys that runs out of the window is half hidden too (axe
      // target-size): it waits whole under the window's bottom edge instead.
      const top = block.getBoundingClientRect().top + window.scrollY;
      // A card is read, not pressed: under the keys it simply waits for the scroll.
      const out = !card && spans.some(([, bottom]) => bottom > window.innerHeight + 0.5);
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
    // One by one, top to bottom: a block that moves takes the ones under it along. In the page's
    // order, as the picture may have moved (placePicture).
    const order = [...blocks].sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    for (const block of order) {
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

  // The Open key or the come-back card's keys under the title, moved to wait under the keys.
  /**
   * A phone's come-back card in sight, the step's first sentence under the keys (lessons 34 and 45
   * step 2 at 360 × 640: "Atidarykite programėlę" over "More below", what to open under it).
   */
  const cardSentenceUnder = () => {
    if (!text || !window.matchMedia?.(PHONE).matches) return false;
    if (![...document.querySelectorAll<HTMLElement>('.come-back')].some((card) => card.checkVisibility())) return false;
    const end = firstSentenceBottom(text);
    return end !== null && end > keysTop() - window.scrollY + 0.5;
  };
  const headWaits = () =>
    blocks.some(
      (block) => block.matches(':is(.player-head, .player-say) :is(.come-back-keys, [data-open])') && block.style.marginTop !== '',
    );
  /**
   * A picture in the words' column under the step's words, beside a worked example or a Try it on a
   * laptop or a tablet (Player.astro › player-figure; round 17 walk: lesson 25 step 2's (1) and
   * lesson 21 step 10's (1) to (5) waited under Back / Next). Where it starts above the keys it
   * gives way just enough for its zoom key to stand above them, never below its smallest (160px):
   * smaller than that it waits whole under the keys, as clearCuts leaves it (a Try it's few lines of
   * room under its words: the practice beside them is the step's first task, the picture is for
   * the real one after it). A phone places its pictures itself (placePicture).
   */
  const figure = document.querySelector<HTMLElement>('.player-body > .player-figure');
  const fitFigure = () => {
    if (!figure) return;
    figure.style.removeProperty('--fit');
    if (window.matchMedia?.(PHONE).matches) return;
    const picture = [...figure.querySelectorAll('img, video, .crop')].find((el) => el.getClientRects().length && !el.closest('[hidden]'));
    if (!picture) return;
    const box = picture.getBoundingClientRect();
    const edge = keysTop() - window.scrollY - AIR;
    const bottom = Math.max(
      ...[...figure.querySelectorAll('.step-figure > *, .step-video > *')]
        .filter((el) => el.getClientRects().length)
        .map((el) => el.getBoundingClientRect().bottom),
      box.bottom,
    );
    if (box.top >= edge || bottom <= edge) return;
    const most = Math.floor(box.height - (bottom - edge));
    if (most >= Math.min(minPicture(picture, false), box.height)) figure.style.setProperty('--fit', `${most}px`);
  };

  const fitOnce = (keepPlace = false) => {
    if (keepPlace) {
      unclear();
      text?.style.removeProperty('padding-top');
    } else placePicture();
    fitPicture();
    fitFigure();
    clearLinks();
    clearCuts();
  };

  /**
   * The step's warning on a phone (lesson 65 step 4 at 320 × 568: its box 410 to 626, the keys at
   * 497; at that size nearly every warning waited under them, and Next is always in reach). It
   * stands after the step's words (docs/DESIGN.md: it goes with the action, look round 4). On a
   * phone whose keys are stuck, when it would not stand whole above them there, it goes right before
   * the step's words, if it then stands whole above the keys with the words' first line still above
   * them and the Do block's key not pushed under them; the picture then takes the place left
   * (placePicture: after the words, or after the Do block). Else it stays after the words: a step's
   * long warning goes on under the keys as its words do. Never while the page is scrolled.
   */
  const warning = text ? document.querySelector<HTMLElement>('.player-say > .note-warning') : null;
  const warningHome = warning ? { parent: warning.parentElement, next: warning.nextElementSibling } : null;
  const aboveKeys = (el: Element | null) => !el || el.getBoundingClientRect().bottom + window.scrollY <= keysTop() + 0.5;
  const warningHomeAgain = () => {
    if (!warning || !warningHome?.parent || warning.nextElementSibling === warningHome.next) return;
    warningHome.parent.insertBefore(warning, warningHome.next);
    player?.classList.remove('is-warning-first');
    placedFor = '';
  };
  const fitAll = (keepPlace = false) => {
    if (keepPlace || !warning || !text) return fitOnce(keepPlace);
    warningHomeAgain();
    fitOnce();
    if (!stuck() || !window.matchMedia?.(PHONE).matches || aboveKeys(warning)) return;
    const key = doKey();
    const keyInSight = key !== null && aboveKeys(key);
    text.before(warning);
    player?.classList.add('is-warning-first');
    placedFor = '';
    fitOnce();
    // With the come-back card in sight (sentenceFirst), the step's whole first sentence (lesson 197 step 3 at 360 × 640).
    const line = sentenceFirst ? firstSentenceBottom(text) : firstLineBottom(text);
    const fits = aboveKeys(warning) && line !== null && line + window.scrollY + AIR <= keysTop() && (!keyInSight || aboveKeys(doKey()));
    if (fits) return;
    warningHomeAgain();
    fitOnce();
  };

  /**
   * `keepPlace`: the picture stays where it stands (the window got taller or lower while the page is
   * scrolled: a phone's address bar sliding away; moved then, it jumped from above the words to
   * under them under the learner's finger).
   */
  /**
   * The keys this step shows above Back / Next, whole or cut by them, and how much of each is in
   * sight. Under the "More below" line a key shown whole stays whole, and a key cut by the keys that
   * showed 48px or more (pressable, its words in sight) keeps 48px: a key cut through its words looks
   * broken (round 19's lesson 8 step 2 at 360 × 740). Less than that was no key to press: the line
   * says there is more in its place (the amber key keeps its top 12px while the step fits, then
   * shows 48px or waits wholly under the line: coverCut).
   */
  const inSight = () => {
    const edge = keysTop() - window.scrollY;
    return [...(player?.querySelectorAll<HTMLElement>(CONTROLS) ?? [])]
      .filter((key) => !key.closest('.player-nav, dialog, [hidden]') && key.getClientRects().length)
      .map((key) => ({ key, box: key.getBoundingClientRect() }))
      .filter(({ box }) => box.height > 0 && box.top >= 0 && box.top < edge - 0.5)
      .map(({ key, box }) => {
        const shown = edge - box.top;
        if (box.bottom <= edge + 0.5) return { key, need: WHOLE };
        const need = shown >= PRESSABLE * remPx() ? PRESSABLE * remPx() : 0;
        return { key, need: key.matches(AMBER) ? Math.max(need, Math.min(shown, 12)) : need };
      });
  };
  const stillInSight = (before: ReturnType<typeof inSight>) => {
    const edge = keysTop() - window.scrollY;
    return before.every(({ key, need }) => {
      const box = key.getBoundingClientRect();
      // A key shown whole stays whole (the picture's key may get smaller: placePicture fits it).
      return need === WHOLE ? box.bottom <= edge + 0.5 : Math.min(box.bottom, edge) - box.top >= need - 0.5;
    });
  };
  /**
   * With "More below" on, a key the line's edge runs through that shows less than its words (its
   * top only, the Open key at 320 × 568: lessons 6 step 2, 11 step 4; PR 292 review) waits wholly
   * under the line: the bar grows upwards over it (`--more-cover`, player.css), a key in sight
   * stands whole or with its words, never cut through them. The amber key too, when less than 48px
   * of it shows (PR 292 follow-up: lesson 26 step 3 at 320 × 568 showed its top 30px): the line says
   * there is more, a strip of amber over it read as a broken key.
   */
  /** The amber key cut by the line's edge with less than 48px of it above (26 step 3 at 320 × 568: 30px). */
  const stub = () => {
    const amber = [...(player?.querySelectorAll<HTMLElement>(AMBER) ?? [])].find(
      (key) => !key.closest('.player-nav, dialog, [hidden]') && key.getClientRects().length,
    );
    if (!amber) return false;
    const edge = keysTop() - window.scrollY;
    const box = amber.getBoundingClientRect();
    return box.top < edge - 0.5 && box.bottom > edge + 0.5 && edge - box.top < PRESSABLE * remPx();
  };
  const coverCut = () => {
    if (!nav) return;
    const edge = keysTop() - window.scrollY;
    let cover = 0;
    for (const key of player?.querySelectorAll<HTMLElement>(CONTROLS) ?? []) {
      if (key.closest('.player-nav, dialog, [hidden]') || !key.getClientRects().length) continue;
      const box = key.getBoundingClientRect();
      if (!(box.top < edge - 0.5 && box.bottom > edge + 0.5)) continue;
      // The amber key: 48px of it or none, its words read or not (`stub`).
      if (key.matches(AMBER)) {
        if (edge - box.top < PRESSABLE * remPx()) cover = Math.max(cover, Math.ceil(edge - box.top) + 1);
        continue;
      }
      const words = document.createRange();
      words.selectNodeContents(key);
      const lines = [...words.getClientRects()].filter((r) => r.height > 0);
      // A box to type in has no words of its own; a key showing 48px or more keeps its place (inSight).
      if (!lines.length || Math.max(...lines.map((r) => r.bottom)) <= edge + 0.5) continue;
      if (edge - box.top >= PRESSABLE * remPx()) continue;
      cover = Math.max(cover, Math.ceil(edge - box.top) + 1);
    }
    // A line of the step's words (or of the words to copy, a note's) the line's edge runs through: the
    // bar covers it whole, a solid band under the last whole line (the 320 × 568 walk: "↓ More below"
    // lay over half a line of words; the sweep at 320 × 640: lesson 35 step 2, the Copy box's second line).
    // An example chat's or card's line too (the sweep at 320 × 640: half of "You: Thanks, …" over the band, lessons 45, 12 and some 40 more step 1s).
    const walker = document.createTreeWalker(player ?? document.createElement('div'), NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (
        !node.textContent?.trim() ||
        !parent?.checkVisibility() ||
        parent.closest('dialog, [hidden], button, .button, input, select, textarea, .player-nav, .player-try, svg')
      )
        continue;
      // Lines a folded box hides (the words to copy past their third line) are no lines in sight.
      const clip = parent.closest('.prompt-text:not(.is-open)')?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const line of range.getClientRects()) {
        if (line.height > 0 && line.top < clip - 0.5 && line.top < edge - 0.5 && line.bottom > edge + 0.5)
          cover = Math.max(cover, Math.ceil(edge - line.top) + 1);
      }
    }
    // A block whose top edge only peeks over the line (a Copy box's dashed frame): under the band too.
    for (const block of player?.querySelectorAll<HTMLElement>('.player-say > *, [data-fit-media]') ?? []) {
      if (!block.getClientRects().length || block.querySelector(CONTROLS)) continue;
      const box = block.getBoundingClientRect();
      if (box.top < edge - 0.5 && box.bottom > edge + 0.5 && edge - box.top < remPx())
        cover = Math.max(cover, Math.ceil(edge - box.top) + 1);
    }
    if (cover) nav.style.setProperty('--more-cover', `${cover}px`);
  };
  /**
   * A phone's step with the Open key whose line 3, line 4, cookie line or picture waits under the
   * keys as it opens: "More below" over them (src/scripts/more-below.ts shows and hides it, the
   * words `data-more-short`). The bar grows upwards by that line, so the step fits again for it, the
   * picture keeping its place and giving way first; when that pushes a key in sight under the keys
   * the head gives way as on a short phone and the step's words stand a little closer (`is-snug`,
   * `is-words-close`; a short phone's head has given way already), and when even that does not do,
   * no line.
   */
  const moreFirst = (keepPlace: boolean) => {
    // An Open step, or a step whose picture stands over its words (more-below.ts › phonePartsUnder).
    if (!nav || !window.matchMedia?.(PHONE).matches) return;
    if (!phonePartsUnder(keysTop() - window.scrollY)) return;
    nav.style.removeProperty('--more-cover');
    const before = inSight();
    // The step's first line stays in sight when it was (fold.spec.ts): a picture over the words gives way for it.
    const lineUp = () => {
      const line = text ? firstLineBottom(text) : null;
      return line === null || line <= keysTop() - window.scrollY + 0.5;
    };
    const wasUp = lineUp();
    // So does a step's warning shown whole (fold.spec.ts: lesson 30 step 3 at 360 × 640, cut by 2px).
    const warningUp = () => !warning?.getClientRects().length || warning.getBoundingClientRect().bottom <= keysTop() - window.scrollY + 0.5;
    const warningWas = warningUp();
    const fits = () => stillInSight(before) && (!wasUp || lineUp()) && (!warningWas || warningUp());
    const snug = player?.classList.contains('is-snug') ?? true;
    nav.setAttribute('data-more-first', '');
    nav.setAttribute('data-more-below', '');
    // The picture keeps its place and gives way first, down to its smallest (fitPicture): placed
    // again for the taller bar it went under the Do block, out of sight (lesson 6 step 2 at 360 × 640).
    fitAll(true);
    if (fits() && !stub()) return coverCut();
    // Fits, but the amber key shows less than 48px over the line: the head and the words stand
    // closer to bring it whole; when that does not do, it waits wholly under the line (coverCut).
    const plainFits = fits();
    player?.classList.add('is-snug', 'is-words-close');
    fitAll(true);
    if (fits()) return coverCut();
    player?.classList.remove('is-words-close');
    if (!snug) player?.classList.remove('is-snug');
    if (plainFits) {
      fitAll(true);
      return coverCut();
    }
    // Still the first line above the line: it stays, a key it would cut waiting wholly under it
    // (coverCut; the 320 × 568 walk: any step's parts under the keys say so, the first line guarded).
    fitAll(true);
    if (lineUp()) return coverCut();
    nav.removeAttribute('data-more-first');
    nav.removeAttribute('data-more-below');
    fitAll(keepPlace);
  };

  const refit = (keepPlace = false) => {
    player?.classList.remove('is-snug', 'is-words-close', 'is-card-tight');
    sentenceFirst = false;
    openTight(false);
    // The phone's "More below" (moreFirst) is decided again, the step measured without it first.
    if (nav?.hasAttribute('data-more-first')) {
      nav.removeAttribute('data-more-first');
      nav.removeAttribute('data-more-below');
    }
    nav?.style.removeProperty('--more-cover');
    squeezeRows();
    if (!stuck()) {
      placedFor = '';
      warningHomeAgain();
      keepingFocus(() => placeAt('late'));
      media?.style.removeProperty('--fit');
      const crop = [...(media?.querySelectorAll<SVGSVGElement>('svg.crop') ?? [])].find((el) => !el.closest('[hidden]'));
      if (crop) shapeWindow(crop, null);
      text?.style.removeProperty('padding-top');
      unclear();
      return;
    }
    fitAll(keepPlace);
    // Still waiting under the keys: the step's head gives way as on a short phone ("Step 2 of 7"
    // left to the stones, a smaller title; player.css, one column only), then the step fits again
    // (look round 4: with the text twice as big a laptop showed the title and Back / Next only).
    if (player && headWaits()) {
      player.classList.add('is-snug');
      fitAll(keepPlace);
    }
    // The come-back card pushed the step's first sentence under the keys (360 × 640, PR 292
    // follow-up): the card tight as on a 320px phone first, then the picture over the words gives way
    // in its place, down to its smallest, for the whole sentence; still under them, "More below"
    // says so (moreFirst).
    if (player && cardSentenceUnder()) {
      player.classList.add('is-card-tight');
      sentenceFirst = true;
      // Not keepPlace: a warning moved before the words goes back after them when the sentence then waits under the keys.
      fitAll(keepPlace);
    }
    // Lines 3 and 4 closer, the cookie line after them; on a phone only where line 3 then stands
    // whole above the keys (elsewhere the cookie line keeps its place, "More below" says the rest).
    if (openSite && numberedWaits()) {
      openTight(true);
      fitAll(keepPlace);
      if (window.matchMedia?.(PHONE).matches && !lineThreeUp()) {
        openTight(false);
        fitAll(keepPlace);
      }
    }
    moreFirst(keepPlace);
  };

  refit();
  player?.classList.add('is-fitted');
  void document.fonts?.ready.then(() => refit());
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
  document.addEventListener(LAYOUT_CHANGED, () => refit());
  let width = window.innerWidth;
  let height = window.innerHeight;
  let settle = 0;
  const again = (keepPlace = false) => {
    width = window.innerWidth;
    height = window.innerHeight;
    refit(keepPlace);
  };
  window.addEventListener('resize', () => {
    window.clearTimeout(settle);
    if (Math.abs(window.innerWidth - width) >= 1) return again();
    // A big change of height (an iPhone's bar collapsing is about 80px): fitted again, but while the
    // page is scrolled the picture keeps its place (review of the player round: a taller window made
    // 'mid' fit where 'up' was picked, and the picture jumped under the learner's finger).
    if (Math.abs(window.innerHeight - height) >= 60) return again(window.scrollY >= 1);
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
