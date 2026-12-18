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
 * - Any screen: the keys never cut the "I did it" tick in two. A tick that would peek out from
 *   under them moves down, whole, below their top edge; the main key ("I did it, next") ticks too.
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
/** px: the smallest a mark may show in a window around the marks (tests/e2e/fold.spec.ts). */
const MARK = 24;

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
  const text = document.querySelector('.player-body .step-text');
  const media = document.querySelector<HTMLElement>('[data-fit-media]');
  // The Open key or the one way back under the title: read first, before the text (see above).
  const openKey = document.querySelector('.player-head :is([data-open], [data-way-back])');
  const tick = document.querySelector<HTMLElement>('[data-did-it]');

  // Keys not stuck (a short screen, very big text): they wait at the end, nothing to make room for.
  const stuck = () => !!nav && getComputedStyle(nav).position === 'sticky' && Number.parseFloat(getComputedStyle(nav).bottom) === 0;
  // Where the top of the keys stands, in page coordinates, while the page is at its top.
  const keysTop = () => window.innerHeight - (nav?.getBoundingClientRect().height ?? 0);

  const fitPicture = () => {
    if (!media || !text) return;
    media.style.removeProperty('--fit');
    const crop = media.querySelector<SVGSVGElement>('svg.crop');
    if (crop) shapeWindow(crop, null);
    // The picture shown: the file, its window around the marks (a phone, src/lib/crop.ts), or a video.
    const picture = [...media.querySelectorAll('img, video, .crop')].find((el) => el.getClientRects().length);
    // Side by side with the text (wide screens): nothing to fit.
    const oneColumn = media.getBoundingClientRect().bottom <= text.getBoundingClientRect().top + 1;
    if (!picture || !oneColumn) return;
    const height = picture.getBoundingClientRect().height;
    // A window around the marks takes any height (its shape follows the box), never one that makes its marks too small.
    const floor = picture === crop ? windowFloor(crop, picture.getBoundingClientRect().width) : 0;
    const smallest = Math.max(Math.min(minPicture(picture), height), floor);
    const line = firstLineBottom(text);
    const over = line === null ? 0 : line + window.scrollY - keysTop() + AIR;
    let fitted = over > 0 ? Math.max(smallest, Math.floor(height - over)) : Math.floor(height);
    if (openKey && over > height - smallest) {
      const top = picture.getBoundingClientRect().top + window.scrollY;
      const below = media.getBoundingClientRect().bottom - picture.getBoundingClientRect().bottom; // the zoom key
      const whole = Math.floor(keysTop() - AIR - below - top);
      const toKeys = Math.ceil(keysTop() - top);
      fitted = whole >= smallest ? Math.min(height, whole) : toKeys <= height || picture === crop ? Math.max(smallest, toKeys) : whole;
    }
    if (over > 0 || fitted !== Math.floor(height)) media.style.setProperty('--fit', `${fitted}px`);
    if (picture === crop) shapeWindow(crop, fitted);
  };

  const clearTick = () => {
    if (!tick) return;
    tick.style.removeProperty('--clear');
    const box = tick.getBoundingClientRect();
    const top = box.top + window.scrollY;
    const edge = keysTop();
    if (top < edge && box.bottom + window.scrollY > edge) tick.style.setProperty('--clear', `${Math.ceil(edge - top) + 1}px`);
  };

  const refit = () => {
    squeezeRows();
    if (!stuck()) {
      media?.style.removeProperty('--fit');
      const crop = media?.querySelector<SVGSVGElement>('svg.crop');
      if (crop) shapeWindow(crop, null);
      tick?.style.removeProperty('--clear');
      return;
    }
    fitPicture();
    clearTick();
  };

  refit();
  void document.fonts?.ready.then(refit);
  // The come-back card above the picture closed: the picture takes its room back.
  document.addEventListener(LAYOUT_CHANGED, refit);
  let width = window.innerWidth;
  let height = window.innerHeight;
  window.addEventListener('resize', () => {
    // Phones change the height while the address bar slides; refit only on a real change.
    if (Math.abs(window.innerWidth - width) < 1 && Math.abs(window.innerHeight - height) < 60) return;
    width = window.innerWidth;
    height = window.innerHeight;
    refit();
  });
}
