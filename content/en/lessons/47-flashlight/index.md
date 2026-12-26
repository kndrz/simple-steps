---
# First-steps lesson: the phone's flashlight from Quick Settings. Not learner text.
# Facts checked 2026-12-24:
# - Android: "To find your first few settings, swipe down from the top of your screen. To find all your Quick
#   Settings, swipe down again" (https://support.google.com/android/answer/9083864). The flashlight key's name was
#   not read in a source, so the lesson says "the flashlight sign", not a word.
# - iPhone: "Swipe down from the upper-right corner" (Face ID), "Swipe up from the bottom" (Home button), "Tap the
#   Flashlight button to turn it on, and tap it again to turn it off"; on the Lock Screen, "Press and hold the
#   Flashlight button in the bottom-left corner" (https://support.apple.com/105001).
# - Samsung (One UI 8.5): the quick panel opens with a swipe down from the top right corner (Samsung's lt page).
# Translating: the lesson names signs and places, not words, so only the text needs translating.
# All pictures are wordless drawings shared by every language (media/shared/basics/torch-*.svg).
id: 47-flashlight
status: published
order: 32
group: device
reviewed: 2026-12-24
translatedFrom: {lang: lt, source: "fb35f65be815", practice: "52c5fe7efb8c"}
title: Turn on the flashlight on your phone
summary: A dark stairwell, or keys dropped under the car seat? Your phone has a flashlight, and you turn it on in two seconds.
minutes: 2
recipe: how-to
level: start
teaches: [flashlight]
skills: {flashlight: Turn on the phone’s flashlight}
platforms: [android, iphone]
short:
  - On Android, swipe down from the top of the screen (on Samsung, from the top right corner) and press the flashlight sign.
  - On iPhone, swipe down from the top right corner (with a round button at the bottom, up from the bottom edge) and press the flashlight sign.
  - Press the same sign again to turn it off.
steps:
  - title: When it helps
    kind: read
    text: Your phone has a light on its back. In the dark, it helps you find the keyhole, the stairs or something you dropped.
    example:
      call:
        - them: The stairwell light is broken again, I can't see a thing.
        - me: Turn on the flashlight on your phone.
  - title: Turn on the light
    kind: do
    only: [android]
    away: none
    text: |
      Swipe your finger down from the very top of the screen (1). Press the flashlight sign (2). Press it again to turn it off. Swipe up to close the panel.

      On a Samsung phone, swipe down from the top right corner.
    image:
      src: media/shared/basics/torch-android.svg
      alt: 'Two Android phones. 1: the top of the screen and an arrow down are outlined. 2: in the dark panel that opened, the key with a flashlight sign is enlarged and outlined.'
    tip: No sign? Swipe down once more, and the whole panel opens.
  - title: Turn on the light
    kind: do
    only: [iphone]
    away: none
    text: |
      Swipe your finger down from the top right corner (1). Press the flashlight sign (2). Press it again to turn it off. Press an empty spot to close the panel.
    image:
      src: media/shared/basics/torch-iphone.svg
      alt: 'Two iPhones. 1: the top right corner of the screen and an arrow down are outlined. 2: in the panel that opened, the round key with a flashlight sign is enlarged and outlined.'
    tip: 'On an iPhone with a round button at the bottom, swipe up from the bottom edge. On the lock screen, the flashlight sign is at the bottom left: press and hold it. Most iPads have no flashlight: use a phone.'
---
The light stays on until you turn it off, and it uses up the battery. Not needed? Turn it off at once.
