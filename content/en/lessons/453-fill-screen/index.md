---
# Computer lesson: a window opened small: make it fill the screen and bring back its old size (Windows and Chromebook:
#   the square at the top right; Mac: the green button at the top left). Not learner text.
# Why: a small window is hard to read and everything looks cramped, and beginners often don't know the button that
#   makes it bigger. Neighbours: 106 (two windows side by side), 180 (hide a window and get it back).
# Facts (read 2026-12-28):
# - Microsoft's keyboard shortcuts list: Windows logo key + Up arrow maximizes the active window.
# - Apple Mac User Guide mchl9c21d2be: "Click the green button in the top-left corner of the window" for full screen;
#   the menu bar shows when the pointer moves to the top of the screen, the Dock when it moves to the Dock's place;
#   to leave, the green button again or "Exit Full Screen".
# - Chromebook Help 177891: maximize a window with the button at the top right; full screen with the full-screen key
#   at the top of the keyboard (or F4). The lesson doesn't name the button.
# - The steps are done right here: the lesson's own window can be made bigger too (away: none).
# Pictures: wordless drawings (media/shared/winmax/).
id: 453-fill-screen
status: published
translatedFrom: {lang: lt, source: "db52d57dd08d", practice: "aa6aaaef3e6b"}
order: 722
group: device
reviewed: 2026-12-28
title: Window too small? Make it fill the screen
summary: An app or page opened in a small window, and it's hard to read? One click makes the window fill the screen, and another brings back its old size.
minutes: 2
recipe: how-to
level: start
teaches: [fill-screen]
uses: [mouse-touchpad]
skills: {fill-screen: Make a window fill the screen}
platforms: [windows, mac, chromebook]
short:
  - On Windows and a Chromebook, click the square at the top right of the window, next to the cross. The window fills the screen.
  - On a Mac, click the green button at the top left of the window.
  - Want the window smaller again? Click the same button again.
steps:
  - title: How do you make the window bigger?
    kind: read
    text: A page opened in a small window, with the desktop showing around it.
    compare:
      - text: Close the window and open it again
        why: The window most often opens at the same size again.
        good: false
      - text: Make the window fill the screen
        why: Good. One click, and the window fills the screen.
        good: true
  - title: Make the window fill the screen
    kind: do
    away: none
    only: [windows]
    text: At the top right of the window, between the line and the cross, click the square (1). The window fills the screen.
    image:
      src: media/shared/winmax/windows-fill.svg
      alt: 'A laptop with a small window on the desktop. 1: at the top right of the window, the square between the line and the cross is circled.'
    tip: The keyboard does the same. Hold down the Windows key and press the up arrow.
  - title: Bring back the old size
    kind: do
    away: none
    only: [windows]
    text: Where the square was, there are now two overlapping squares (1). Click them, and the window goes back to its old size.
    image:
      src: media/shared/winmax/windows-back.svg
      alt: 'A window filling the laptop screen. 1: at the top right, two overlapping squares between the line and the cross are circled.'
  - title: Make the window fill the screen
    kind: do
    away: none
    only: [mac]
    text: At the top left of the window, click the green button (1). The window fills the screen.
    image:
      src: media/shared/winmax/mac-fill.svg
      alt: 'A laptop with a small window on the desktop. 1: at the top left of the window, the green button is circled.'
    tip: The menu bar at the top and the Dock at the bottom hide. Move the pointer to the top or bottom of the screen to show them.
  - title: Bring back the old size
    kind: do
    away: none
    only: [mac]
    text: Move the pointer to the top of the screen to show the window's buttons. Click the green button again (1). The window goes back to its old size.
    image:
      src: media/shared/winmax/mac-back.svg
      alt: 'A window filling the laptop screen, with the menu bar and the pointer at the top. 1: at the top left of the window, the green button is circled.'
  - title: Make the window fill the screen
    kind: do
    away: none
    only: [chromebook]
    text: At the top right of the window, between the line and the cross, click the square (1). The window fills the screen.
    image:
      src: media/shared/winmax/chromebook-fill.svg
      alt: 'A laptop with a small window on the desktop and a dark bar at the bottom. 1: at the top right of the window, the square between the line and the cross is circled.'
    tip: Want the top of the window gone too? Press the full-screen key at the top of the keyboard (or F4). Press it again to bring everything back.
  - title: Bring back the old size
    kind: do
    away: none
    only: [chromebook]
    text: The button you clicked looks different now (1). Click it again, and the window goes back to its old size.
    image:
      src: media/shared/winmax/chromebook-back.svg
      alt: 'A window filling the laptop screen, with a dark bar at the bottom. 1: at the top right, the button between the line and the cross is circled.'
---
Want to see two windows side by side? [Here's how](lesson:106-side-by-side). Hid a window and can't find it? [Get it back](lesson:180-hide-window).
