---
# Computer lesson: the laptop touchpad stopped working: switch it back on with a key or in Windows Settings. Not
#   learner text.
# Why: a key with a touchpad sign or a setting switches the touchpad off, the pointer no longer moves, and the computer
#   seems broken or frozen.
# Facts (read 2026-12-28):
# - Microsoft Support, touchpad gestures (read in Lithuanian): Start > Settings > Bluetooth & devices > Touchpad. The
#   page doesn't give the name of the switch (see unverified).
# - The key with a touchpad sign, and whether it needs Fn, depend on the maker; not every computer has one (see
#   unverified).
# Pictures: wordless drawings (media/shared/touchpadoff/).
id: 419-touchpad-off
status: published
unverified: "the touchpad key differs from maker to maker; the name of the Windows switch wasn't checked on a real screen; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "230b0338130f", practice: "8b8aa9a7027d"}
order: 688
group: device
reviewed: 2026-12-28
title: The touchpad stopped working? Switch it back on
summary: You move your finger, and the pointer stays put? Usually the touchpad is only switched off, with one key or in the settings. You'll switch it back on in a minute.
minutes: 3
recipe: how-to
level: everyday
teaches: [touchpad-on]
uses: [mouse-touchpad]
skills: {touchpad-on: Switch a touchpad back on}
platforms: [windows]
short:
  - The pointer doesn't move when you slide your finger? Usually the touchpad is only switched off.
  - In the top row of keys, press the key with a touchpad sign. Didn't help? Hold Fn and press it again.
  - Or press the Windows key and I, open “Bluetooth & devices” › “Touchpad” and turn on the switch at the top.
steps:
  - title: What it looks like
    kind: read
    text: You slide your finger across the touchpad, and the pointer on the screen stays put. If the keyboard works, the computer isn't frozen. Usually the touchpad is only switched off, by a key pressed by accident or a changed setting.
    image:
      src: media/shared/touchpadoff/frozen.svg
      alt: 'A laptop with an open window and the mouse pointer. Below it, a touchpad with a finger on it, but the pointer doesn''t move.'
  - title: Switch it on with a key
    kind: do
    away: true
    text: In the top row of keys, find the key with a touchpad sign (1). It's a rectangle, often crossed out. Press it and try to move the pointer. Didn't move? Hold down Fn at the bottom left (2) and press that key again.
    image:
      src: media/shared/touchpadoff/key.svg
      alt: 'A keyboard. 1: in the top row, a key with a crossed-out rectangle sign is ringed. 2: in the bottom row on the left, the Fn key is ringed.'
    tip: No such key? Not every computer has one. You'll switch the touchpad on in Settings, as the next step shows.
  - title: Switch it on in Settings
    kind: do
    away: true
    text: Press the Windows key and I to open “Settings”. On the left, choose **Bluetooth & devices** (1), then “Touchpad”. Turn on the switch at the top (2).
    image:
      src: media/shared/touchpadoff/settings.svg
      alt: 'A laptop showing Settings. 1: in the list on the left, a line with a computer sign is ringed. 2: on the right, the top line with a hand sign and a switch that is off is ringed.'
      marked: [Bluetooth & devices]
    tip: Have a USB mouse? Plug it in, and it works at once. No mouse? Move between lines with Tab and the arrow keys, open with Enter, and flip the switch with the space bar.
---
The touchpad switches off only when a mouse is plugged in? On the same “Touchpad” page, under the switch, tick the box that keeps the touchpad on with a mouse. Still unsure about the mouse and touchpad? [Start with the basics](lesson:169-mouse-touchpad).
