---
# Internet lesson: delete the browsing history on a phone or computer after searching (a gift, an illness) on a
# shared device. Not learner text. Lesson 89 (private window) helps before browsing, this one after.
# Facts (read 2026-12-26):
# - Chrome on a computer: "At the top right, select More › Delete browsing data"; a time range such as "Last hour" or
#   "All time"; "Cookies and other site data"; "Delete data" (Chrome Help,
#   https://support.google.com/chrome/answer/2392709, Computer). Not deleted: passwords and passkeys, search history
#   and other Google activity (kept in the Google Account), downloaded files stay on the computer (same page).
#   Ctrl + Shift + Delete (Mac: Command + Shift + Delete): Chrome's keyboard shortcuts (answer/157179).
# - Chrome on Android: "To the right of the address bar, tap More › Delete browsing data", "choose a time range and
#   tap Delete data" (15 minutes by default; same page, Android).
# - iPhone: Settings › Apps › Safari › Clear History and Website Data › time range › Clear History (Apple 105082).
#   The setting's row is described by place (the blue line at the bottom), since its translated name differs.
# - Site data goes too: sites sign you out, and this site forgets the progress kept on the device unless it was
#   saved (lesson 2). Hence the warning.
# Pictures are drawings without words, shared by every language (media/shared/history/).
id: 130-delete-history
status: published
translatedFrom: {lang: lt, source: "d064452050c9", practice: "3b1fa3ad6a2e"}
order: 370
group: internet
reviewed: 2026-12-26
unverified: "The Chrome words and the iPhone's Clear History button follow Google's and Apple's help; the iPhone's Safari settings row is described by its place, and nobody has seen it on a real screen"
title: Delete your browsing history
summary: Searched for a gift on a shared computer? Delete the browsing history, and nobody sees what you looked for.
minutes: 3
recipe: how-to
level: everyday
teaches: [delete-history]
uses: [private-window]
skills: {delete-history: Delete your browsing history}
platforms: [windows, mac, chromebook, android, iphone]
short:
  - In Chrome on a computer or an Android phone, press the three dots, then **Delete browsing data**.
  - Choose a time range, for example “Last hour”, and press **Delete data**.
  - On an iPhone, open **Settings**, **Apps**, **Safari**, and clear the history at the bottom.
  - Passwords, bookmarks and downloaded files stay.
steps:
  - title: A gift that's a surprise
    kind: read
    text: On a shared computer, you searched for a gift for someone close. How do you keep them from seeing it in advance?
    compare:
      - text: Just close the browser
        why: The history stays. It shows up as soon as anyone starts typing an address.
        good: false
      - text: Remove the whole browser
        why: Too much. Bookmarks and passwords would go too.
        good: false
      - text: Delete the browsing history
        why: That works. You delete only what you searched for.
        good: true
  - title: Open the history delete
    kind: do
    only: [windows, mac, chromebook]
    away: browser
    text: At the top right of Chrome, press the three dots (1), then **Delete browsing data** (2).
    image:
      src: media/shared/history/history-menu-computer.svg
      alt: 'A browser window. 1: the three dots at the top right outlined. 2: in the menu, the line with a bin sign outlined.'
      marked: [Delete browsing data]
    tip: Faster, press Ctrl, Shift and Delete together (on a Mac, Command, Shift and Delete). Another browser? Look for the word “history” in its menu. In Safari on a Mac, **History**, then **Clear History…**.
  - title: Delete it
    kind: do
    only: [windows, mac, chromebook]
    away: browser
    text: At the top, choose a time range (1), for example “Last hour”. Then press **Delete data** (2).
    image:
      src: media/shared/history/history-dialog-computer.svg
      alt: 'A window open in the browser. 1: the box with a down arrow at the top outlined. 2: the blue button at the bottom right outlined.'
      marked: [Delete data]
    warning: Site data is deleted too. Sites sign you out, and this site forgets your progress if you haven't saved it.
  - title: Open the history delete
    kind: do
    only: [android]
    away: browser
    text: At the top right of Chrome, press the three dots (1), then **Delete browsing data** (2).
    image:
      src: media/shared/history/history-menu-android.svg
      alt: 'Two Android phones showing a website. 1: the three dots at the top right, enlarged beside it and outlined. 2: in the menu that opens, the line with a bin sign outlined.'
      marked: [Delete browsing data]
    tip: Can't see the line? Scroll down the menu.
  - title: Delete it
    kind: do
    only: [android]
    away: browser
    text: In the window at the bottom, choose a time range (1) and press **Delete data** (2).
    image:
      src: media/shared/history/history-sheet-android.svg
      alt: 'A phone. A window open at the bottom. 1: the box at the top outlined. 2: the blue button at the bottom right outlined.'
      marked: [Delete data]
    warning: Open tabs close too, this lesson included. Sites sign you out, and this site forgets your progress if you haven't saved it.
  - title: Open Safari's settings
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Apps** (1), then **Safari** (2).
    image:
      src: media/shared/history/history-iphone-apps.svg
      alt: 'Two iPhones. 1: in the settings, the line with a four-squares sign outlined. 2: in the list of apps, the line with a compass sign outlined.'
      marked: [Apps, Safari]
      unmarked: {Settings: earlier}
    tip: No **Apps**? On an older iPhone, **Safari** is in the settings list itself.
  - title: Find clearing the history
    kind: do
    only: [iphone]
    away: true
    text: Scroll down and press the blue line that clears the history and website data (1).
    image:
      src: media/shared/history/history-iphone-safari.svg
      alt: 'A phone with Safari settings. 1: near the bottom, a blue line outlined.'
  - title: Clear it
    kind: do
    only: [iphone]
    away: true
    text: Choose a time range (1). Then press the red **Clear History** (2).
    image:
      src: media/shared/history/history-iphone-clear.svg
      alt: 'A phone with a pop-up window. 1: the line with a tick at the top outlined. 2: the red words at the bottom outlined.'
      marked: [Clear History]
    warning: Site data is deleted too. Sites sign you out, and this site forgets your progress if you haven't saved it.
---
Passwords, bookmarks and downloaded files stay. If you're signed in to a Google Account, it may keep your searches separately; you manage those in the account. Next time you'd rather leave no trace, browse in a [private window](lesson:89-private-window) from the start.
