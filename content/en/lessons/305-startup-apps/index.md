---
# Device lesson: turn off programs that start together with the computer. Not learner text.
# Translated from the Lithuanian lesson. Why: an old laptop crawls for minutes because chat, music, photo and update
# programs start with it. Turned off, they aren't deleted; they just don't start by themselves.
# Words: Windows, Microsoft's help "Configure startup applications in Windows": Settings › Apps › Startup, a switch
# (On / Off); the first step is lesson 176's. Mac, Apple's guide "Open items automatically when you log in on Mac":
# System Settings › General › Login Items & Extensions, select the program, the minus button under the list (older
# Macs: Login Items). Chromebooks have no such programs. Next door: 176 (remove a program), 211 (disk space),
# 300 (Windows Security). The pictures are wordless drawings (media/shared/startup/); the first is lesson 176's.
id: 305-startup-apps
status: published
order: 574
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "fb75909ffa0f", practice: "0152541324b7"}
unverified: "The Windows words come from Microsoft's help page and the Mac words from Apple's guide; nobody has seen the screens on a real computer"
title: The computer takes ages to start? Turn off programs that start by themselves
summary: When you switch the computer on, chat, music and update programs start with it, and everything is slow. Turn off the ones you don't need; nothing gets deleted.
minutes: 4
recipe: how-to
level: confident
teaches: [startup-apps]
skills: {startup-apps: Turn off programs that start with the computer}
platforms: [windows, mac]
short:
  - On a Windows computer, open **Settings**, then **Apps** and **Startup**. Turn off the switches of programs you don't need.
  - On a Mac, open System Settings, then **General** and **Login Items & Extensions**. Select a program and click the minus.
  - The programs won't be deleted; they just won't start by themselves.
  - Not sure what a program is for? Leave it.
steps:
  - title: Why the computer is slow
    kind: read
    text: |
      Many programs start together with the computer: chat, music, photos, updates. Until they're running, everything is slow. What do you do?
    compare:
      - text: Buy a new computer
        why: Not always needed. Often turning off a few programs is enough.
        good: false
      - text: Turn off programs that start by themselves
        why: That works. They won't be deleted; they just won't start when you switch the computer on.
        good: true
  - title: Open the settings
    kind: do
    only: [windows]
    away: true
    text: At the bottom of the screen, click the Windows sign (1). In the window that opens, click the cogwheel, **Settings** (2).
    image:
      src: media/shared/programs/settings-windows.svg
      alt: 'A computer screen. 1: at the bottom, a sign made of four blue squares, outlined. 2: in the window that opened, a cogwheel, outlined.'
      marked: [Settings]
    tip: No cogwheel? In the same window, type “Settings” and press Enter.
  - title: Open the startup list
    kind: do
    only: [windows]
    away: true
    text: On the left of the window, click **Apps** (1), then **Startup** on the right (2).
    image:
      src: media/shared/startup/apps-windows.svg
      alt: 'The settings window. 1: on the left, the line with four small squares, outlined. 2: on the right, the bottom line with a screen sign, outlined.'
      marked: [Apps, Startup]
    tip: Can't see the “Startup” line? Scroll down the list.
  - title: Turn off the ones you don't need
    kind: do
    only: [windows]
    away: true
    text: Next to a program you don't need at start, click the switch (1) to turn it off. Do the same for every program you don't need.
    image:
      src: media/shared/startup/switch-windows.svg
      alt: 'A list of programs, each with a blue switch that is on. 1: the switch on the second line, outlined.'
    tip: Not sure what a program is for? Leave it on.
  - title: Open the settings
    kind: do
    only: [mac]
    away: true
    text: At the top left, click the apple, then System Settings. On the left, click **General** (1), then **Login Items & Extensions** on the right (2).
    image:
      src: media/shared/startup/items-mac.svg
      alt: 'The settings window. 1: on the left, the line with a cogwheel, outlined. 2: on the right, the fifth line from the top, with a screen sign, outlined.'
      marked: [General, Login Items & Extensions]
    tip: Can't see the line? Scroll down the list. On an older Mac, it's called “Login Items”.
  - title: Take out the ones you don't need
    kind: do
    only: [mac]
    away: true
    text: In the list, click a program you don't need at start (1). Under the list, click the minus (2). Do the same for every program you don't need.
    image:
      src: media/shared/startup/remove-mac.svg
      alt: 'The settings window. 1: in the list of programs, the second line, selected, outlined. 2: under the list, a button with a minus, outlined.'
    tip: Not sure what a program is for? Leave it in the list.
---
You'll notice the difference the next time you switch the computer on. The programs aren't deleted: you can open them as always.

The computer is still slow? It may be short of disk space, as [“Free up space on your computer”](lesson:211-computer-space) shows. Don't need a program at all? You can remove it, as [“Remove a program you don't need from the computer”](lesson:176-remove-program) shows.
