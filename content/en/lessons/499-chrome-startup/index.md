---
# Browser lesson: every time Chrome starts, a strange page full of ads opens: in Settings, On startup, choose the New
#   Tab page. Not learner text.
# Why: unwanted programs and extensions change what Chrome opens at start; people close that page every morning without
#   knowing where it comes from. Lesson 20 removes the extension, 413 sets the search back, this one the start.
#   Neighbours: 20 (extensions), 413 (search engine), 141 (a fake virus page).
# Facts (read 2026-12-28):
# - Chromium's settings strings (chrome/app/settings_strings.grdp, shared_settings_strings.grdp, main branch): the
#   section IDS_SETTINGS_ON_STARTUP "On startup"; the choices "Open the new tab page", "Continue where you left off"
#   and "Open a specific page or set of pages"; the app menu's "Settings".
# - An extension can control the setting: Chrome then says under it that an extension is controlling it
#   (IDS_SETTINGS_CONTROLLED_BY_EXTENSION), and that extension has to go first (lesson 20).
# Pictures: wordless drawings (media/shared/chromestart/).
id: 499-chrome-startup
status: published
translatedFrom: {lang: lt, source: "fe67b7b0ad29", practice: "8e88dcbb2fa8"}
order: 768
group: internet
reviewed: 2026-12-28
title: Chrome keeps opening a strange page? Choose what it shows at start
summary: Every time you start Chrome, an unknown site full of ads opens? That's an unwanted program's doing. Put the New Tab page back in Settings.
minutes: 3
recipe: how-to
level: confident
teaches: [chrome-startup]
skills: {chrome-startup: Choose what Chrome opens when it starts}
platforms: [windows, mac, chromebook]
short:
  - At the top right, click the three dots, then “Settings”.
  - On the left, click “On startup”.
  - Choose “Open the new tab page”.
  - The strange page still comes back? Check the browser's extensions.
steps:
  - title: A strange site every time
    kind: read
    text: You start Chrome, and every time an unknown site full of ads opens. What do you do?
    compare:
      - text: Close it every time and continue
        why: It will be back tomorrow. That's an unwanted program's doing, not yours.
        good: false
      - text: Change what Chrome opens at start
        why: That works. It takes a minute, and the site won't come back.
        good: true
  - title: Open Settings
    kind: do
    away: browser
    text: At the top right of the browser, click the three dots (1). In the menu, click **Settings** (2).
    image:
      src: media/shared/chromestart/menu.svg
      alt: 'A browser on a computer with a page of ads and the menu open. 1: the three dots at the top right are ringed. 2: a line at the bottom of the menu is ringed.'
      marked: [Settings]
  - title: Choose a new tab
    kind: do
    away: browser
    text: On the left, click **On startup** (1). Choose **Open the new tab page** (2).
    image:
      src: media/shared/chromestart/startup.svg
      alt: 'Browser settings on a computer. 1: a line in the list on the left is ringed. 2: on the right, the first of three round choices is ringed.'
      marked: [On startup, Open the new tab page]
    tip: Want yesterday's tabs to open? Choose “Continue where you left off”.
    warning: Under the choices it says an extension controls the setting? Remove that extension first, or the site comes back.
  - title: Check it
    kind: read
    text: Close Chrome and open it again. A new tab with a search box opens (1); all is well.
    image:
      src: media/shared/chromestart/clean.svg
      alt: 'A browser on a computer with a new tab: 1: the search box in the middle is ringed; no ads.'
---
The [extensions lesson](lesson:20-browser-extensions) shows how to remove an unknown extension. A strange site opens instead of Google when you search? [Set the search back](lesson:413-search-engine).

The strange page frightens you with viruses and tells you to call? The [fake virus page lesson](lesson:141-fake-virus-page) helps.
