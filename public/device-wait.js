// SPDX-License-Identifier: MIT
// "Which device do you have?" is asked once (src/scripts/my-device.ts, decision 011). This runs
// before the question is drawn: when a device is kept, the question stays out of sight while the
// page's script sends the learner to that device's page, so it does not flash for a moment. The
// script shows it again when the kept device does not fit; if it never runs, it shows after 3 s.
// Not on "Not your device? Choose another" (#choose). Without JavaScript nothing changes.
(function () {
  try {
    var kept = localStorage.getItem(document.currentScript.getAttribute('data-key'));
    // Only the kind said at the start ("kind":"phone") is no device: the question shows at once.
    if (!kept || !/"(phone|computer)":/.test(kept) || location.hash === '#choose') return;
    var root = document.documentElement;
    root.classList.add('device-wait');
    setTimeout(function () {
      root.classList.remove('device-wait');
    }, 3000);
  } catch (e) {
    /* storage switched off: the question shows, as without this */
  }
})();
