// SPDX-License-Identifier: MIT
// Clickjacking guard for hosts that cannot send `frame-ancestors` / `X-Frame-Options`
// (GitHub Pages). When another page shows this site inside a frame, hide it: nobody can be
// tricked into pressing "Delete" through an invisible frame. Without JavaScript nothing changes.
if (window.top !== window.self) document.documentElement.style.display = 'none';

// Before the first paint: was the come-back card ("Keep this lesson open, then come back here.")
// closed on this device? player.css shows the card from the start unless it was, so it no longer
// pushes the step down when src/scripts/come-back.ts shows it (a layout shift of 0.2 on a phone).
try {
  const root = document.documentElement;
  // A computer, as src/scripts/open-link.ts › familyOf tells: a phone task's card (data-phone-task,
  // once lessons mark it) stays hidden there, as come-back.ts leaves it.
  if (!/Android/i.test(navigator.userAgent) && !/iPhone|iPod/.test(navigator.userAgent)) root.dataset.computer = '';
  // Whose steps this browser follows, as src/scripts/open-link.ts › pathOf tells (src/lib/progress/
  // my-device.ts › browserDevice: an iPad asking for the desktop site says Macintosh, an Android
  // tablet Linux, and their touch screen tells them apart): a step of another device's path keeps
  // its card hidden (data-path), as come-back.ts does.
  const agent = navigator.userAgent;
  const touch = navigator.maxTouchPoints > 1;
  root.dataset.ownPath =
    /Android/i.test(agent) || (/Linux|X11/.test(agent) && !/CrOS/.test(agent) && touch)
      ? 'android'
      : /iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && touch)
        ? 'iphone'
        : 'computer';
  if (localStorage.getItem(root.dataset.site + ':come-back:v1') === 'closed') root.dataset.comeBackClosed = '';
} catch (_storageOff) {
  /* storage switched off: the card shows each time, as come-back.ts does */
}
