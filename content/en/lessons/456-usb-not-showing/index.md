---
# Lesson: a USB stick doesn't show up on the computer. Plug it into another port, look in the files window, don't
#   format it, try another computer. Not learner text.
# Translated from the Lithuanian lesson. Why: a stick with photos or documents "disappears", and Windows even offers to
#   format it. People click "Format" and erase everything they wanted to open. Next door: 143 (copy a file to a stick),
#   125 (restart the computer), 53 (the files window).
# Facts (read 2026-12-28):
# - Kingston USB drive support (https://www.kingston.com/unitedkingdom/en/support/technical/products/dt106): if the computer
#   doesn't recognise the drive, "Plug the drive into a different USB port or another computer", "Restart your computer";
#   "insert the drive directly into the USB ports located on the computer", because ports on keyboards and some hubs "may
#   not supply sufficient power"; Windows asks to format a drive that works on a Mac because "Windows may not recognise
#   the MacOS Extended or Standard file system"; "Formatting will erase all of the data".
# - Dell (https://www.dell.com/support/kbdoc/en-ph/000149113, updated 2026-05-03): "disconnect the device, reboot and then
#   reconnect the device".
# - Windows: File Explorer (the yellow folder at the bottom) and This PC, as in lesson 53. The format window's Cancel
#   button is Windows' usual Cancel; the window's own text is not quoted.
# - Mac: Finder > Settings > Sidebar chooses which devices show in the sidebar, some of them under Locations
#   (https://support.apple.com/guide/mac-help/mchlp1039/mac, macOS 27). Apple's page does not name the "External disks"
#   box.
# Pictures: new wordless drawings in media/shared/usbshow/. No country facts.
id: 456-usb-not-showing
status: published
unverified: "nobody has seen the Windows format window or the Mac's \"External disks\" box on screen"
order: 725
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "4f27a3cd58cc", practice: "1e7494d7b1dd"}
title: The computer doesn't show the USB stick? Plug it into another port
summary: You plugged in a USB stick, but the computer doesn't show it? Another port often helps. And if Windows offers to format the stick, say no; formatting erases all its files.
minutes: 3
recipe: how-to
level: everyday
teaches: [usb-not-showing]
skills: {usb-not-showing: Find a USB stick the computer doesn't show}
uses: [usb-stick]
platforms: [windows, mac]
short:
  - Pull out the stick and plug it into another port; straight into the computer, not the keyboard.
  - Look in the files window; the stick will be on the left.
  - Windows offers to format the stick? Click **Cancel**; formatting erases all the files.
  - Still not there? Plug it into another computer.
steps:
  - title: What do you do?
    kind: read
    text: |
      You plugged in a stick with your photos, but the computer doesn't show it. What do you do?
    compare:
      - text: I decide the stick is broken and throw it away
        why: No. Often only the port is to blame, and the stick is fine.
        good: false
      - text: I plug it into another port
        why: Right. That's usually all it takes.
        good: true
  - title: Use another port
    kind: do
    away: none
    text: Pull out the stick (1) and plug it into another port on the computer (2). Wait a few seconds.
    image:
      src: media/shared/usbshow/port.svg
      alt: 'The side of a laptop, enlarged, with two ports. 1: a stick pulled out of the upper port, outlined. 2: the lower port, outlined, with an arrow pointing to it.'
    tip: Was the stick in the keyboard, or in a cable with several ports? Plug it straight into the computer. No luck? Restart the computer and plug the stick in again.
  - title: Look in the files window
    kind: do
    only: [windows]
    away: true
    text: At the bottom of the screen, click the yellow folder; “File Explorer” opens. On the left, click **This PC** (1). The stick will be among the drives (2).
    image:
      src: media/shared/usbshow/explorer.svg
      alt: 'A files window. 1: a line with a computer sign on the left, outlined. 2: on the right, under the computer’s disk, a line with a stick sign, outlined.'
      marked: [This PC]
    tip: The stick is often named after its maker, or by a letter such as E:.
  - title: Look in the Finder window
    kind: do
    only: [mac]
    away: true
    text: At the bottom of the screen, click the two-coloured face; “Finder” opens. The stick will be on the left, under **Locations** (1).
    image:
      src: media/shared/usbshow/finder.svg
      alt: 'A files window. 1: on the left, in the lower section, a line with a stick sign and an eject arrow, outlined.'
      marked: [Locations]
    tip: Not there? In the “Finder” menu at the top, choose “Settings”, then “Sidebar”, and tick “External disks”.
  - title: Windows offers to format? Say no
    kind: do
    only: [windows]
    away: true
    text: A window pops up offering to format the stick? Click **Cancel** (1). Formatting erases all the files on the stick.
    image:
      src: media/shared/usbshow/format.svg
      alt: 'A small window with two buttons at the bottom. 1: the right-hand grey button, outlined.'
      marked: [Cancel]
    tip: Did the stick work on a Mac? Windows may not be able to read it. Open it on the Mac and copy the files there.
  - title: Try another computer
    kind: do
    away: none
    text: Plug the stick into another computer (1). Does it show up there? Then the stick is fine; copy the files on that computer.
    image:
      src: media/shared/usbshow/other.svg
      alt: 'A stick and another laptop. An arrow shows where to plug it in. 1: the other computer’s port, outlined.'
    tip: Not there either, and the files matter? Don't format the stick; take it to a repair shop. Sometimes the files can be recovered.
---
The lesson [“Copy a file to a USB stick”](lesson:143-usb-stick) shows how to take the stick out safely.

How to restart the computer properly is shown in the lesson [“Restart the computer the right way”](lesson:125-restart-computer).
