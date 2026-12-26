---
# Browser lesson: bring back a tab closed by mistake, on a computer. Not text for the learner.
# Why this lesson: a × pressed by mistake closes a page that took a while to find. People search for it again,
# although the browser remembers it and brings it back with three keys, no sign-in and no settings.
# Facts (read 2026-12-26):
# - Chrome Help, "Reopen a tab or window" (https://support.google.com/chrome/answer/95622, computer): "If you
#   accidentally closed a tab or window, you can reopen it with these keyboard shortcuts": Windows and Linux,
#   Ctrl + Shift + t; Mac, ⌘ + Shift + t. A Chromebook's browser is the same Chrome, so it shares the Windows step.
# - Chrome's keyboard shortcuts (https://support.google.com/chrome/answer/157179): reopens previously closed tabs in
#   the order they were closed, hence "Press them again".
# - Safari (Mac): "Re-open the last tab you closed" and "Re-open the last window you closed", Shift-Command-T
#   (Apple, "Keyboard shortcuts and gestures in Safari on Mac", support.apple.com/guide/safari/cpsh003). Edge and
#   Firefox use the same keys, so the steps don't name a browser.
# - History (Chrome, https://support.google.com/chrome/answer/95589): More > History > History; in the
#   introduction and in question 3 (docs/ui-labels.md).
# - Not for phones here: Chrome on a phone lists closed tabs differently from a tablet, and the iPhone's tabs key
#   depends on Safari's bar layout. That would be a lesson of its own.
# - The learner tries it right here: step 2's key opens Wikipedia in a new tab (so no away: none), the learner
#   closes it and is back in the lesson, step 3 brings it back (away: none: keys in this window, not another app).
#   Keys are written as in docs/TRANSLATING.md: "Press Ctrl, Shift and T together"; "Hold …, then …" only in a
#   tip, when it doesn't work.
# Drawings without words, shared by all languages (media/shared/browser/).
id: 103-reopen-tab
status: published
translatedFrom: {lang: lt, source: "a934fcaeb12a", practice: "be03fc91fbff"}
order: 328
group: internet
reviewed: 2026-12-26
title: Bring back a tab you closed by mistake
summary: Closed the wrong tab? Three keys together bring it back, with the same page.
minutes: 2
recipe: how-to
level: start
teaches: [reopen-tab]
skills: {reopen-tab: Bring back a closed tab}
platforms: [windows, mac, chromebook]
phone: 110-reopen-tab-phone
short:
  - Press Ctrl, Shift and T together, and the tab you just closed comes back.
  - Press them again, and the one you closed before it comes back too.
  - On a Mac, press Cmd instead of Ctrl.
  - Closed a whole window? The same keys bring that back too.
steps:
  - title: How do you get a closed tab back?
    kind: read
    text: |
      It took you a while to find the right page, and then you pressed the × by mistake.
    compare:
      - text: Search for the page again
        why: Slow, and you may not find the same one.
        good: false
      - text: Press the Back arrow
        why: It goes back a page in the same tab; the closed tab stays closed.
        good: false
      - text: Bring back the closed tab
        why: That works. The browser remembers it; three keys are enough.
        good: true
  - title: Close a new tab
    kind: do
    open: https://www.wikipedia.org
    text: Press **Open wikipedia.org**, and Wikipedia opens in a new tab. Close it with the × on its tab (1). You're back in this lesson.
    image:
      src: media/shared/browser/reopen-close.svg
      alt: 'A browser window with two tabs. 1: on the right of the second tab, the one with a globe, the ×, outlined.'
    tip: Can't see the ×? Move the pointer over the tab, and it appears.
  - title: Bring it back
    kind: do
    only: [windows, chromebook]
    away: none
    text: Press Ctrl, Shift and T together (1), and Wikipedia comes back. Then click this lesson's tab.
    image:
      src: media/shared/browser/reopen-keys-windows.svg
      alt: 'A keyboard. 1: three keys outlined: one at the bottom left, the one above it with an up arrow, and the one with the letter T.'
    tip: Not working? Hold down Ctrl and Shift, then press T.
  - title: Bring it back
    kind: do
    only: [mac]
    away: none
    text: Press Cmd, Shift and T together (1), and Wikipedia comes back. Then click this lesson's tab.
    image:
      src: media/shared/browser/reopen-keys-mac.svg
      alt: 'A keyboard. 1: three keys outlined: one at the bottom with a four-loop sign, one on the left with an up arrow, and the one with the letter T.'
    tip: Not working? Hold down Cmd and Shift, then press T.
  - title: Now your own website
    kind: do
    away: true
    text: In a new tab, open a website you visit often, like the news or the weather. Close it, then bring it back with the same keys; it comes back in its place (1).
    image:
      src: media/shared/browser/reopen-own.svg
      alt: 'A browser window with three tabs. 1: the last tab, back in its place, outlined.'
    tip: Closed several? Press the keys again, and the one you closed before comes back too.
---
Closed the page a while ago? It's in the browser's history: in Chrome, click the three dots at the top right, then **History** and **History** again.
