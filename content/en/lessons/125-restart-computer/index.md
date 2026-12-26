---
id: 125-restart-computer
status: published
order: 365
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "00e656d5d92e", practice: "1f5de99ea01c"}
unverified: "The Windows Restart row is not on Microsoft's help page; no one has seen it on a real screen"
title: Restart the computer the right way
summary: Computer slow or acting strange? Restart it from the menu, not by holding the power button.
minutes: 3
recipe: how-to
level: everyday
teaches: [restart-computer]
skills: {restart-computer: Restart the computer}
platforms: [windows, mac, chromebook]
short:
  - First save what you're writing.
  - "Windows: Start, the power sign, **Restart**."
  - "Mac: the apple at the top left, then **Restart**."
  - "Chromebook: the time at the bottom right, the power sign, **Restart**."
  - Hold the power button only when nothing else works.
steps:
  - title: The computer has been slow all day
    kind: read
    text: |
      Programs open slowly, the sound is gone, the printer won't print.
    compare:
      - text: Hold the power button until it goes off
        why: Unsaved work may be lost. That's only a last resort.
        good: false
      - text: Put up with it until evening
        why: No need. A restart takes a few minutes.
        good: false
      - text: Restart from the menu
        why: That works. The computer closes everything properly by itself.
        good: true
  - title: Restart
    kind: do
    only: [windows]
    away: true
    text: Save what you're writing. Press the Windows key, then the power sign at the bottom right (1), then **Restart** (2).
    image:
      src: media/shared/restart/restart-windows.svg
      alt: 'The Start menu open. 1: the power sign at the bottom right outlined. 2: the last line of the menu that popped up, outlined.'
      marked: [Restart]
    tip: After a few minutes, open this website again. The lesson waits where you left it.
  - title: Restart
    kind: do
    only: [mac]
    away: true
    text: Save what you're writing. At the top left, press the apple (1), then **Restart** (2), and confirm.
    image:
      src: media/shared/restart/restart-mac.svg
      alt: 'The menu bar at the top. 1: the apple sign on the left outlined. 2: one line of the menu that opened, outlined.'
      marked: [Restart]
    tip: After a few minutes, open this website again. The lesson waits where you left it.
  - title: Restart
    kind: do
    only: [chromebook]
    away: true
    text: Save what you're writing. At the bottom right, click the time, then the power sign (1), then **Restart** (2). Once it's on, sign in again.
    image:
      src: media/shared/restart/restart-chromebook.svg
      alt: 'The quick settings panel open. 1: the power sign at the top right outlined. 2: a line of the menu that popped up, outlined.'
      marked: [Restart]
    tip: After a few minutes, open this website again. The lesson waits where you left it.
---
Computer not responding at all, not even the mouse? Then hold the power button for about 10 seconds until it goes off, and turn it on again. One program stuck while the rest works? Lesson 120 is enough.
