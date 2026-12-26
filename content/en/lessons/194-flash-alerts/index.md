---
# Device lesson: the phone flashes a light when it rings or a notification comes. Not learner text.
# Why: in a workshop, on a building site or next to a loud TV you don't hear the ring, and you don't feel the buzz
# in a pocket. The light on the back (the same one that works as the flashlight, lesson 47) shows from across the room.
# Sources (read 2026-12-26):
# - iPhone (iOS 27): Settings › Accessibility › Audio & Visual › Flash for Alerts; choices LED Flash, Screen, Both;
#   Flash While Unlocked, Flash in Silent Mode (https://support.apple.com/guide/iphone/iph79ced06b1/ios).
#   iOS 18 and older show one switch, LED Flash for Alerts, under Audio/Visual (https://support.apple.com/111774).
# - Pixel / Android 14 and later: Settings › Notifications › Flash notifications (also under Accessibility), Camera
#   flash and/or Screen flash, Preview (https://support.google.com/accessibility/android/answer/14112710).
# - Samsung: Settings › Accessibility › Advanced settings › Flash notification, Camera flash notification, Screen
#   flash notification (https://www.samsung.com/hk_en/support/mobile-devices/how-to-use-custom-flash-notifications-on-your-samsung-smartphone/).
# - Traps: the light only shows with the phone face down or in view; in a pocket it does nothing. Not every Android
#   has a camera flash; older iPhones flash only when locked. At night: lesson 99 (night quiet).
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple, your country's Samsung site).
# Pictures: drawings without words, shared by every language (media/shared/flashalert/*.svg).
id: 194-flash-alerts
status: published
translatedFrom: {lang: lt, source: "8b9562ef56e8", practice: "ddeebbf4ef67"}
order: 449
group: device
reviewed: 2026-12-26
unverified: "The Android and Samsung words come from Google's and Samsung's help pages; nobody saw them on a real screen, nor the older iOS switch"
title: Make the phone flash its light when it rings
summary: Can't hear the phone in a workshop, on a building site or over a loud TV? Let it flash its light, and you'll see the call.
minutes: 3
recipe: how-to
level: everyday
teaches: [flash-alerts]
uses: [flashlight]
skills: {flash-alerts: Make the phone flash for calls}
platforms: [android, iphone]
short:
  - The phone can flash the light on its back when someone calls or a message comes. It's the same lamp as the flashlight.
  - "On Android, open **Settings** › **Notifications** › **Flash notifications** and turn on **Camera flash**."
  - "On an iPhone, open **Settings** › **Accessibility** › **Audio & Visual** › **Flash for Alerts** and turn it on."
  - You see the light when the phone lies face down or is otherwise in view. In a pocket it won't help.
steps:
  - title: When you need it
    kind: read
    text: In a workshop, on a building site or next to a loud TV, you won't hear the ring. Turn on the light, and the lamp on the back flashes when it rings. It's the same one as the flashlight.
    image:
      src: media/shared/flashalert/flash-idea.svg
      alt: 'On the left, a loudspeaker with big sound waves. On the right, the back of a phone with a bright light shining by the camera.'
  - title: Find the flash setting
    kind: do
    only: [android]
    away: true
    text: |
      Open your phone’s settings; press the gear. Press **Notifications** (1), scroll down and press **Flash notifications** (2).

      On a Samsung: Accessibility › Advanced settings › Flash notification.
    image:
      src: media/shared/flashalert/flash-open-android.svg
      alt: 'Two phones. 1: in the settings list, the line with a bell is ringed. 2: on the next screen, the bottom line with a lightning sign is ringed.'
      marked: [Notifications, Flash notifications]
    tip: Can't find the line? At the top of Settings, press search and type “flash”. Older Android phones (before version 14) may not have it.
  - title: Turn on the light
    kind: do
    only: [android]
    away: true
    text: Turn on **Camera flash** (1); the lamp on the back will flash. Want the screen to flash too? Turn on **Screen flash** (2). Press **Preview** (3) to see what it looks like.
    image:
      src: media/shared/flashalert/flash-on-android.svg
      alt: 'A phone with two switches under a lightning sign. 1: the top switch, on, is ringed. 2: the bottom switch, on. 3: the green button at the bottom.'
      marked: [Camera flash, Screen flash, Preview]
    tip: On a Samsung the switches are called “Camera flash notification” and “Screen flash notification”. No camera flash on your phone? Choose the screen.
  - title: Find the flash setting
    kind: do
    only: [iphone]
    away: true
    text: Open your phone’s settings. On the Home screen, press the grey gear. Press **Accessibility** (1), then **Audio & Visual** (2).
    image:
      src: media/shared/flashalert/flash-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the settings list, the line with a person in a circle is ringed. 2: on the next screen, the line with a loudspeaker is ringed.'
      marked: [Accessibility, Audio & Visual]
    tip: On older iOS this line is called “Audio/Visual”.
  - title: Turn on the light
    kind: do
    only: [iphone]
    away: true
    text: |
      Press **Flash for Alerts** (1) and turn on the switch (2). Below, choose **LED Flash** (3); the lamp on the back will flash.

      See just one switch, “LED Flash for Alerts”? Turn it on; that's all.
    image:
      src: media/shared/flashalert/flash-on-iphone.svg
      alt: 'Two iPhone screens. 1: in the list, the line with a lightning sign is ringed. 2: on the next screen, the green switch, on. 3: below it, the first choice with a tick.'
      marked: [Flash for Alerts, switch, LED Flash]
    tip: You can also pick “Screen” or “Both”. Want the light in silent mode too? Turn on “Flash in Silent Mode”.
  - title: Try it
    kind: read
    text: Lock the phone with the side button, put it face down and ask someone to call you. The lamp on the back should flash. In a pocket you won't see the light; there the buzz still does the job.
    image:
      src: media/shared/flashalert/flash-test.svg
      alt: 'On the left, a phone screen with a call, a red and a green button. An arrow. On the right, the back of a phone with its light shining.'
---
The light helps when you can see the phone: on a workbench, a shelf or the arm of the sofa. At night a flashing lamp can wake you; turn on Do Not Disturb, and the phone stays quiet and dark. Don't need it any more? Turn the same switch off.
