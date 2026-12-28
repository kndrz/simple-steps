---
# Browser lesson: find a page you saw days ago in the browsing history. Not learner text.
# Why: people search again for a recipe or an ad they saw and can't find it. The browser remembers it, and the
#   history can be searched by a word. Next door: lessons 103 and 110 (a tab just closed), 130 (deleting the
#   history), 89 (private window).
# Facts (read 2026-12-27):
# - Chrome on Android (help 95589): at the top right, More, then History; with the address bar at the bottom, swipe
#   up on it, then History; to search, Search at the top right.
# - Chrome on a computer (same help): More › History › History; a search bar with a magnifying glass. Keys (Chrome
#   help 157179): "Open the History page in a new tab" – "Ctrl + h" (Windows, Linux), "⌘ + y" (Mac). A Chromebook's
#   browser is the same Chrome, so its step is shared with Windows.
# - iPhone (Safari, iOS 26): with the compact bar, ⋯ › Bookmarks › the clock tab; in the other layouts, the book
#   sign › the clock (iOSHacker, 2025-08-25, updated 2026-10-05; The Mac Observer, 2026-03-22). A search field at
#   the top of the history list (OSXDaily, 2017-06-21; a reader in 2019: shows only after pulling the list down).
# - A private window keeps no history (lesson 89).
# Pictures: wordless drawings (media/shared/findhistory/; opening the history on Android – lesson 110's
#   media/shared/tabback/tabback-open-android.svg; the keyboards redrawn from lesson 103).
id: 328-browser-history
status: published
unverified: "the iPhone history search field not seen on an iOS 26 screen; the steps come from articles"
translatedFrom: {lang: lt, source: "46c162cc6a09", practice: "5981890c63ea"}
order: 597
group: internet
reviewed: 2026-12-27
title: Saw a page a few days ago? Find it in your history
summary: Your browser remembers what you opened. Type a word from that page, and it's back in front of you – no need to search all over again.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-in-history]
skills: {find-in-history: Find a page you saw in your browsing history}
uses: [private-window]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On an Android phone, open Chrome and press the three dots, then **History**, then the magnifying glass at the top.
  - On an iPhone, in the Safari browser, press the book sign, then the clock. The search box is at the top of the list.
  - On a computer, hold down Ctrl and press H (on a Mac, hold down Cmd and press Y).
  - Type a word from that page and press the page it finds.
steps:
  - title: Saw it yesterday, can't find it today
    kind: read
    text: Yesterday you found a good recipe, but you closed the page. How do you find it again?
    compare:
      - text: Search the internet all over again
        why: It takes a while, and the same page may not come up.
        good: false
      - text: Search the browser's history
        why: Right. The browser remembers every page you opened.
        good: true
      - text: Give up
        why: A pity – the page is still waiting in the history.
        good: false
  - title: Open the history
    kind: do
    only: [android]
    away: browser
    text: At the top right of the Chrome browser, press the three dots (1), then **History** (2).
    image:
      src: media/shared/tabback/tabback-open-android.svg
      alt: 'Two phones, each with a part of it enlarged beside it. 1: in the enlarged top bar, the three dots on the right, outlined. 2: in the enlarged menu, the row with a clock sign, outlined.'
      marked: [History]
    tip: Address bar at the bottom of the phone? Swipe up on it and press **History**.
  - title: Search by a word
    kind: do
    only: [android]
    away: browser
    text: At the top right, press the magnifying glass (1). Type a word from that page, for example “pancakes”, and press the page it finds (2).
    image:
      src: media/shared/findhistory/search-android.svg
      alt: 'Two phones showing the browser history. 1 – on the left, at the top right, the magnifying glass is ringed. 2 – on the right, under the typed word, the first page found is ringed.'
  - title: Open the history
    kind: do
    only: [iphone]
    away: browser
    text: At the bottom of the Safari browser, press the book sign (1). At the top of the window that opens, press the clock (2).
    image:
      src: media/shared/findhistory/open-iphone.svg
      alt: 'Two phones. 1 – on the left, under the page, an open book among five signs is ringed. 2 – on the right, at the top of the window that slid up, the clock among three signs is ringed.'
    tip: Only an address bar at the bottom? Press the three dots, then the row with the book sign.
  - title: Search by a word
    kind: do
    only: [iphone]
    away: browser
    text: At the top of the list, press the search box (1). Can't see it? Pull the list down. Type a word from that page and press the page it finds (2).
    image:
      src: media/shared/findhistory/search-iphone.svg
      alt: 'The browser history on a phone. 1 – at the top, the search box with a typed word is ringed. 2 – under it, the first page found is ringed.'
  - title: Open the history
    kind: do
    only: [windows, chromebook]
    away: none
    text: Try it right here. Hold down Ctrl and press H (1). The browser's history opens.
    image:
      src: media/shared/findhistory/keys-windows.svg
      alt: 'A keyboard. 1 – two keys are ringed: Ctrl at the bottom left and the key with the letter H.'
    tip: It didn't open? At the top right, press the three dots, then **History**, and **History** again.
  - title: Open the history
    kind: do
    only: [mac]
    away: none
    text: Try it right here. Hold down Cmd and press Y (1). The browser's history opens.
    image:
      src: media/shared/findhistory/keys-mac.svg
      alt: 'A Mac keyboard. 1 – two keys are ringed: Cmd at the bottom with its four-loop sign and the key with the letter Y.'
    tip: It didn't open? In the menu bar at the top of the screen, press **History** and choose the full history.
  - title: Search by a word
    kind: do
    only: [windows, mac, chromebook]
    away: browser
    text: In the search box at the top, type a word from that page (1). Click the page it finds (2).
    image:
      src: media/shared/findhistory/search-computer.svg
      alt: 'The browser history on a computer screen. 1 – at the top, the search box with a typed word is ringed. 2 – under it, the first page found is ringed.'
---
Can't remember any word? The history is sorted by day: scroll to the day you saw the page and look through the titles. Pages opened in a private window won't be in the history.

Not the only one using this computer or phone? Anyone who opens the same browser sees the history. [Lesson 130](lesson:130-delete-history) shows how to delete it.
