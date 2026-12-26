---
# Computer lesson: copy a file to a USB stick and take it out safely. Not learner text.
# Why: print shops, offices and relatives still take files on a stick, and pulling it out mid-copy can spoil the file.
# Lessons 122 (folders), 53 (downloads) and 118 (photos by cable) are next door.
# Sources (read 2026-12-26): Windows, the "Safely Remove Hardware and Eject Media" sign, "Eject <device>", the "Safe to
# remove" message (Microsoft 4051300); in File Explorer, right-click the drive › Eject. Mac, the eject sign by the stick
# in the Finder sidebar; Chromebook, the Files app, the eject sign by the stick. Nobody saw the screens, so unverified.
# Drawings without words (media/shared/usb/).
id: 143-usb-stick
status: published
order: 383
group: device
reviewed: 2026-12-26
unverified: "Eject, Copy, Paste and Files come only from Microsoft's and Google's help; Format and Paste Item were found nowhere; nobody saw the real screens"
translatedFrom: {lang: lt, source: "a44a28c9da63", practice: "e15a473aa333"}
title: Copy a file to a USB stick
summary: A print shop or an office wants the file on a stick? Drag it onto the stick, and eject it before you pull it out.
minutes: 4
recipe: how-to
level: everyday
teaches: [usb-stick]
skills: {usb-stick: Copy a file to a USB stick and take it out safely}
platforms: [windows, mac, chromebook]
short:
  - Put the stick in and open your files app; the stick is on the left.
  - Drag the file onto the stick.
  - Before pulling it out, click the eject sign by the stick (Windows, right-click it and choose “Eject”).
  - Found a stick that isn't yours? Don't put it in your computer.
steps:
  - title: A stick is not a cable
    kind: read
    text: |
      Writing a file to a stick takes a few seconds. Pull it out too early and the file may be spoiled.
    compare:
      - text: Pull it out right after copying
        why: Risky. The file may not be fully written.
        good: false
      - text: Eject first, then pull it out
        why: Good. The computer finishes writing and tells you when it's safe.
        good: true
  - title: Drag the file
    kind: do
    only: [windows]
    away: true
    text: Put the stick in. Press the Windows key and “E” together; the stick appears on the left (1). Open the folder with the file (often Downloads) and drag the file (2) onto the stick.
    image:
      src: media/shared/usb/usb-copy-windows.svg
      alt: 'A files window. 1: on the left, the line with a stick sign is outlined. 2: on the right, a file is outlined, with a line from it to the stick.'
    tip: The stick doesn’t fit? Plugs are wide (USB-A) or small ovals (USB-C); you may need an adapter. Hard to drag? Click the file, then hold Ctrl and press C. Open the stick, hold Ctrl and press V.
  - title: Drag the file
    kind: do
    only: [mac]
    away: true
    text: Put the stick in and open Finder (the first icon in the Dock at the bottom); the stick appears on the left (1). Open the folder with the file (often Downloads) and drag the file (2) onto the stick.
    image:
      src: media/shared/usb/usb-copy-mac.svg
      alt: 'A files window. 1: on the left, the line with a stick sign is outlined. 2: on the right, a file is outlined, with a line from it to the stick.'
    tip: The stick doesn’t fit? Plugs are wide (USB-A) or small ovals (USB-C); you may need an adapter. Hard to drag? Click the file with two fingers, “Copy”. Open the stick, click an empty spot with two fingers, “Paste Item”.
  - title: Drag the file
    kind: do
    only: [chromebook]
    away: true
    text: Put the stick in and open the Files app; the stick appears on the left (1). Open the folder with the file (often Downloads) and drag the file (2) onto the stick.
    image:
      src: media/shared/usb/usb-copy-chromebook.svg
      alt: 'A files window. 1: on the left, the line with a stick sign is outlined. 2: on the right, a file is outlined, with a line from it to the stick.'
    tip: The stick doesn’t fit? Plugs are wide (USB-A) or small ovals (USB-C); you may need an adapter. Hard to drag? Right-click or two-finger click the file, “Copy”. Open the stick, click an empty spot the same way, “Paste”.
  - title: Eject and pull it out
    kind: do
    only: [windows]
    away: true
    text: Right-click the stick's line on the left (1) and choose **Eject** (2). When the stick disappears from the list, pull it out.
    image:
      src: media/shared/usb/usb-eject-windows.svg
      alt: 'A files window. 1: on the left, the stick line is outlined. 2: in the menu that pops up, the Eject line is outlined.'
      marked: [Eject]
    tip: Don't click “Format”; it would wipe the stick. It says the device is in use? Close any file opened from the stick and try again.
  - title: Eject and pull it out
    kind: do
    only: [mac]
    away: true
    text: On the left, by the stick, click the eject sign (1). When the stick disappears from the list, pull it out.
    image:
      src: media/shared/usb/usb-eject-mac.svg
      alt: 'A files window. 1: on the left, by the stick line, a sign is outlined: a triangle over a line.'
    tip: It says the device is in use? Close any file opened from the stick and try again.
  - title: Eject and pull it out
    kind: do
    only: [chromebook]
    away: true
    text: On the left, by the stick, click the eject sign (1). When the stick disappears from the list, pull it out.
    image:
      src: media/shared/usb/usb-eject-chromebook.svg
      alt: 'A files window. 1: on the left, by the stick line, a sign is outlined: a triangle over a line.'
    tip: It says the device is in use? Close any file opened from the stick and try again.
---
Don't put a stick you found in the street or at work into your computer; that's one way viruses spread.
