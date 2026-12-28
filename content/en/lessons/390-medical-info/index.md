---
# Safety lesson: allergies, illnesses and medicines in the phone's emergency info (Medical ID). Not learner text.
# Translated from the Lithuanian lesson. Why: in an emergency, medics can see on a locked phone what someone is allergic
#   to and which medicines they take; lesson 60 adds a close person's number in the same place and turns on showing it
#   on the locked screen.
# Facts (read 2026-12-28):
# - iPhone (https://support.apple.com/105072): Health, your picture, Medical ID, Get Started or Edit, enter the
#   information, Done; Edit, then at the bottom Show When Locked. First responders can view the Medical ID on the Lock
#   Screen.
# - Samsung (https://www.samsung.com/uk/support/mobile-devices/how-to-use-galaxy-device-in-an-emergency-to-contact-emergency-contacts-and-view-important-medical-information/):
#   Settings, Safety and emergency, Medical info, enter it, Save; there's also a switch for the Lock screen. The
#   source language's page has many typos, so the lesson doesn't quote the switch.
# - Other Android phones (https://support.google.com/android/answer/9319337): the Safety app, Your info, Medical
#   information, an item in the list (blood type, allergies, medications).
# - Nobody has seen the fields' names, so the text describes them instead of quoting them.
# Pictures: lesson 60's drawings with the same alt texts and new wordless drawings in media/shared/medinfo/.
# Next door: 60 (a close person's number on the locked screen), 126 (a call for help with the side buttons).
id: 390-medical-info
status: published
unverified: "All the words come from Apple, Samsung and Google help pages and haven't been read off a real screen; nobody has seen the fields' names"
order: 659
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "39c234512073", practice: "586f76072a5d"}
title: Allergic to a medicine? Put it in your phone's emergency info
summary: In an emergency, medics can see even on a locked phone what you're allergic to, which illnesses you have and which medicines you take.
minutes: 4
recipe: how-to
level: everyday
teaches: [medical-info]
uses: [emergency-contact]
skills: {medical-info: Add health information to the phone}
platforms: [android, iphone]
short:
  - Your phone can hold your allergies, illnesses and medicines. They show even on the locked screen.
  - On a Samsung, open **Settings**, **Safety and emergency**, then **Medical info**.
  - On an iPhone, open **Health**, press your picture and **Medical ID**.
  - Write what you're allergic to, which illnesses you have and which medicines you take.
  - Don't write any codes here; anyone can see this information.
steps:
  - title: What it's for
    kind: read
    text: The locked screen has an “Emergency” or “Emergency call” button (1). When a medic presses it, they see your allergies, illnesses and medicines (2), without your code.
    image:
      src: media/shared/medinfo/why.svg
      alt: 'Two phones. On the left, a locked screen; 1: at the bottom, a button, outlined. On the right, health information; 2: three rows with a tablet, a blood drop and a heart sign, outlined.'
  - title: Open the safety settings
    kind: do
    only: [android]
    away: true
    text: Open the **Settings** app and press **Safety and emergency** (1), the row with a red shield.
    image:
      src: media/shared/emergency/android-safety.svg
      alt: 'A list of settings on a phone. 1: the row with a red shield sign, outlined.'
      marked: [Safety and emergency]
      unmarked: {Settings: earlier}
    tip: 'No such row? On other phones, open the Safety app, then “Your info”.'
  - title: Write your health information
    kind: do
    only: [android]
    away: true
    text: Press **Medical info** (1). Write your allergies, illnesses and medicines (2), then press **Save**.
    image:
      src: media/shared/medinfo/android-fill.svg
      alt: 'Two phones. 1: on the left, in the safety settings, the row with a heart, outlined. 2: on the right, several filled-in boxes, outlined.'
      marked: [Medical info]
      unmarked: {Save: later}
    tip: In the Safety app, press “Medical information” and choose what to fill in.
  - title: Open the Medical ID
    kind: do
    only: [iphone]
    away: true
    text: Open the **Health** app. At the top, press your picture (1), then **Medical ID** (2).
    image:
      src: media/shared/emergency/iphone-health.svg
      alt: 'Two iPhones. 1: in the app, at the top right, the round picture, outlined. 2: in the next window, the row with a red star, outlined.'
      marked: [Medical ID]
      unmarked: {Health: earlier}
    tip: Health is the white app with a red heart.
  - title: Write your health information
    kind: do
    only: [iphone]
    away: true
    text: Press **Edit** or **Get Started**. In the boxes, write your illnesses, allergies and medicines (1). At the top, press **Done** (2).
    image:
      src: media/shared/medinfo/iphone-fill.svg
      alt: 'The Medical ID editing page on a phone. 1: several filled-in boxes, outlined. 2: at the top right, a button, outlined.'
      marked: [Done]
      unmarked: {Edit: earlier, Get Started: earlier}
    tip: Scroll to the bottom; the “Show When Locked” switch must be on.
---
Started new medicines, or stopped some? Update the information on your phone.

The information shows on the locked screen only when that's turned on. The lesson [“A close person’s number on the locked screen”](lesson:60-emergency-contact) shows how to turn it on. It also adds a close person's number there.
