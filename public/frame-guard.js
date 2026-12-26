// SPDX-License-Identifier: MIT
// Clickjacking guard for hosts that cannot send `frame-ancestors` / `X-Frame-Options`
// (GitHub Pages). When another page shows this site inside a frame, hide it: nobody can be
// tricked into pressing "Delete" through an invisible frame. Without JavaScript nothing changes.
if (window.top !== window.self) document.documentElement.style.display = 'none';

// JavaScript runs: the step's picture waits unseen on a phone until src/scripts/fit.ts has placed it (player.css).
document.documentElement.dataset.js = '';
// Before the first paint: was the come-back card ("Keep this lesson open, then come back here.")
// closed on this device? player.css shows the card from the start unless it was, so it no longer
// pushes the step down when src/scripts/come-back.ts shows it (a layout shift of 0.2 on a phone).
try {
  const root = document.documentElement;
  // Whose steps this browser follows, as src/scripts/open-link.ts › pathOf tells (src/lib/progress/
  // my-device.ts › browserDevice: an iPad asking for the desktop site says Macintosh, an Android
  // tablet Linux, and their touch screen tells them apart): a step of another device's path keeps
  // its card hidden (data-path), and so does a phone task's on a computer (data-phone-task), as
  // come-back.ts does.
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

// The second press of a double click does nothing: a habit from the desktop, or an unsteady hand. It
// fell on what the first press had just brought: it shut the sheet or the answer that had opened,
// opened a website twice, answered the next task of a practice, pressed "Yes, delete". `detail` is the
// browser's own count of presses in a row (0: the keyboard or a screen reader, a press of its own); an
// iPhone always says 1, so a finger's press counts by its time and place too. A key or typing in between
// makes the next press a new one. A picture's Smaller and Bigger are there to press again and again, so
// each press counts. The keys of a step that has just opened wait by themselves (player.css › nav-arm).
{
  let last = { at: -1000, x: 0, y: 0 };
  const second = (event) =>
    event.detail > 1 ||
    (event.pointerType !== 'mouse' &&
      event.timeStamp - last.at < 450 &&
      Math.hypot(event.clientX - last.x, event.clientY - last.y) < 24);
  let typed = false;
  for (const type of ['keydown', 'input']) window.addEventListener(type, () => (typed = true), true);
  window.addEventListener(
    'click',
    (event) => {
      if (event.detail === 0) return;
      const again = !typed && second(event);
      typed = false;
      last = { at: event.timeStamp, x: event.clientX, y: event.clientY };
      if (!again || !(event.target instanceof Element) || event.target.closest('[data-zoom-in], [data-zoom-out], input, textarea, select, video')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true,
  );
}
