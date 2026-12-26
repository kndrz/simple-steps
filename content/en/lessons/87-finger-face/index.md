---
# Device lesson: the phone unlocks with a finger or a face, and the code stays as a backup. Not learner text.
# Why this lesson: it follows lesson 49. Typing the code every time gets tiresome, so some people drop the lock.
# Facts (2026-12-25):
# - Pixel: Settings › Security & privacy › Device unlock › Fingerprint Unlock. Without a screen lock it first asks
#   for a backup PIN; "place your finger on the fingerprint icon and wait until the sensor lights up and vibrates"
#   (older Pixels: the sensor on the back); up to four fingerprints; the PIN is needed after a restart and after
#   72 hours (https://support.google.com/pixelphone/answer/6285273).
# - Samsung: Settings › Biometrics and security (newer phones: Security and privacy › Biometrics) › Fingerprints ›
#   Continue; lift and place the finger until it is registered; the PIN is needed after a restart (Samsung support,
#   Galaxy S22). Menus differ by maker, so the step teaches searching Settings for “fingerprint”. Step 2 names
#   its buttons in quotes, “I agree” (Pixel) and “Continue” (Samsung): nobody read them off a real screen.
# - iPhone: Settings › Face ID & Passcode › Set Up Face ID › Get Started, then turn the head in a circle, twice; a
#   passcode is required (https://support.apple.com/guide/iphone/iph6d162927a/ios). Touch ID: Touch ID & Passcode ›
#   Add a Fingerprint (https://support.apple.com/guide/iphone/iph672384a0b/ios). The iPhone asks for the passcode
#   after it is turned on or restarted, after 48 hours and after 5 failed tries (https://support.apple.com/102381).
# A fork: take the words from your country's Google, Samsung and Apple help pages. If phones in your language also
# call the fingerprint by another word in places, say so in the tip of step 2.
# Pictures: drawings without words, shared by every language (media/shared/lock/): Android search with a
# fingerprint line; the fingerprint sign at the bottom of the screen, then with a full green ring; a dark phone with
# its side button outlined, and a lock screen with the sign; iPhone Settings with the face line and a blue line; a
# blue button and a face in a circle of short strokes; a dark iPhone and a lock screen with the bar at the bottom.
id: 87-finger-face
status: published
translatedFrom: {lang: lt, source: "9b4edbf39a83", practice: "c8005034769e"}
order: 315
group: device
reviewed: 2026-12-25
unverified: "The words come from Google's, Samsung's and Apple's help pages; nobody checked them, or where the sensor is, on a real phone in your language"
title: Unlock your phone with your finger or face
summary: Tired of typing the code every time? The phone unlocks with a touch of your finger or a glance, and the code stays as a backup.
minutes: 4
recipe: how-to
level: everyday
teaches: [finger-face-unlock]
uses: [screen-lock]
skills: {finger-face-unlock: Unlock your phone with a finger or face}
platforms: [android, iphone]
short:
  - On Android, open **Settings**, search for “fingerprint” and press the fingerprint line.
  - On an iPhone, open **Settings**, press **Face ID & Passcode**, then **Set Up Face ID**.
  - Type your code, then touch the sensor a few times or turn your head slowly in a circle.
  - After a restart the phone asks for the code again. Keep the code written down at home, not with the phone.
steps:
  - title: Find the fingerprint setting
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type “fingerprint” and press the line with the fingerprint sign (2).
    image:
      src: media/shared/lock/finger-find-android.svg
      alt: 'Two Android phones. 1: at the top of Settings, the search box with a magnifying glass, circled. 2: in the search results, the first line with a fingerprint sign, circled.'
      marked: [magnifying glass]
      unmarked: {Settings: earlier}
    tip: On a Samsung phone the line is called “Fingerprints”; on other phones, “Fingerprint Unlock” or “Fingerprint”.
  - title: Add your finger
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Type your code and press “I agree” or “Continue” until a fingerprint sign appears. Put your finger on it (1). Lift it when it vibrates and put it back, until the ring is full (2).
    image:
      src: media/shared/lock/finger-add-android.svg
      alt: 'Two phones. 1: at the bottom of the screen, a grey fingerprint sign, circled. 2: on the next screen, the same sign with a full green ring around it, circled.'
    tip: No sign on the screen? The sensor is in the side button or on the back, so touch it there. No code yet? The phone asks you to make one first. A finger is already listed? Go to the next step.
  - title: Lock and unlock
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Press the side button, and the screen goes dark (1). Press it again and put your finger on the sign (2). The phone unlocks without the code.
    image:
      src: media/shared/lock/finger-try-android.svg
      alt: 'Two phones. 1: on the side of a dark phone, the button, circled. 2: on the lock screen, at the bottom, the fingerprint sign, circled.'
    tip: Not recognised? Wipe your finger and try again, or type the code. You can add a finger of your other hand on the same page.
  - title: Open Face ID
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Open **Settings** and press **Face ID & Passcode** (1). Type your code, then press **Set Up Face ID** (2).
    image:
      src: media/shared/lock/faceid-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the Settings list, the line with a face sign, circled. 2: on the next screen, below grey switches, the blue line, circled.'
      marked: [Face ID & Passcode, Set Up Face ID]
      unmarked: {Settings: earlier}
    tip: A round button below the screen? Press **Touch ID & Passcode**, then **Add a Fingerprint**, and touch the button a few times. See “Set Up an Alternate Appearance”? Face ID is already on, so go to the last step.
  - title: Show your face
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Press **Get Started** (1). Hold the phone in front of your face. Turn your head slowly in a circle until the ring around your face is full (2). When the phone asks, do it once more.
    image:
      src: media/shared/lock/faceid-scan-iphone.svg
      alt: 'Two iPhone screens. 1: at the bottom, the blue button, circled. 2: on the next screen, a face in a circle with short strokes around it, most of them green, circled.'
      marked: [Get Started]
    tip: Asked about a mask? Either answer works. At the end, press the button at the bottom of the screen. Added a finger with Touch ID? Skip this step.
  - title: Lock and unlock
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Press the side button, and the screen goes dark (1). Press it again and look at the screen. When the lock opens, swipe up from the bottom of the screen (2).
    image:
      src: media/shared/lock/faceid-try-iphone.svg
      alt: 'Two iPhone screens. 1: on the side of a dark phone, the button, circled. 2: on the lock screen, an open lock at the top and the bar at the bottom, circled.'
    tip: Not recognised? Swipe up and type the code; that works too. With Touch ID, press the round button and leave your finger on it.
---
After a restart the phone asks for the code first; then your finger or face works again. Keep the code written down at home, not with the phone.
