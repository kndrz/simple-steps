---
# Browser lesson: open a new tab, go to another one and close it, on a computer. Not learner text.
# Why: beginners open a new page in place of the old one and lose it, or open a new window and can't find it.
# Lessons 103 (bring back a closed tab) and 180 (windows) are next door.
# Facts (read 2026-12-26):
# - Chrome: a new tab is the plus next to the last tab, or Ctrl and T (Cmd and T on a Mac); close a tab with the
#   cross on it, or Ctrl and W (https://support.google.com/chrome/answer/157179). Edge and a Chromebook's Chrome
#   work the same way.
# - Safari: the plus button at the right of the toolbar, Command and T; the cross shows when the pointer is on the
#   tab, Command and W (https://support.apple.com/guide/safari/sfri11576).
# - The learner tries it here: step 2 opens a new tab and comes back to the lesson, step 3 closes it (away: true).
# Pictures: drawings without words (media/shared/browser/tabs-new.svg; reopen-close.svg from lesson 103).
id: 182-browser-tabs
status: published
translatedFrom: {lang: lt, source: "2a06b27063fe", practice: "19dc66702db4"}
order: 455
group: internet
reviewed: 2026-12-26
title: Open several pages in tabs
summary: Want to look at another page without losing this one? Open a new tab, and this one waits next to it.
minutes: 2
recipe: how-to
level: start
teaches: [browser-tabs]
skills: {browser-tabs: Use the browser's tabs}
platforms: [windows, mac, chromebook]
short:
  - The plus next to the tabs at the top of the window opens a new tab.
  - Click a tab to go to its page.
  - The cross on a tab closes only that tab.
  - Quicker, hold Ctrl (on a Mac, Command) and press T for a new tab. W closes it.
steps:
  - title: How do you look at another page?
    kind: read
    text: |
      A tab is the label at the top of the window with the page's name. Each tab holds a page of its own.

      You want to check the weather without losing this lesson.
    compare:
      - text: Type the weather site in this tab
        why: The lesson goes, and you'll have to find it again.
        good: false
      - text: Open a new tab
        why: Right. The weather opens next to it, and the lesson stays in its own tab.
        good: true
      - text: Close the browser and open it again
        why: The lesson closes, and you still have no weather.
        good: false
  - title: Open a new tab and come back
    kind: do
    away: true
    text: Click the plus (1); a new tab appears. At the top, type weather and press Enter. Then click this lesson's tab (2) to come back here.
    image:
      src: media/shared/browser/tabs-new.svg
      alt: 'A browser window with two tabs. 1, the plus right of the second, new tab, outlined. 2, the first tab, with the steps sign, outlined.'
    tip: In Safari, the plus is at the top right. Quicker, hold Ctrl (on a Mac, Command) and press T.
  - title: Close a tab
    kind: do
    away: true
    text: Click the weather tab, then the cross on it (1). The tab closes, and the lesson stays.
    image:
      src: media/shared/browser/reopen-close.svg
      alt: 'A browser window with two tabs. 1, on the right of the second tab, the one with a globe, the cross, outlined.'
    tip: No cross? Put the pointer on the tab and it appears (in Safari, at the tab's left). Quicker, hold Ctrl (on a Mac, Command) and press W.
---
Closed the wrong tab? [Bring it back](lesson:103-reopen-tab).
