/**
 * "Which device do you have?" on a step's address (src/components/DeviceQuestion.astro): Back at
 * the foot of a phone's screen never leaves a sliver of a device's key above it.
 * A key that shows 48px or more above Back stays where it is: it can be read and pressed, and a key
 * half in sight is what tells that more devices follow (review of PR 211: moving the list hid
 * "iPhone or iPad" whole at 320 × 568, so an iPhone learner saw only Android). A key that shows
 * less moves down just under Back's top edge, with the list, so nothing too small to press stays in
 * sight (WCAG 2.5.8; the sliver was 12px of "Mac" at 1280 × 800, 37px at 412 × 915).
 */
const PRESSABLE = 48; // px: the smallest anything pressable may be (AGENTS.md, Accessibility)

export function initDeviceFit() {
  const nav = document.querySelector<HTMLElement>('.player-nav');
  const list = document.querySelector<HTMLElement>('.device-question [data-device-choices]');
  if (!nav || !list) return;

  const place = () => {
    list.style.removeProperty('margin-top');
    // Back not stuck to the foot (a short screen, very big text): it waits at the end, nothing to fit.
    if (getComputedStyle(nav).position !== 'sticky' || window.scrollY > 1) return;
    const edge = nav.getBoundingClientRect().top;
    for (const key of list.querySelectorAll<HTMLElement>('.device-choice')) {
      const box = key.getBoundingClientRect();
      if (box.top >= edge - 0.5 || box.bottom <= edge + 0.5) continue;
      const shown = edge - box.top;
      if (shown < PRESSABLE) {
        const margin = Number.parseFloat(getComputedStyle(list).marginTop) || 0;
        list.style.setProperty('margin-top', `${margin + Math.ceil(shown)}px`);
      }
      return;
    }
  };

  place();
  void document.fonts?.ready.then(place);
  let width = window.innerWidth;
  window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - width) < 1 && window.scrollY > 1) return;
    width = window.innerWidth;
    place();
  });
}
