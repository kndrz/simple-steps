---
# Computer lesson: the screen suddenly turned black with bright text, grey, or like a negative; turn off the contrast
#   theme and color filters (Windows), invert and color filters (Mac), color inversion and color correction
#   (Chromebook). Not learner text.
# Why: a contrast theme comes on from a key combination that is easy to press by mistake, and the computer looks
#   broken. The phone twin is lesson 395.
# Facts (read 2026-12-28):
# - Microsoft Support on contrast themes: "Settings" > "Accessibility" > "Contrast themes"; the "Contrast themes" list
#   > "None" > "Apply"; left Alt + left Shift + Print Screen turns a contrast theme on or off quickly.
# - Microsoft Support "Use color filters in Windows": "Settings" > "Accessibility" > "Color filters", the "Color
#   filters" switch. Keyboard shortcuts list: Windows logo key + Ctrl + C turns color filters on or off, if allowed in
#   Settings.
# - Apple Mac User Guide unac089: "System Settings" > "Accessibility" > "Display": "Invert colors", "Color filters",
#   "Increase contrast".
# - Chromebook Help 177893: "Settings" > "Accessibility" > "Display and magnification": "Color inversion", "Color
#   correction".
# Pictures: wordless drawings (media/shared/pccolours/).
id: 436-computer-colours
status: published
unverified: "the Mac and Chromebook settings screens are drawn from the help pages; the order of their lines may differ on a real screen"
translatedFrom: {lang: lt, source: "77ec8d70a46e", practice: "1eed193cecf7"}
order: 705
group: device
reviewed: 2026-12-28
title: The computer screen is black, grey or like a negative? Bring the colours back
summary: The screen suddenly turned black with bright letters, grey, or like a negative? The computer isn't broken. A colour setting came on. You'll find it and turn it off.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-colours]
uses: [mouse-touchpad]
skills: {computer-colours: Bring back the usual colours of a computer screen}
platforms: [windows, mac, chromebook]
short:
  - The computer isn't broken. A colour setting came on, and you can turn it off.
  - Windows screen black with bright letters? Hold the left Alt and the left Shift, then press Print Screen.
  - Windows screen grey or like a negative? “Settings” › “Accessibility” › “Color filters”, and turn off the switch.
  - On a Mac, open “System Settings” › “Accessibility” › “Display”. Turn off “Invert colors” and “Color filters”.
  - On a Chromebook, open “Settings” › “Accessibility” › “Display and magnification”. Turn off colour inversion and colour correction.
steps:
  - title: What it looks like
    kind: read
    text: The screen can suddenly turn black with yellow and white letters, grey, or like a negative, where white turns black. These settings are for people who see better that way. If you don't need them, turn them off.
    image:
      src: media/shared/pccolours/seen.svg
      alt: 'Two laptops. Left: a black screen, a window with a white edge, and yellow, white and cyan lines. Right: the usual desktop, only in shades of grey.'
  - title: Black with bright letters
    kind: do
    away: true
    only: [windows]
    text: This is a contrast theme. Hold down the left Alt (1) and the left Shift (2), then press Print Screen (3). Shift often shows an arrow up, and Print Screen often says PrtSc.
    image:
      src: media/shared/pccolours/windows-keys.svg
      alt: 'A keyboard. 1: in the bottom row, left of the space bar, Alt is ringed. 2: at the left edge, one row up, the key with an arrow up is ringed. 3: in the top row on the right, PrtSc is ringed.'
    tip: The keys didn't help? Open “Settings” › “Accessibility” › “Contrast themes”. In the “Contrast themes” list, choose “None” and click “Apply”.
  - title: A grey screen or a negative
    kind: do
    away: true
    only: [windows]
    text: This is a colour filter. Open “Settings” and click **Accessibility** on the left (1), then “Color filters”. Turn off the **Color filters** switch (2).
    image:
      src: media/shared/pccolours/windows-filters.svg
      alt: 'A Settings window. 1: in the list on the left, the line with a person sign is ringed. 2: at the top right, a line with a switch that is on is ringed, with a list of round choices below it.'
      marked: [Accessibility, Color filters]
    tip: The colours changed when you pressed the Windows key, Ctrl and C? Press them again, and the filter turns off.
  - title: Inverted or grey colours
    kind: do
    away: true
    only: [mac]
    text: Open “System Settings” and click **Accessibility** on the left (1), then “Display”. Turn off **Invert colors** and **Color filters** (2).
    image:
      src: media/shared/pccolours/mac.svg
      alt: 'A settings window. 1: in the list on the left, the blue highlighted line is ringed. 2: on the right, two lines with switches that are on are ringed.'
      marked: [Accessibility, Invert colors, Color filters]
    tip: Letters and edges became very sharp and dark? Turn off “Increase contrast” in the same place.
  - title: Inverted or grey colours
    kind: do
    away: true
    only: [chromebook]
    text: Click the time at the bottom right, then the settings sign. Click **Accessibility** on the left (1), then “Display and magnification”. Turn off **Color inversion** and **Color correction** (2).
    image:
      src: media/shared/pccolours/chromebook.svg
      alt: 'A settings window. 1: in the list on the left, the highlighted line with a person sign is ringed. 2: on the right, the top two lines with switches that are on are ringed.'
      marked: [Accessibility, Color inversion, Color correction]
---
The same happened on your phone? [Here's how to bring the colours back](lesson:395-screen-colours).
