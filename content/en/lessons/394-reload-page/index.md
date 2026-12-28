---
# Internet lesson: reload a page – Chrome on a computer and on an Android phone, Safari on an iPhone. Not learner
#   text.
# Why: a half-loaded page or old news is often fixed with one button, yet many people close the browser or restart
#   the computer. Also: when it's better to wait (a payment).
# Facts (read 2026-12-28):
# - Chromium's strings (components/strings, main branch; the Lithuanian words found by the message ids): the crashed
#   page's "Aw, Snap!", "Something went wrong while displaying this webpage." and the "Reload" button. Chrome Help
#   6098869: "Aw, Snap!" means a loading problem; reloading and closing unused tabs help.
# - Chrome help 6098869, computer: "At the top left, select Reload this page"; Android: "tap More > Refresh".
# - Chrome keyboard shortcuts help 157179, Windows: F5 or Ctrl + r ("Reload the current page"). The Mac shortcut was
#   not checked, so it isn't given.
# - ChromeOS keyboard help 1047364: the top-row key "Refresh the current page".
# - Apple iPhone User Guide iph1fbef4daa (iOS 27): "Refresh the page: Pull down from the top of the page"; the
#   compact bar has a Reload button.
# Pictures: wordless drawings (media/shared/reload/).
id: 394-reload-page
status: published
unverified: "the Android menu and the iPhone bar are drawn from the help pages; the keys may sit elsewhere"
translatedFrom: {lang: lt, source: "2812c1f0079d", practice: "313ea1b5d730"}
order: 663
group: internet
reviewed: 2026-12-28
title: A page didn't load properly? Reload it
summary: A half-loaded page or old news is often fixed by one button – the round arrow.
minutes: 2
recipe: how-to
level: everyday
teaches: [reload-page]
skills: {reload-page: Reload a page}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - The round arrow reloads the page – it downloads again.
  - On a computer in Chrome, it's at the top left, next to the address.
  - On an Android phone in Chrome, press the three dots, then the round arrow at the top.
  - On an iPhone in Safari, it's the round arrow in the bottom bar. On a phone you can also pull the page down.
steps:
  - title: When it helps
    kind: read
    text: Reloading is worth it when a page doesn't show what you expect. When does it help?
    compare:
      - text: The page loaded halfway, pictures are missing
        why: Yes. The second time, it often loads in full.
        good: true
      - text: A news page still shows this morning's news
        why: Yes. You'll see the latest.
        good: true
      - text: You're paying for an order, and the page takes a long time
        why: No. Wait – payment pages often ask you not to reload them, so the payment isn't made twice.
        good: false
  - title: On a computer
    kind: do
    away: none
    only: [windows, mac, chromebook]
    text: Try it on this page. In Chrome, at the top left next to the address, click the round arrow (1).
    image:
      src: media/shared/reload/computer.svg
      alt: 'A computer screen with a half-loaded page and a grey box. 1 – the round arrow at the top left, next to the address, circled.'
    tip: On Windows, the F5 key does the same. On a Chromebook, it's the key with a round arrow in the top row.
  - title: On an Android phone
    kind: do
    away: none
    only: [android]
    text: Try it on this page. In Chrome, press the three dots at the top right (1). Then press the round arrow at the top of the menu (2).
    image:
      src: media/shared/reload/android.svg
      alt: 'Two phones. 1 – three dots at the top right of the page, circled. 2 – the round arrow in the top row of the menu that opens, circled.'
    tip: Quicker – at the top of the page, pull down with your finger and let go.
  - title: On an iPhone
    kind: do
    away: none
    only: [iphone]
    text: Try it on this page. In Safari, in the bottom bar to the right of the address, press the round arrow (1).
    image:
      src: media/shared/reload/iphone.svg
      alt: 'An iPhone screen with a half-loaded page and a grey box. 1 – the round arrow in the bottom bar, to the right of the address, circled.'
    tip: Quicker – at the top of the page, pull down with your finger and let go.
---
The page still won't load? Check the address is typed correctly. No page opens at all? The internet is probably the problem – [find where it's broken](lesson:210-internet-down).

Chrome shows “Aw, Snap!” instead of the page? Click the “Reload” button under it; it does the same. Keeps happening? Close the tabs you don't need.
