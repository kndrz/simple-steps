/**
 * A press on a step picture opens it full screen. Bigger / Smaller keys instead of pinching
 * (hard for stiff fingers); the picture scrolls with one finger. Without <dialog> support the
 * link simply opens the picture file.
 */
import { $ } from '../lib/client/ui';
import { canDialog, openDialog } from './dialog';

const LEVELS = [1, 1.5, 2, 3];

export function initZoom() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-zoom-dialog]');
  if (!canDialog(dialog)) return;
  const scroll = $<HTMLElement>('[data-zoom-scroll]', dialog);
  const img = $<HTMLImageElement>('[data-zoom-img]', dialog);
  const bigger = $<HTMLButtonElement>('[data-zoom-in]', dialog);
  const smaller = $<HTMLButtonElement>('[data-zoom-out]', dialog);
  const close = $<HTMLButtonElement>('[data-zoom-close]', dialog);
  let level = 0;

  const apply = (next: number) => {
    // Keep the middle of what the learner is looking at in the middle.
    const cx = (scroll.scrollLeft + scroll.clientWidth / 2) / (scroll.scrollWidth || 1);
    const cy = (scroll.scrollTop + scroll.clientHeight / 2) / (scroll.scrollHeight || 1);
    level = Math.max(0, Math.min(LEVELS.length - 1, next));
    // The first level fits the whole picture on the screen; the others go by width and scroll.
    scroll.classList.toggle('is-fit', level === 0);
    img.style.width = level === 0 ? '' : `${(LEVELS[level] ?? 1) * 100}%`;
    scroll.scrollLeft = cx * scroll.scrollWidth - scroll.clientWidth / 2;
    scroll.scrollTop = cy * scroll.scrollHeight - scroll.clientHeight / 2;
    // A key that switches itself off must not take the keyboard focus with it.
    const focused = document.activeElement;
    smaller.disabled = level === 0;
    bigger.disabled = level === LEVELS.length - 1;
    if (focused === smaller && smaller.disabled) bigger.focus();
    else if (focused === bigger && bigger.disabled) smaller.focus();
    else if (focused === document.body || focused === dialog) close.focus();
  };

  bigger.addEventListener('click', () => apply(level + 1));
  smaller.addEventListener('click', () => apply(level - 1));
  close.addEventListener('click', () => dialog.close());

  for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-zoom]')) {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // "open in a new tab" still works
      e.preventDefault();
      const small = link.querySelector('img');
      img.src = link.href;
      img.alt = small?.alt ?? '';
      scroll.setAttribute('aria-label', img.alt);
      openDialog(dialog, link);
      // Start clearly bigger than the picture in the step: at least one and a half times as wide.
      // A phone's window around the marks ("Show the whole picture") hides the <img>: it starts whole.
      const want = (small?.clientWidth ?? 0) * 1.5;
      const start = LEVELS.findIndex((l) => l * scroll.clientWidth >= want);
      level = 0;
      scroll.scrollLeft = 0;
      scroll.scrollTop = 0;
      apply(start === -1 ? LEVELS.length - 1 : start);
      scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) / 2;
      scroll.scrollTop = 0;
      close.focus();
    });
  }
}
