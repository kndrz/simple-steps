---
id: 126-sos-call
status: published
order: 366
group: safe
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "fa9599a8ebab", practice: "586c8b9f8f73"}
unverified: "The Apple and Google words are checked against the help pages (2026-12-26); the Samsung SOS row is not; none were read from a real screen"
title: Call for help fast with the side buttons
summary: An emergency and no time to unlock the phone? The side buttons call the emergency number for you.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [sos-call]
skills: {sos-call: Call for help with the side buttons}
platforms: [android, iphone]
sensitive: true
short:
  - The phone calls the emergency number from its side buttons, no unlocking needed.
  - "iPhone: hold the side button and a volume button together until the countdown ends."
  - "Android: quickly press the side button that turns the screen off 5 times."
  - Called by accident? Don't hang up. Say you don't need help.
  - While learning, don't press the buttons. Checking the setting is enough.
steps:
  - title: "On an iPhone: two buttons"
    kind: read
    only: [iphone]
    text: |
      Just read this; don't press now. In an emergency, hold a volume button (1) and the side button (2) together. Sliders appear, a countdown starts, then the phone calls the emergency number.
    image:
      src: media/shared/sos/sos-iphone.svg
      alt: 'A phone with sliders on the screen, both its sides shown again, enlarged. 1: the volume buttons on the left outlined. 2: the side button on the right outlined.'
  - title: "On an Android phone: five presses"
    kind: read
    only: [android]
    text: |
      Just read this; don't press now. In an emergency, quickly press the side button that turns the screen off (1) 5 times. A big red circle appears: hold it with your finger until the phone calls the emergency number. On some phones it calls by itself after 5 seconds.
    image:
      src: media/shared/sos/sos-android.svg
      alt: 'A phone with a big red circle on the screen, its right side shown again, enlarged. 1: the upper side button outlined, with five dots next to it.'
  - title: The phone called by itself in your pocket
    kind: read
    text: |
      You're walking, the buttons got pressed in your pocket, and the emergency service answers.
    compare:
      - text: Hang up quickly
        why: Don't. The service may call back or even send someone.
        good: false
      - text: Say it was a mistake and you don't need help
        why: That works. The operator notes it and can help others.
        good: true
  - title: Check the setting
    kind: do
    only: [iphone]
    away: true
    text: 'Don''t press the buttons. Open **Settings** and press **Emergency SOS** (1), the row with a red sign. See that “Call with Hold and Release” is on: then the two buttons call. With “Call with 5 Button Presses” on, five presses of the side button call too.'
    image:
      src: media/shared/sos/sos-settings-iphone.svg
      alt: 'A list of settings on the phone. 1: the row with a red sign outlined.'
      marked: [Emergency SOS]
      unmarked: {Settings: earlier}
    tip: Buttons often get pressed in your pocket? Then leave the five-press row off.
  - title: Check the setting
    kind: do
    only: [android]
    away: true
    text: Don't press the buttons. Open **Settings**, then **Safety & emergency** and **Emergency SOS** (1). Check that it calls your emergency number. See “Start setup”? Press it and follow the steps.
    image:
      src: media/shared/sos/sos-settings-android.svg
      alt: 'A list of settings on the phone. 1: the row with a red sign outlined.'
      marked: [Emergency SOS]
      unmarked: {Settings: earlier, Safety & emergency: earlier}
    tip: 'On a Samsung phone: “Safety and emergency”, then “Emergency SOS”. Check “Emergency number to call” there too.'
---
Phone in airplane mode or saving battery? Then the Android five presses don't work: call the emergency number the usual way. After the call, an iPhone also texts your close people; lesson 60 shows how to set them.
