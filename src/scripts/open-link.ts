/**
 * The line under "Open gmail.com" (src/components/Player.astro, src/lib/open-link.ts) says how to
 * come back from the new tab. Its words differ by device: the phone's own Back on Android, Safari's
 * ‹ on an iPhone, the lesson's tab on a computer. A lesson with steps per device has the device in
 * its address and the page already says it; on any other page this picks the line from the
 * browser's own name for the device. Nothing is stored or sent. Without JavaScript the line for
 * any device stays.
 */
import type { BackFamily } from '../lib/open-link';

/** The device a browser says it runs on: an iPad (tabs at the top, like a computer) counts as a computer. */
export function familyOf(userAgent: string): BackFamily {
  if (/Android/i.test(userAgent)) return 'android';
  if (/iPhone|iPod/.test(userAgent)) return 'iphone';
  return 'computer';
}

export function initOpenLink(root: ParentNode = document, userAgent = navigator.userAgent) {
  const line = root.querySelector<HTMLElement>('[data-open-back]');
  if (!line || line.dataset.family) return;
  const words = line.dataset[familyOf(userAgent)];
  if (words) line.textContent = words;
}
