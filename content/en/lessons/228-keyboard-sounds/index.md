---
# Device lesson: the keyboard stops clicking and buzzing on every key. Not learner text.
# Why this lesson: the clicking gets in the way in a meeting, a quiet room, or at night while others sleep.
# Facts checked (2026-12-26):
# - Gboard: "At the top of your keyboard, tap Menu, then Settings, then Preferences. Under 'Key tap,' choose
#   your preferred options: Sound, Volume, Keyboard vibration" (https://support.google.com/gboard/answer/6102154?hl=en).
#   The switch names on a real screen may differ from the help page, so the text describes them without bold.
#   The cogwheel above the keyboard and the way without it: as in lesson 208
#   (https://support.google.com/gboard/answer/7068415).
# - iPhone: "In the Settings app, tap Sounds & Haptics. Tap Keyboard Feedback. Turn Sound on or off",
#   "Turn Haptic on or off" (https://support.apple.com/en-gb/102463).
# - Samsung Keyboard (tip): way not checked, so described without screen words.
# Pictures: wordless drawings shared by every language (media/shared/keyboard-sounds/); the last step uses
# media/shared/basics/type-box.svg.
id: 228-keyboard-sounds
status: published
order: 497
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "85d1dce1f72e", practice: "bd458ea2734f"}
unverified: "The words come from Google's and Apple's pages and the system's own strings, but nobody has seen Gboard's switches or the Samsung Keyboard way on a real phone"
title: Stop the keyboard clicking
summary: Every key clicks and buzzes? Turn off the keyboard sound and vibration, and type in silence.
minutes: 2
recipe: how-to
level: everyday
teaches: [keyboard-sounds]
skills: {keyboard-sounds: Turn off the keyboard sound and vibration on a phone}
uses: [type-text]
platforms: [android, iphone]
short:
  - The keyboard clicks and buzzes on every press? You can turn that off.
  - On Android, press the cogwheel above the keyboard, then “Preferences”.
  - On an iPhone, open “Settings”, “Sounds & Haptics”, “Keyboard Feedback”.
  - Turn off the sound and the vibration, and type in silence in a meeting or at night.
steps:
  - title: Open the keyboard preferences
    kind: do
    only: [android]
    away: true
    text: While typing, press the cogwheel above the keyboard (1). Press **Preferences** (2).
    image:
      src: media/shared/keyboard-sounds/open-android.svg
      alt: 'Two phones. 1: the cogwheel above the keyboard, outlined. 2: on the next screen, the second line in a list, outlined.'
      marked: [cogwheel, Preferences]
    tip: No cogwheel? Press the sign of four squares, then “More” and “Settings”.
  - title: Turn off the sound and the vibration
    kind: do
    only: [android]
    away: true
    text: Under the heading about pressing keys, turn off the sound (1) and the vibration (2).
    image:
      src: media/shared/keyboard-sounds/off-android.svg
      alt: 'A phone with a settings list. Enlarged beside it: under a blue heading, 1: a switch that is on, outlined; 2: lower down, another switch that is on, outlined.'
    tip: On Samsung Keyboard, the cogwheel opens its settings. Look for the touch feedback and turn off the sound and the vibration.
  - title: Open the keyboard feedback
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**. Press **Sounds & Haptics** (1), then **Keyboard Feedback** (2).
    image:
      src: media/shared/keyboard-sounds/open-iphone.svg
      alt: 'Two phones. 1: in the settings list, the line with a red loudspeaker sign, outlined. 2: on the next page, a line near the bottom, outlined.'
      marked: [Sounds & Haptics, Keyboard Feedback]
      unmarked: {Settings: earlier}
  - title: Turn off the sound and the haptics
    kind: do
    only: [iphone]
    away: true
    text: Turn off both switches, the sound (1) and the haptics (2).
    image:
      src: media/shared/keyboard-sounds/off-iphone.svg
      alt: 'A phone with two switches. Enlarged beside it: 1: the upper switch, on, outlined; 2: the lower switch, on, outlined.'
    tip: Haptics is the light buzz under your finger when you press a key.
  - title: Type in silence
    kind: do
    away: true
    text: In your messages, type a few words, for example “Back in half an hour”. The keys won't click now.
    image:
      src: media/shared/basics/type-box.svg
      alt: A messages app on a phone. The box under the messages, with a blinking line, is outlined. The keyboard is open below it.
    tip: No need to send it. Still clicking? Maybe another keyboard is on; check its settings.
---
Want the clicks back? Turn the same switches back on.
