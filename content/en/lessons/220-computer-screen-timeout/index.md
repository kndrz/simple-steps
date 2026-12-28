---
# Computer lesson: how long the screen stays on while you press nothing (Windows, Mac, Chromebook). Not learner text.
# Why: lesson 91 does it on a phone, and a computer screen goes dark while you read a recipe or fill in a form. No
# sign-in is needed. Lesson 111 (lock the computer) is next door, so the lesson reminds you to lock it when away.
# Sources (read 2026-12-26 and 2026-12-27):
# - Windows 11 (https://support.microsoft.com/en-us/windows/0d6a2b6b-2e87-4611-9980-ac9ea2175734): Settings › System ›
#   Power & battery › "Screen, sleep, & hibernate timeouts" › "Turn my screen off after" (plugged in and on battery).
#   The Lithuanian page words these unevenly, so the text doesn't name them: the line that starts with Power, the
#   section with a screen sign, the first menu.
# - Mac (https://support.apple.com/guide/mac-help/mh11784): Apple menu › System Settings › Lock Screen › "Turn display
#   off on battery when inactive", then "Turn display off on power adapter when inactive". The menu offers 1, 2, 3, 5,
#   10, 20 and 30 minutes and hours, so the example is 10 minutes (Windows has it too).
# - Chromebook (https://support.google.com/chromebook/answer/3420029, 2587994): Settings › System preferences ›
#   Power › "While inactive and on battery" › "Keep display on"; it offers no minutes (by default 8 minutes plugged
#   in, 6 on battery).
# A fork: use the words your language's Windows and ChromeOS show; the Mac words stay as a Mac shows them.
# Pictures: drawings without words (media/shared/computer-screen-off/).
id: 220-computer-screen-timeout
status: published
translatedFrom: {lang: lt, source: "51ae8210c997", practice: "868126656d1c"}
order: 461
group: device
reviewed: 2026-12-27
unverified: "No one has seen the Windows and Chromebook power settings or the Mac menu on a real computer"
title: Keep the computer screen on longer
summary: You're reading a recipe or filling in a form, and the screen keeps going dark? Give it more time in settings. It takes a minute.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-timeout-computer]
skills: {screen-timeout-computer: Give the computer screen more time before it goes dark}
platforms: [windows, mac, chromebook]
short:
  - The screen goes dark when you press nothing for a few minutes. You can make that time longer.
  - On Windows, click Start, Settings, System, Power, then choose a longer time in the section with a screen sign.
  - On a Mac, click the apple, System Settings, Lock Screen, and choose a longer time in the first menu.
  - On a Chromebook, click the time, Settings, System preferences, Power, then choose Keep display on.
  - When you step away from the computer, still lock it.
steps:
  - title: Why does the screen go dark?
    kind: read
    text: You're reading a recipe on the screen, and it keeps going dark. What do you do?
    compare:
      - text: Make the time before the screen goes dark longer, in settings
        why: That's it. The screen waits longer, and it still goes dark when you step away.
        good: true
      - text: Move the mouse every minute
        why: It works, but it's tiring. Change the setting once instead.
        good: false
      - text: Turn the computer off and on again
        why: That won't help. In a few minutes, the screen goes dark again.
        good: false
  - title: Give it more time
    kind: do
    only: [windows]
    away: true
    text: Click Start, then Settings. On the left, click System, then on the right the line that starts with Power. Open the section with a screen sign (1) and in the first menu choose, for example, 10 minutes (2).
    image:
      src: media/shared/computer-screen-off/screen-off-windows.svg
      alt: 'Power settings. 1: the open section with a screen sign at the top outlined. 2: below it, in the first line, a menu outlined.'
    tip: The screen time is set twice, for when the computer is charging and for when it runs on battery. Change both.
  - title: Give it more time
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple, then System Settings. On the left, click **Lock Screen** (1). In the first menu (2), choose, for example, 10 minutes.
    image:
      src: media/shared/computer-screen-off/screen-off-mac.svg
      alt: 'A settings window. 1: the line with a padlock sign on the left outlined. 2: on the right, in the first line, a menu with two arrows outlined.'
      marked: [Lock Screen]
    tip: The first menu is for when the Mac runs on battery, the second for when it's plugged in.
  - title: Keep the display on
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, click the time, then Settings. On the left, click System preferences, then Power on the right. Next to **While inactive and on battery** (1), choose **Keep display on** (2).
    image:
      src: media/shared/computer-screen-off/screen-off-chromebook.svg
      alt: 'A settings window. 1: on the right, the line with a battery sign and its menu outlined. 2: in the menu that opens, the last choice outlined.'
      marked: [While inactive and on battery, Keep display on]
    tip: A Chromebook offers no minutes. The screen stays on while the laptop is open, so lock it yourself when you step away.
---
Stepping away from the computer? Lock it: [Lock the computer when you step away](lesson:111-lock-computer) shows how. On a phone, [Keep the screen on while you read](lesson:91-screen-timeout) does the same.
