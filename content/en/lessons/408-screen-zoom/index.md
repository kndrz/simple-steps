---
# Phone lesson: the screen zoomed in by accident and only part of it shows: switch off magnification (Android) or
#   Zoom (iPhone). Not learner text.
# Why: a triple tap, a three-finger double tap or the accessibility button blows up the whole screen by accident, and
#   nothing can be pressed as usual. The phone seems broken.
# Facts (read 2026-12-28):
# - Android accessibility help 6006949: "Tap Accessibility and then Magnification"; "Turn on Magnification shortcut";
#   the shortcuts are the accessibility button at the bottom of the screen, "Press and hold both volume keys" and
#   "Quickly tap the screen 3 times"; "To stop magnification, use your magnification shortcut again"; "Drag 2 fingers
#   to move around the screen".
# - Apple iPhone User Guide iph3e2e367e (iOS 27): Settings > Accessibility > Zoom, the Zoom switch; double-tap the
#   screen with three fingers; in full-screen zoom, drag the screen with three fingers.
# Pictures: wordless drawings (media/shared/screenzoom/).
id: 408-screen-zoom
status: published
unverified: "lines on Samsung and other phones may have other names; the settings screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "572c90e237be", practice: "82b503cce1a0"}
order: 677
group: device
reviewed: 2026-12-28
title: Screen zoomed in and only part of it shows? Get the usual size back
summary: Magnification switched on by accident blows up the whole screen, and nothing can be pressed as usual. The gesture that switched it on switches it off, and in Settings you can switch it off for good.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-zoom]
uses: [settings-search]
skills: {screen-zoom: Switch off screen magnification turned on by accident}
platforms: [android, iphone]
short:
  - Your phone isn't broken. Magnification is on, and the same gesture switches it off.
  - On an iPhone, press the screen twice with three fingers.
  - On Android, press the person sign at the bottom of the screen. Not there? Quickly press the screen three times.
  - To keep it from coming back, switch it off in Settings.
steps:
  - title: What it looks like
    kind: read
    text: The screen suddenly zooms in. Only a few big apps show, and presses don't work as usual. This is magnification, made for people who find small text hard to see. It usually comes on when you press the screen with several fingers, or several times quickly.
    image:
      src: media/shared/screenzoom/zoomed.svg
      alt: 'Two phones. On the left, a home screen with app signs. On the right, the same screen zoomed in a lot: a few big apps show, cut off at the edges.'
  - title: Get the size back
    kind: do
    away: true
    only: [android]
    text: At the bottom of the screen, press the person sign (1). The screen goes back to its usual size. No sign? Quickly press the screen three times, or hold down both volume buttons.
    image:
      src: media/shared/screenzoom/android-button.svg
      alt: 'A phone with a zoomed-in screen. 1: at the bottom right, a round button with a person sign is ringed.'
    tip: Want to see what's past the edge? Drag the screen with two fingers.
  - title: Keep it from coming back
    kind: do
    away: true
    only: [android]
    text: Open “Settings” › “Accessibility” and press **Magnification** (1). Switch off **Magnification shortcut** (2).
    image:
      src: media/shared/screenzoom/android-settings.svg
      alt: 'Two phones. 1: in a list, a line with a magnifying glass sign is ringed. 2: on the next screen, a line with a switch that is on is ringed.'
      marked: [Magnification, Magnification shortcut]
    tip: Can't find it? Type “magnification” into the settings search.
  - title: Get the size back
    kind: do
    away: true
    only: [iphone]
    text: Press the screen twice with three fingers at once (1). The screen goes back to its usual size.
    image:
      src: media/shared/screenzoom/iphone-fingers.svg
      alt: 'An iPhone with a zoomed-in screen. 1: three fingertips in the middle of the screen are ringed, with two small arcs above them.'
    tip: Want to see what's past the edge? Drag the screen with three fingers.
  - title: Keep it from coming back
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” › “Accessibility” and press **Zoom** (1). Switch off the switch at the top (2).
    image:
      src: media/shared/screenzoom/iphone-settings.svg
      alt: 'Two iPhone screens. 1: in a list, a line with a magnifying glass sign in a black square is ringed. 2: on the next screen, the top line with a switch that is on is ringed.'
      marked: [Zoom]
---
The screen didn't zoom in but turned grey or like a negative? [Get the colours back](lesson:395-screen-colours). The phone started reading everything aloud? [Turn off the screen reader](lesson:235-screen-reader-off).
