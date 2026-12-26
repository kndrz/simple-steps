---
# Device lesson: a timer in the Clock app. Not learner text. Lesson 45 (alarm) is next door.
# Why: cooking, pills, parking – "remind me in 10 minutes" with no extra app and no sign-in.
# Facts (2026-12-26):
# - Android (Clock by Google): the Timer tab at the bottom, an hourglass; the time is typed in digits that fill
#   from the right (10 minutes is 1, 0, 0, 0; "10" alone is 10 seconds); a big start key at the bottom
#   (https://www.howtogeek.com/244996/; Clock 9.1's September 2026 design: a "Start" key at the bottom and quick
#   1, 5, 10 and 15 minute keys, https://9to5google.com/2026/09/03/google-clock-timers-redesign/). When it rings:
#   "Stop", the alarm's word (support.google.com/android/answer/2840926).
# - iPhone: Clock › Timers (the last tab at the bottom), wheels for hours, minutes and seconds, a round green key
#   on the right (support.apple.com/guide/iphone/iph8241d6b2a/ios). The text names no key's word on the iPhone.
# Translating: take "Stop" in your language from the same Google page (?hl=<code>).
# All pictures are wordless drawings shared by every language (media/shared/basics/timer-*.svg).
id: 95-kitchen-timer
status: published
order: 135
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "a644dd590794", practice: "2a720e22e028"}
unverified: "Nobody has seen the iPhone timer's keys or the ringing timer on a real phone in this language"
title: Set a timer on your phone
summary: A cake in the oven, pills in an hour, or a car in a parking zone? Your phone rings when the time is up.
minutes: 2
recipe: how-to
level: everyday
teaches: [kitchen-timer]
uses: [set-alarm]
skills: {kitchen-timer: Set a timer on the phone}
platforms: [android, iphone]
short:
  - Open the **Clock** app and press its timer tab.
  - On an Android phone, type the time in digits or turn the minutes. Press the key at the bottom.
  - On an iPhone, turn the minutes and press the green key.
  - When the time is up, the phone rings. Press **Stop**.
steps:
  - title: Why it helps
    kind: read
    text: An alarm rings at a set hour; a timer rings after as long as you choose. It suits a cake, your pills or a parking ticket.
    example:
      call:
        - them: Bake the cake for 40 minutes.
        - me: I'll set a timer for 40 minutes, so I don't have to watch the clock.
  - title: Set the timer
    kind: do
    only: [android]
    away: true
    text: |
      Open “Clock”. At the bottom, press the hourglass sign (1). Type the time (2): 10 minutes is 1, 0, 0, 0. Press the key at the bottom (3).

      On a Samsung, press “Timer”, turn the minutes and press “Start”.
    image:
      src: media/shared/basics/timer-android.svg
      alt: 'Two Android phones. 1: the hourglass sign at the bottom, outlined. 2: on the next screen, the time 10:00 above a number pad, outlined. 3: the blue key with a triangle at the bottom, outlined.'
    tip: Typed only 1 and 0? That's 10 seconds. The digits fill from the right, so minutes need two more zeros.
  - title: Set the timer
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the “Clock” app. At the bottom, press the last tab on the right (1). Turn the minutes with your finger (2). Press the green key (3).
    image:
      src: media/shared/basics/timer-iphone.svg
      alt: 'Two iPhones. 1: the last tab on the right at the bottom, outlined. 2: three wheels with 10 chosen in the middle one, outlined. 3: the round green key, outlined.'
    tip: Can't find the app? On the Home Screen, swipe down and type “Clock”.
  - title: When the time is up
    kind: do
    away: true
    text: The phone rings, even when the screen is locked. Press **Stop** (1).
    image:
      src: media/shared/basics/timer-ring.svg
      alt: 'A phone with a dark screen, an hourglass and 0:00. 1: the wide key at the bottom, outlined.'
      marked: [Stop]
    tip: Need a few more minutes? Set the timer again.
---
A timer needs no internet. It rings even when the ringer is off, but check it the first time.
