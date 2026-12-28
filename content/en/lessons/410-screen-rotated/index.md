---
# Computer lesson: the picture turned on its side or upside down: change the display orientation back (Windows) or
#   turn it back with keys (Chromebook). Not learner text.
# Why: a key combination or a setting turns the picture, the mouse moves the wrong way, and the screen seems broken.
# Facts (read 2026-12-28):
# - Microsoft Support, "Change screen orientation" (read in Lithuanian): Start > Settings > System > Display, "in the
#   drop-down list next to Display orientation", choose an orientation. The option names (Landscape) and the question
#   whether to keep the changes weren't checked on a real screen (see unverified); if you don't confirm, Windows goes
#   back to the old display settings after a few seconds.
# - Chromebook keyboard shortcuts 183101: "Rotate screen 90 degrees" is Ctrl + Shift + Refresh.
# Pictures: wordless drawings (media/shared/rotated/).
id: 410-screen-rotated
status: published
unverified: "the Windows orientation options and the question whether to keep the changes weren't checked on a real screen; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "53d8e3dce1a5", practice: "e77b6dd9e64a"}
order: 679
group: device
reviewed: 2026-12-28
title: The computer picture turned on its side? Turn it back
summary: The picture lies on its side or upside down, and the mouse goes the wrong way? The screen is fine. Only the orientation changed, and you'll put it back in a minute.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-rotated]
uses: [mouse-touchpad]
skills: {screen-rotated: Turn a rotated computer picture back}
platforms: [windows, chromebook]
short:
  - Your computer isn't broken. The orientation changed, usually after a key combination pressed by accident.
  - On Windows, go to “Start” › “Settings” › “System” › “Display”. Next to “Display orientation”, choose “Landscape” and agree to keep it.
  - On a Chromebook, hold Ctrl and Shift and press the refresh key until the picture stands upright.
steps:
  - title: What it looks like
    kind: read
    text: The picture suddenly lies on its side or turns upside down, and the mouse moves the wrong way. The screen is fine. Only the orientation of the picture changed. It usually happens after a key combination pressed by accident.
    image:
      src: media/shared/rotated/sideways.svg
      alt: 'A laptop whose picture is turned on its side: the taskbar runs down the left edge, and the window lies crosswise.'
  - title: Change the orientation back
    kind: do
    away: true
    only: [windows]
    text: Click “Start” › “Settings” › “System” › “Display”. Click the box next to **Display orientation** (1) and choose the first line, “Landscape” (2). The computer asks whether to keep the changes. Agree, or the picture turns back after a few seconds.
    image:
      src: media/shared/rotated/windows.svg
      alt: 'A laptop showing the display settings. 1: on the third line, a box with a down arrow is ringed. 2: in the list that opened below it, the first line is ringed.'
      marked: [Display orientation]
    tip: Hard to use the mouse? Press the Windows key and I to open Settings.
  - title: Turn it back with keys
    kind: do
    away: true
    only: [chromebook]
    text: Hold down Ctrl (1) and Shift (2) and press the refresh key, the round arrow in the top row (3). The picture turns a quarter. Keep pressing until it stands upright.
    image:
      src: media/shared/rotated/chromebook.svg
      alt: 'A keyboard. 1: the Ctrl key at the bottom left is ringed. 2: the Shift key above it is ringed. 3: in the top row, a key with a round arrow is ringed.'
    tip: The computer asks whether you really want to turn the picture? Agree.
---
The phone picture turned? That's another setting: [screen rotation](lesson:93-rotation-lock).
