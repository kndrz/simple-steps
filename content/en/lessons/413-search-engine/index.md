---
# Lesson: set Google back as the search engine in Chrome on a computer. Not learner text.
# Translated from the Lithuanian lesson. Why: unwanted programs and extensions switch the address bar's search to an
#   unknown search site full of ads. People keep using it because they don't know where to change it back. Lesson 20
#   removes the extension; this one sets the search back. Next door: 20 (extensions), 141 (a fake virus page).
# Facts (read 2026-12-28):
# - Chrome Help "Set your default search engine" (https://support.google.com/chrome/answer/95426): on a computer,
#   More at the top right, **Settings**, **Search engine**, then **Google**; "If you notice unexpected changes to your
#   search engine, your computer may have malware."
# - The same words in a real browser: Chrome for Testing (Chromium 1243), chrome://settings/search, opened
#   2026-12-28: **Search engine** on the left; the current engine and a **Change** button on the card; a window
#   "Search engine" with a list of engines and round buttons, **Cancel** and **Set as default**; a managed browser
#   says "Your browser is managed by your organisation" at the top. The three-dot menu is part of the browser, not a
#   page, so it was not seen; its "Settings" line is in Chrome's string files.
# Pictures: wordless drawings (media/shared/searchengine/), a browser without a brand. No country facts.
id: 413-search-engine
status: published
order: 682
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "39ffe9d9546a", practice: "062f4e70e325"}
title: Searching opens a strange site instead of Google? Set the search back
summary: A program or an extension can change the search in your browser. In Chrome's settings you'll set Google back in a minute.
minutes: 3
recipe: how-to
level: confident
teaches: [search-engine]
skills: {search-engine: Set Google search back in the browser}
platforms: [windows, mac, chromebook]
short:
  - At the top right of Chrome, click the three dots, then **Settings**.
  - On the left, choose **Search engine**, then **Change**.
  - Select Google and click **Set as default**.
  - Search changed again? Remove the extension you don't know.
steps:
  - title: What changed?
    kind: read
    text: Your searches from the address bar open an unknown search site full of ads. What do you do?
    compare:
      - text: I keep searching; there are results, after all
        why: A search like that shows more ads, and some of its results are scam sites.
        good: false
      - text: I set Google search back
        why: Good. It takes a minute, and search is back to normal.
        good: true
  - title: Open the settings
    kind: do
    away: browser
    text: At the top right of the browser, click the three dots (1). In the list, choose **Settings** (2).
    image:
      src: media/shared/searchengine/menu.svg
      alt: 'A browser window with a search page. 1: the three dots at the top right are circled. Below them, in the list that opened, 2: the line with a gear is circled.'
      marked: [Settings]
    tip: Settings open in a new tab. To come back to the lesson, click its tab at the top.
  - title: Find the search engine
    kind: do
    away: browser
    text: On the left, choose **Search engine** (1). Next to the current engine, click **Change** (2).
    image:
      src: media/shared/searchengine/settings.svg
      alt: 'The settings page. 1: in the menu on the left, the line with a magnifying glass is circled. 2: on the right, on a card next to a globe, a button is circled.'
      marked: [Search engine, Change]
    tip: No menu on the left? At the top left, click the three lines.
  - title: Choose Google
    kind: do
    away: browser
    text: In the list, select **Google** (1). Then click **Set as default** (2).
    image:
      src: media/shared/searchengine/choose.svg
      alt: 'A window with a list of three lines, each with a globe and a round button on the right. 1: the first line''s selected round button is circled. 2: the blue button at the bottom right is circled.'
      marked: [Google, Set as default]
    tip: The top of the settings says “Your browser is managed by your organisation”, but it isn't a work computer? It may be malware; ask a technician to check the computer.
---
Search changed again? An extension is usually to blame. The lesson [“Ads everywhere? Remove an extension”](lesson:20-browser-extensions) shows how to remove it.

You'll need a computer with the Chrome browser.
