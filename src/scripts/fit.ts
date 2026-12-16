/**
 * The first screen of a step (docs/DESIGN.md, "Lesson player"; tests/e2e/fold.spec.ts).
 * - Phone: the title, the picture and the first line of the text, all above the Back / Next keys.
 *   The picture gives way: when the first line would be under the keys, the picture gets just that
 *   much smaller (never below MIN_PICTURE). Only while the keys are stuck to the bottom of a
 *   one-column screen; the CSS cap (player.css) is what a browser without JavaScript gets.
 * - Any screen: the keys never cut the "I did it" tick in two. A tick that would peek out from
 *   under them moves down, whole, below their top edge; the main key ("I did it, next") ticks too.
 */
const MIN_PICTURE = 96; // px: the top of the picture is still there to see; the zoom shows it whole
const AIR = 8; // px between the first line and the keys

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
  if (!nav || !text) return;
  const media = document.querySelector<HTMLElement>('[data-fit-media]');
  const tick = document.querySelector<HTMLElement>('[data-did-it]');

  // Keys not stuck (a short screen, very big text): they wait at the end, nothing to make room for.
  const stuck = () => getComputedStyle(nav).position === 'sticky' && Number.parseFloat(getComputedStyle(nav).bottom) === 0;
  // Where the top of the keys stands, in page coordinates, while the page is at its top.
  const keysTop = () => window.innerHeight - nav.getBoundingClientRect().height;

  const fitPicture = () => {
    if (!media) return;
    media.style.removeProperty('--fit');
    // The picture shown: the file, its window around the marks (a phone, src/lib/crop.ts), or a video.
    const picture = [...media.querySelectorAll('img, video, .crop')].find((el) => el.getClientRects().length);
    // Side by side with the text (wide screens): nothing to fit.
    const oneColumn = media.getBoundingClientRect().bottom <= text.getBoundingClientRect().top + 1;
    if (!picture || !oneColumn) return;
    const line = firstLineBottom(text);
    if (line === null) return;
    const over = line + window.scrollY - keysTop() + AIR;
    if (over <= 0) return;
    const height = picture.getBoundingClientRect().height;
    media.style.setProperty('--fit', `${Math.max(MIN_PICTURE, Math.floor(height - over))}px`);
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
    if (!stuck()) {
      media?.style.removeProperty('--fit');
      tick?.style.removeProperty('--clear');
      return;
    }
    fitPicture();
    clearTick();
  };

  refit();
  void document.fonts?.ready.then(refit);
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
