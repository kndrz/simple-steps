---
id: 108-warm-screen
status: published
order: 348
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "41b6a0309ab9", practice: "9851626c9edd"}
unverified: "Nobody has checked where each device keeps its night screen setting on a real device"
title: Make your screen warmer in the evening
summary: Screen too bright in the evening? Turn on warmer colours, and they come on by themselves at a set time.
minutes: 3
recipe: how-to
level: everyday
teaches: [warm-screen]
skills: {warm-screen: Turn on warmer screen colours in the evening}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Your phone or computer has a night mode that makes the screen more yellow in the evening.
  - Turn it on and set the time, for example from 22:00 to 7:00.
  - From then on, it turns itself on and off.
  - Only the colours get warmer. Everything works as before.
steps:
  - title: What's easier on the eyes in the evening?
    kind: read
    text: |
      You're reading on your phone in the evening, and the screen is glaring.
    compare:
      - text: Turn the brightness all the way down
        why: The letters get hard to read.
        good: false
      - text: Switch it by hand every evening
        why: It's easy to forget.
        good: false
      - text: Turn on warm colours on a schedule
        why: That works. The screen warms up by itself in the evening and goes back in the morning.
        good: true
  - title: Turn on Night Light
    kind: do
    only: [android]
    away: true
    text: Swipe down twice from the top of the screen. Press the tile with the moon (1). Press and hold it, then set the time (2).
    image:
      src: media/shared/warm/warm-android.svg
      alt: 'Two phones. 1: among the tiles, the tile with the moon, outlined. 2: on the next screen, the switch and the time from 22:00 to 7:00, outlined.'
    tip: On a Samsung, swipe down from the top-right corner; the tile has an eye on it. Can't find it? Swipe the tiles to the left.
  - title: Turn on Night Shift
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**, then **Display & Brightness**. Choose **Night Shift** (1). Turn on **Scheduled** and set the time (2).
    image:
      src: media/shared/warm/warm-iphone.svg
      alt: 'Two phones. 1: the row with the moon in a list, outlined. 2: on the next screen, the switch and the time from 22:00 to 7:00, outlined.'
      marked: [Night Shift, Scheduled]
      unmarked: {Settings: earlier, Display & Brightness: earlier}
    tip: Want your own times, not sunset to sunrise? Choose a custom schedule.
  - title: Turn on Night light
    kind: do
    only: [windows]
    away: true
    text: Press the Windows key and I together. Open the system section, then the display one. Choose the row with the moon (1). Turn on the schedule and set the time (2).
    image:
      src: media/shared/warm/warm-computer.svg
      alt: 'A settings window. 1: the row with the moon, outlined. 2: the switch and the time from 22:00 to 7:00, outlined.'
  - title: Turn on Night Shift
    kind: do
    only: [mac]
    away: true
    text: Open **System Settings**, then **Displays**. At the bottom, press **Night Shift** (1). In **Schedule**, choose **Custom** and set the times (2).
    image:
      src: media/shared/warm/warm-mac.svg
      alt: 'A settings window. 1: the button with the moon at the bottom, outlined. 2: in the window that opens, the pop-up menu and the time from 22:00 to 7:00, outlined.'
      marked: [Night Shift, Schedule]
      unmarked: {System Settings: earlier, Displays: earlier, Custom: later}
  - title: Turn on Night Light
    kind: do
    only: [chromebook]
    away: true
    text: At the bottom right, press the clock, then the cogwheel. Open the device section, then the displays one. Turn on Night Light (1). Under the schedule, choose a custom time and set it (2).
    image:
      src: media/shared/warm/warm-chromebook.svg
      alt: 'A settings window. 1: the switch in the row with the moon, outlined. 2: the choice list and the time from 22:00 to 7:00, outlined.'
---
Too yellow? In the same window, use the slider to choose how warm the colours get.
