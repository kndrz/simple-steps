---
# Computer lesson: the mouse pointer flies too fast or crawls too slowly: change its speed in the settings (Windows,
#   Mac, Chromebook). Not learner text.
# Why: a pointer that's too fast skips past buttons, one that's too slow is tiring; many people think the mouse is to
#   blame. Neighbours: 107 (bigger pointer), 169 (mouse and touchpad), 419 (touchpad not working).
# Facts (read 2026-12-28):
# - Microsoft Support "Change mouse settings": Start › Settings › "Bluetooth & devices" › "Mouse", slider "Mouse
#   pointer speed". The touchpad is under "Touchpad" (its slider's name not checked, so the lesson doesn't name it).
#   Windows key + I opens Settings.
# - Apple Mac User Guide: "System Settings", "Mouse" or "Trackpad" in the sidebar, slider "Tracking speed"; for a
#   trackpad, under "Point & Click".
# - Chromebook Help 1047367: the time at the bottom right › Settings › "Device" › "Mouse" or "Touchpad"; sliders
#   "Mouse speed" and "Touchpad speed".
# Pictures: wordless drawings (media/shared/pointerspeed/).
id: 454-pointer-speed
status: published
unverified: "the Mac and Chromebook screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "fc77ac70aa2e", practice: "d7781bc835e6"}
order: 723
group: device
reviewed: 2026-12-28
title: Mouse pointer too fast or too slow? Change its speed
summary: The pointer jumps too far or crawls too slowly? The mouse is most likely fine. You only need to drag one slider in the settings.
minutes: 3
recipe: how-to
level: everyday
teaches: [pointer-speed]
uses: [mouse-touchpad]
skills: {pointer-speed: Change the mouse pointer's speed}
platforms: [windows, mac, chromebook]
short:
  - On Windows, open “Settings” › “Bluetooth & devices” › “Mouse”. Drag the mouse speed slider.
  - On a Mac, open “System Settings” › “Mouse” or “Trackpad”. Drag the “Tracking speed” slider.
  - On a Chromebook, open “Settings” › “Device” › “Mouse” or “Touchpad”. Drag the speed slider.
  - Left is slower, right is faster.
steps:
  - title: What's to blame?
    kind: read
    text: You barely move the mouse, and the pointer jumps halfway across the screen.
    compare:
      - text: Buy a new mouse
        why: The mouse is fine. The speed is just set too high.
        good: false
      - text: Slow the pointer down in the settings
        why: Good. One slider, and the pointer moves the way you like.
        good: true
  - title: Change the speed
    kind: do
    away: true
    only: [windows]
    text: Press the Windows key and I to open “Settings”. On the left, click **Bluetooth & devices** (1), then “Mouse”. Drag the **Mouse pointer speed** slider (2). Left is slower, right is faster.
    image:
      src: media/shared/pointerspeed/windows.svg
      alt: 'The Settings window. 1: the second line of the list on the left is circled. 2: on the right, a line with a slider is circled.'
      marked: [Bluetooth & devices, Mouse pointer speed]
    tip: On a laptop, you'll find the touchpad's speed under “Bluetooth & devices” › “Touchpad”.
  - title: Change the speed
    kind: do
    away: true
    only: [mac]
    text: Open “System Settings”. On the left, click **Mouse** (1), or “Trackpad” if you use one. Drag the **Tracking speed** slider (2). Left is slower, right is faster.
    image:
      src: media/shared/pointerspeed/mac.svg
      alt: 'The settings window. 1: a line of the list on the left is circled. 2: on the right, a line with a slider is circled.'
      marked: [Mouse, Tracking speed]
    tip: In the trackpad settings, this slider is under “Point & Click”.
  - title: Change the speed
    kind: do
    away: true
    only: [chromebook]
    text: At the bottom right, click the time, then the settings sign. On the left, click **Device** (1), then “Mouse”. Drag the **Mouse speed** slider (2). Left is slower, right is faster.
    image:
      src: media/shared/pointerspeed/chromebook.svg
      alt: 'The settings window. 1: a line of the list on the left is circled. 2: on the right, a line with a slider is circled.'
      marked: [Device, Mouse speed]
    tip: You'll find the touchpad's speed on the “Touchpad” page. It's the “Touchpad speed” slider.
  - title: Try it out
    kind: do
    away: true
    text: Move the pointer (1) from one edge of the screen to the other. Still too fast or too slow? Drag the slider a little more. The change saves by itself.
    image:
      src: media/shared/pointerspeed/try.svg
      alt: 'A laptop screen. 1: the pointer on the left is circled, with a dotted arrow running across the screen to the right.'
---
Pointer too small to find? [Make it bigger](lesson:107-bigger-pointer). Touchpad not working at all? [Switch it back on](lesson:419-touchpad-off).
