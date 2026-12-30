---
# Safety lesson: turn on the phone's theft protection (Android: Theft Detection Lock; iPhone: Stolen Device
# Protection). Not learner text. Translated from the Lithuanian lesson; facts and sources are in its header
# (https://support.google.com/android/answer/15146908, https://support.apple.com/120340).
id: 282-theft-protection
status: published
unverified: "The Android path and switch names come from Google's help, the iPhone's from Apple's guide; nobody has seen them on a real screen"
order: 551
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "db74a5250b01", practice: "478fbbcf1e97"}
title: Turn on your phone's theft protection
summary: A thief can snatch your phone or watch you type your code. Turn on the protection now, and the phone locks itself.
minutes: 3
recipe: how-to
level: everyday
teaches: [theft-protection]
uses: [screen-lock]
skills: {theft-protection: Turn on the phone's theft protection}
platforms: [android, iphone]
short:
  - 'On an Android phone, open **Settings**, press **Google**, **All services**, then **Theft protection**.'
  - Turn on **Theft Detection Lock** and **Offline Device Lock**.
  - 'On an iPhone, open **Settings**, press **Face ID & Passcode**, enter your code and turn on **Stolen Device Protection**.'
  - Turn it on now; after a theft it's too late.
steps:
  - title: What it does
    kind: read
    text: It helps if someone snatches your phone or watches you type your code. The phone locks itself, or won't let anyone change passwords without your face.
    image:
      src: media/shared/theft/idea.svg
      alt: 'On the left, a phone being pulled sideways, with motion lines around it. An arrow leads to the same phone with a big padlock on the screen.'
  - title: Find the protection
    kind: do
    only: [android]
    away: true
    text: Open **Settings**. Press **Google** (1), then **All services** at the top (2), then **Theft protection** (3).
    image:
      src: media/shared/theft/android-open.svg
      alt: 'Two phones. 1: in the list of settings, the row with a four-colour ring, outlined. 2: on the second phone, the second tab at the top, outlined; 3: below it, a row with a shield sign, outlined.'
      marked: [Google, All services, Theft protection]
      unmarked: {Settings: earlier}
    tip: No “Google” row? Press your profile picture at the top of Settings.
  - title: Turn on both switches
    kind: do
    only: [android]
    away: true
    text: Turn on **Theft Detection Lock** (1) and **Offline Device Lock** (2).
    image:
      src: media/shared/theft/android-switches.svg
      alt: 'A phone with a shield sign at the top. Below it, two rows with switches, both still off: 1, the first row''s switch; 2, the second row''s switch.'
      marked: [Theft Detection Lock, Offline Device Lock]
    tip: Switch grey and won't turn on? Your phone doesn't have this protection.
  - title: Find the protection
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Open **Settings** and press **Face ID & Passcode** (1). Enter your code, scroll down and press **Stolen Device Protection** (2).
    image:
      src: media/shared/theft/iphone-open.svg
      alt: 'Two phones. 1: in the list of settings, the row with a green face sign, outlined. 2: on the second phone, near the bottom of the list, a row under a grey heading, outlined.'
      marked: [Face ID & Passcode, Stolen Device Protection]
      unmarked: {Settings: earlier}
    tip: Phone with a Home button? Look for **Touch ID & Passcode**. No “Stolen Device Protection” row? Set up Face ID or Touch ID first.
  - title: Turn on the protection
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Turn on the switch (1). Away from home and work, saved passwords and account changes now need your face or finger.
    image:
      src: media/shared/theft/iphone-switch.svg
      alt: 'A phone with a shield sign at the top. 1: below it, a switch, still off, outlined. Further down, two rows of choices.'
---
The protection doesn't work without a screen lock. Don't have one yet? [Lock your phone with a PIN](lesson:49-screen-lock). An iPhone also needs your face or finger: see [“Unlock your phone with your finger or face”](lesson:87-finger-face).

Phone stolen anyway? You can find and lock it from another device, as [“Get ready to find a lost phone”](lesson:41-find-phone) shows.
