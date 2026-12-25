---
# Everyday lesson: a close person's number on the locked phone screen (emergency contact). Not learner text.
# Facts checked 2026-12-25:
# - iPhone (https://support.apple.com/105072): Health › your picture › "Medical ID" › "Get Started" or "Edit" ›
#   "Emergency Contacts" › "Add Emergency Contact" › "Done"; "Show When Locked" at the bottom. On the locked screen:
#   swipe up (or press the Home button) › "Emergency" › "Medical ID".
# - Samsung (https://www.samsung.com/uk/support/mobile-devices/how-to-use-galaxy-device-in-an-emergency-to-contact-emergency-contacts-and-view-important-medical-information/):
#   Settings › "Safety and emergency" › "Emergency contacts" › "Add member" › "Done"; switch "Show on Lock screen".
#   On the locked screen: "Emergency call".
# - Other Android phones (https://support.google.com/android/answer/9319337): the Safety app › "Your info" ›
#   "Emergency contacts" › "Add contact"; "Emergency info access" › "Show when locked". On the locked screen:
#   swipe up › "Emergency" › "View emergency info".
# - Translators: take the menu names from Apple, Samsung and Google help pages in your language.
# Pictures: wordless drawings shared by every language (media/shared/emergency/*.svg).
id: 60-emergency-contact
status: published
translatedFrom: {lang: lt, source: "c239471955b4", practice: "a594407b0ce0"}
unverified: the phone menu names come from help pages, not from a real screen
order: 285
group: safe
reviewed: 2026-12-25
title: A close person’s number on the locked screen
summary: An accident, or a lost phone? Someone else will see on the locked screen whom to call.
minutes: 4
recipe: how-to
level: everyday
teaches: [emergency-contact]
skills: {emergency-contact: Add a close person to the locked screen}
platforms: [android, iphone]
short:
  - Your phone can show a close person’s number even when it is locked. Your code stays secret.
  - On an iPhone, open **Health**, press your picture and **Medical ID**.
  - On a Samsung phone, open **Settings** and **Safety and emergency**; on others, the Safety app.
  - Add the person and turn on showing them on the locked screen.
  - 'Check it on the locked screen: on an iPhone, “Emergency” and “Medical ID”; on a Samsung, “Emergency call” and the green dial-pad sign.'
steps:
  - title: How it works
    kind: read
    text: The locked screen has an “Emergency” button (1). Anyone who presses it sees your close person (2) and can call them, without your code. The code stays secret.
    image:
      src: media/shared/emergency/lock-emergency.svg
      alt: 'Two phones. Left, the locked screen with a keypad for the code; 1: the button at the bottom, circled. Right, the emergency information; 2: the line at the top with a person sign and a heart, circled.'
  - title: Open the safety settings
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press **Safety and emergency** (1), the line with a red shield sign.
    image:
      src: media/shared/emergency/android-safety.svg
      alt: 'A list of settings on a phone. 1: the line with a red shield sign, circled.'
      marked: [Safety and emergency]
      unmarked: {Settings: earlier}
    tip: No such line? On other phones, open the Safety app, then “Your info”.
  - title: Open your Medical ID
    kind: do
    only: [iphone]
    away: true
    text: Open the **Health** app. At the top, press your picture (1), then **Medical ID** (2).
    image:
      src: media/shared/emergency/iphone-health.svg
      alt: 'Two iPhones. 1: the round picture at the top right of the app, circled. 2: in the next window, the line with a red star, circled.'
      marked: [Medical ID]
      unmarked: {Health: earlier}
    tip: Health is the white app with a red heart. You see “Get Started”? Press it.
  - title: Add your close person
    kind: do
    only: [android]
    away: true
    text: Press “Emergency contacts”. Then **Add member** (1), choose the person and press **Done**.
    image:
      src: media/shared/emergency/android-add.svg
      alt: 'A contacts page on a phone. 1: the line with a plus, circled.'
      marked: [Add member]
      unmarked: {Done: later}
    tip: In the Safety app it is “Emergency contacts”, then “Add contact”.
  - title: Add your close person
    kind: do
    only: [iphone]
    away: true
    text: Press **Edit**. Scroll to “Emergency Contacts” and press **Add Emergency Contact** (1). Choose the person.
    image:
      src: media/shared/emergency/iphone-add.svg
      alt: 'An edit page on a phone. 1: the line with a green plus, circled.'
      marked: [Add Emergency Contact]
      unmarked: {Edit: earlier}
    tip: The phone asks who the person is to you. Choose, for example, “Spouse” or “Friend”. The other fields are optional.
  - title: Show it on the locked screen
    kind: do
    only: [android]
    away: true
    text: On the same page, turn on the **Show on Lock screen** switch (1).
    image:
      src: media/shared/emergency/android-show-locked.svg
      alt: 'A contacts page on a phone. 1: the switch at the top, circled.'
      marked: [Show on Lock screen]
    tip: In the Safety app it is “Emergency info access”, then “Show when locked”.
  - title: Show it on the locked screen
    kind: do
    only: [iphone]
    away: true
    text: Scroll to the bottom and turn on **Show When Locked** (1). At the top, press **Done**.
    image:
      src: media/shared/emergency/iphone-show-locked.svg
      alt: 'The bottom of an edit page on a phone. 1: the first switch, circled.'
      marked: [Show When Locked]
      unmarked: {Done: later}
  - title: Check it
    kind: do
    only: [android]
    away: true
    text: Don’t dial anything. Lock the phone and swipe up. Press “Emergency call” (1), then the green dial-pad sign. You see your close person (2)? That’s it.
    image:
      src: media/shared/emergency/lock-emergency.svg
      alt: 'Two phones. Left, the locked screen with a keypad for the code; 1: the button at the bottom, circled. Right, the emergency information; 2: the line at the top with a person sign and a heart, circled.'
    warning: Called by mistake? Say it was a mistake.
    tip: 'On other phones: “Emergency”, then “View emergency info”.'
  - title: Check it
    kind: do
    only: [iphone]
    away: true
    text: Don’t dial anything. Lock the phone and swipe up. At the bottom, press “Emergency” (1), then “Medical ID”. You see your close person (2)? That’s it.
    image:
      src: media/shared/emergency/lock-emergency.svg
      alt: 'Two phones. Left, the locked screen with a keypad for the code; 1: the button at the bottom, circled. Right, the emergency information; 2: the line at the top with a person sign and a heart, circled.'
    warning: Called by mistake? Say it was a mistake.
    tip: A phone with a button at the bottom? Press it instead of swiping.
---
In the same place you can add allergies or medicines. Anyone who presses “Emergency” sees them, medics too.
