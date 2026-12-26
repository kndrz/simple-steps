---
# Facts checked 2026-12-26 (not learner text). Device lesson: turn on a dark phone screen.
# Live reading of the help pages failed on 2026-12-26 (fetch limit reached): names come from search result
# titles and earlier lessons, so they are listed under unverified.
# - Android: Google "Change to dark theme or adjust the color scheme on your Android device",
#   https://support.google.com/android/answer/9730472: Settings > Display > Dark theme. A Pixel calls the
#   section "Display & touch", so the step shows it by its sun sign and the tip offers a search.
#   Samsung: https://www.samsung.com/lt/support/mobile-devices/kaip-sumazinti-akiu-nuovargi-naudojant-samsung-galaxy-telefono-tamsos-rezima/
#   (light and dark pictures at the top of the display settings; the tip describes them).
# - iPhone: Apple iPhone User Guide "Turn Dark Mode on or off", https://support.apple.com/guide/iphone/iphd6288a67f/ios:
#   Settings > Display & Brightness > Appearance: a light and a dark picture, a switch for Automatic below.
#   Control Center: hold the brightness slider, the Dark Mode button below it.
# Pictures: media/shared/dark/, wordless drawings shared by every language (see the lt twin's header).
id: 205-dark-mode
status: published
order: 475
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "d350bb762dce", practice: "270e6ce132a4"}
unverified: "Button names and places come from help-page titles and earlier lessons; nobody has checked them on a real phone, and the Samsung way is only described"
title: Turn on a dark screen
summary: White screen glaring at night? Turn on the dark one. The letters stay clear and it's easier on the eyes.
minutes: 2
recipe: how-to
level: everyday
teaches: [dark-mode]
skills: {dark-mode: Turn on a dark phone screen}
platforms: [android, iphone]
short:
  - A dark screen means light letters on a dark background. At night and in the dark, it doesn't glare.
  - On Android, open **Settings**, then “Display”, and turn on **Dark theme**.
  - On an iPhone, open **Settings**, then **Display & Brightness**, and choose the dark picture at the top.
  - Photos don't change. Want it light again? Go back to the same place.
steps:
  - title: Which screen is easier in the dark?
    kind: read
    text: |
      It's evening, the room is dark, you pick up your phone, and the white screen glares.
    compare:
      - text: White background, brightness all the way up
        why: In the dark, it glares even more.
        good: false
      - text: Brightness all the way down
        why: The letters get hard to read.
        good: false
      - text: Dark background, light letters
        why: That works. The background doesn't glare, and the letters stay clear.
        good: true
  - title: Open the display settings
    kind: do
    only: [android]
    away: true
    text: Open **Settings**. Press the row with the sun sign (1).
    image:
      src: media/shared/dark/dark-open-android.svg
      alt: 'An Android settings list, part of it enlarged beside it. 1: the row with the sun sign, outlined.'
      marked: [sun sign]
      unmarked: {Settings: earlier}
    tip: The row is called “Display” or “Display & touch”. Can't find it? Type “dark” in the search at the top of Settings.
  - title: Turn on Dark theme
    kind: do
    only: [android]
    away: true
    text: Turn on **Dark theme** (1). The screen goes dark at once.
    image:
      src: media/shared/dark/dark-on-android.svg
      alt: 'Android display settings, part of them enlarged beside them. 1: the row with the moon sign and a switch, outlined.'
      marked: [Dark theme]
    tip: On a Samsung, choose the dark picture at the top of the display settings. A quicker way is the tile you see when you swipe down from the top of the screen. Want it dark only at night? Press the words themselves and set the times.
  - title: Open the display settings
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**. Press **Display & Brightness** (1).
    image:
      src: media/shared/dark/dark-open-iphone.svg
      alt: 'An iPhone settings list, part of it enlarged beside it. 1: the row with the sun sign, outlined.'
      marked: [Display & Brightness]
      unmarked: {Settings: earlier}
    tip: Can't see the row? Scroll down the list.
  - title: Choose the dark screen
    kind: do
    only: [iphone]
    away: true
    text: At the top, press the picture of the dark phone (1). The screen goes dark at once.
    image:
      src: media/shared/dark/dark-on-iphone.svg
      alt: 'iPhone display and brightness settings: two phone pictures, a light one and a dark one. 1: the dark one, outlined.'
    tip: Want it dark only at night? Turn on the switch under the pictures. For a quicker way, swipe down from the top-right corner, hold the brightness slider and press the button below it.
---
Want the light screen back? Go to the same place and choose the light one. You can also make the colours warmer in the evening: see [Make your screen warmer in the evening](lesson:108-warm-screen).
