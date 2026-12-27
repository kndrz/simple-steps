---
# Computer lesson: a file opens in the wrong program; choose the right one once. Not learner text.
# Translated from the Lithuanian lesson. Why: a downloaded photo opens in a paint program, a PDF somewhere you don't
# want, and people hunt for the program every time. You can tell the computer once what opens such files.
# Facts (read 2026-12-27): Apple's help (mh35597): "Control-click the file, choose Open With"; for all files of the
# kind: "File > Get Info" or "Control-click… Get Info", the arrow next to "Open with", the app, "Change All".
# Microsoft's help on default apps gives only the Settings route; the right-click words ("Open with", "Choose another
# app", "Always") are not in it.
# Next door: 53 (a downloaded file), 237 (install a program safely), 243 (a file from an email).
# Pictures: wordless drawings (media/shared/openwith/): the Windows menu, the Windows list of programs, the Mac menu,
# the Mac Info window.
id: 321-open-with
status: published
order: 590
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "c28e1866665f", practice: "204b569679f8"}
unverified: "The Windows words “Open with”, “Choose another app” and “Always” aren't in Microsoft's help; the Mac words come from Apple's help"
title: A file opens in the wrong program? Choose the right one
summary: A photo opens in a paint program, and a PDF not where you'd like? Tell the computer the right program once.
minutes: 3
recipe: how-to
level: everyday
teaches: [open-with]
uses: [mouse-touchpad]
skills: {open-with: Choose which program opens a file}
platforms: [windows, mac]
short:
  - A file opens in the wrong program? You can change it once, for good.
  - On a Windows computer, right-click the file and choose **Open with**, then **Choose another app**.
  - Choose the program and click **Always**.
  - On a Mac, hold down Control, click the file and choose **Get Info**.
  - Under **Open with**, choose the program and click **Change All**.
steps:
  - title: Why a file opens in the wrong place
    kind: read
    text: A computer opens files of the same kind with the same program. A photo opens in a paint program when you only want to look at it? You can change that.
    compare:
      - text: Open the program each time and look for the file there
        why: Possible, but slow. And you'll have to do it every time.
        good: false
      - text: Tell the computer the right program once
        why: Good. After that, files like this open where you want.
        good: true
  - title: Open the list of programs
    kind: do
    only: [windows]
    away: true
    text: Right-click the file (1). Choose **Open with** (2), then **Choose another app** (3).
    image:
      src: media/shared/openwith/win-menu.svg
      alt: 'A file window. 1: a file with a picture sign is marked. Next to it, a menu; 2: its second line is marked. Further right, another list; 3: its last line is marked.'
      marked: [Open with, Choose another app]
  - title: Choose the program for good
    kind: do
    only: [windows]
    away: true
    text: Click the program you want (1), then **Always** (2). From now on, files like this open in it.
    image:
      src: media/shared/openwith/win-choose.svg
      alt: 'A window with a list of programs. 1: the second program is marked. 2: at the bottom, the left one of two keys is marked.'
      marked: [Always]
  - title: Open the file's info
    kind: do
    only: [mac]
    away: true
    text: Hold down Control and click the file (1). In the menu, choose **Get Info** (2).
    image:
      src: media/shared/openwith/mac-menu.svg
      alt: 'A file window. 1: a file with a picture sign is marked. Next to it, a menu; 2: its fourth line is marked.'
      marked: [Get Info]
  - title: Choose the program for all files like this
    kind: do
    only: [mac]
    away: true
    text: Click the arrow next to **Open with** (1). Choose the program in the list (2), then click **Change All** (3) and confirm.
    image:
      src: media/shared/openwith/mac-info.svg
      alt: 'The Info window of the file. 1: the arrow next to a section is marked. 2: a list with a program sign is marked. 3: a key at the bottom is marked.'
      marked: [Open with, Change All]
---
Want another program to open it just this once? In the Windows list of programs, click the key next to **Always** instead. On a Mac, hold down Control, click the file and choose **Open With**.

The program you need isn't in the list? You'll have to install it. To do that safely, see [“Install a program on your computer safely”](lesson:237-install-program). Can't find the file itself? See [“Find a downloaded file”](lesson:53-find-download).
