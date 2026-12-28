---
# Computer lesson: you downloaded a program, and the computer won't open it and warns you (Windows: the blue
#   "Microsoft Defender SmartScreen" window; Mac: Apple can't check the app). Don't open it; bin the file. Not learner
#   text.
# Why: scammers "warn" in advance that the computer won't open the program, and teach people to get round the
#   warning. Neighbours: 452 (blocked download), 300 (Windows Security), 04 (scams).
# Facts (read 2026-12-28):
# - Windows: "Windows protected your PC – Microsoft Defender SmartScreen prevented an unrecognized app from starting.
#   Running this app might put your PC at risk."; after "More info", "Run anyway" appears (UW–Madison KB 144696).
#   At first the window has one button at the bottom right ("Don't run"). The lesson describes the window and
#   doesn't name the button, as the Lithuanian version found no source for the words.
# - Mac (Apple 102445): Apple cannot check the app for malicious software; the choices are "Move to Trash" or "Done";
#   open it anyway only if you're sure (System Settings › Privacy & Security › "Open Anyway").
# Pictures: drawings with no words (media/shared/unsafeapp/).
id: 462-unknown-program
status: published
unverified: "the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "73d5bdf736c9", practice: "ab6dcd07bb08"}
order: 731
group: safe
reviewed: 2026-12-28
title: The computer won't run a program? Don't run it
summary: You downloaded a program, and the computer won't open it and warns you? It's protecting you, because it doesn't know this program. Don't open it.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [unknown-program]
uses: [download-warning]
skills: {unknown-program: Leave closed a program the computer doesn't know}
platforms: [windows, mac]
short:
  - You downloaded a program, and the computer won't open it and warns you? It doesn't know this program and won't let it run.
  - Don't get round it. On Windows, click the button at the bottom right of the window. On a Mac, click “Move to Trash”.
  - A page or an email teaches you how to get round the warning? That's what scammers do.
  - Really need the program? Download it from the Microsoft Store, the App Store or the developer's own website.
steps:
  - title: What it looks like
    kind: read
    only: [windows]
    text: You opened a program you downloaded, and a blue window appears instead (1). It says Windows protected your PC, because it doesn't recognise the program.
    image:
      src: media/shared/unsafeapp/windows-seen.svg
      alt: 'A computer screen. 1: a large blue window is circled, with a heading, a few lines, an underlined link and one button at the bottom right.'
  - title: What it looks like
    kind: read
    only: [mac]
    text: You opened a program you downloaded, and a box with a warning sign appears instead (1). It says Apple can't check the program for malicious software.
    image:
      src: media/shared/unsafeapp/mac-seen.svg
      alt: "A Mac screen. 1: a box is circled, with the program's icon and a yellow triangle, a few lines and two buttons at the bottom."
  - title: What do you do?
    kind: read
    text: You downloaded a free program from an unknown page, and the computer won't open it.
    compare:
      - text: Look for a way to run it anyway
        why: That's what scammers teach. Such a program can steal passwords or lock your files.
        good: false
      - text: Don't open it, and bin the file
        why: Right. The computer protected you, and you lose nothing without the program.
        good: true
  - title: Close the window
    kind: do
    away: true
    only: [windows]
    text: Click the only button at the bottom right of the window (1). The window closes, and the program doesn't run.
    image:
      src: media/shared/unsafeapp/windows-close.svg
      alt: 'The same blue window. 1: a button with a white border at the bottom right is circled.'
    tip: The file is still in the Downloads folder. You can delete it. Don't click the underlined line. It leads to a button that runs the program anyway.
  - title: Bin the program
    kind: do
    away: true
    only: [mac]
    text: Click **Move to Trash** (1). The program goes to the Bin and doesn't run.
    image:
      src: media/shared/unsafeapp/mac-trash.svg
      alt: 'The same box. 1: a grey button at the bottom left is circled.'
      marked: [Move to Trash]
    tip: Really need the program? Download it from the App Store or the developer's own website.
---
The browser does the same: [Chrome blocked a dangerous file?](lesson:452-dangerous-download) If someone phones and asks you to install a program that will “fix” your computer, [that's a scam](lesson:04-scams).
