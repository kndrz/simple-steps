// SPDX-License-Identifier: MIT
// Clickjacking guard for hosts that cannot send `frame-ancestors` / `X-Frame-Options`
// (GitHub Pages). When another page shows this site inside a frame, hide it: nobody can be
// tricked into pressing "Delete" through an invisible frame. Without JavaScript nothing changes.
if (window.top !== window.self) document.documentElement.style.display = 'none';
