---
# Everyday lesson: connect wireless Bluetooth headphones to a phone. Not learner text.
# Facts checked 2026-12-25:
# - Android: swipe down from the top, touch and hold the Bluetooth icon › "Pair new device" › the device's name;
#   later, "Saved devices" (https://support.google.com/android/answer/9417604). Asked for a PIN? "0000" or "1234".
# - iPhone: Settings › Bluetooth, turn it on › tap the accessory's name in the list; if it is not there, put it in
#   pairing mode as its manual says (https://support.apple.com/HT204091).
# - Pairing mode: on most headphones, open the case and hold its button until the light blinks; the exact way is in
#   the headphones' manual (tip).
# - Translators: take the menu names from Google, Samsung and Apple help pages in your language.
# Pictures: wordless drawings shared by every language (media/shared/bluetooth/*.svg).
id: 58-bluetooth
status: published
translatedFrom: {lang: lt, source: "b13deda684f4", practice: "71294fe74b69"}
unverified: the phone menu names come from help pages, not from a real screen
order: 280
group: device
reviewed: 2026-12-25
title: Connect wireless headphones
summary: Bought wireless headphones? You pair them with your phone once, and later they connect by themselves.
minutes: 4
recipe: how-to
level: everyday
teaches: [pair-bluetooth]
skills: {pair-bluetooth: Connect wireless headphones to a phone}
platforms: [android, iphone]
short:
  - Open the headphones' case next to the phone. A window with the headphones popped up? Press its button, and that is it.
  - No window? Hold the case's button until the light blinks.
  - On an Android phone, swipe down from the top, hold the Bluetooth sign and press **Pair new device**.
  - On an iPhone, open **Settings** and press **Bluetooth**.
  - In the list, press your headphones' name.
steps:
  - title: How it works
    kind: read
    text: You pair the headphones with your phone once; later they connect by themselves. While pairing, the headphones look for the phone and their light (2) blinks. Most often you hold the case’s button (1) for that.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'An open headphone case with two earbuds. 1: the button at the bottom, circled. 2: the blinking light at the front, circled.'
  - title: Turn on pairing on the headphones
    kind: do
    away: none
    text: Put the headphones in the case and open the lid next to the phone. A window with the headphones popped up? Press its button, then press **Continue** until you reach the last step. If not, hold the case’s button (1) until the light (2) blinks.
    image:
      src: media/shared/bluetooth/earbuds-case.svg
      alt: 'An open headphone case with two earbuds. 1: the button at the bottom, circled. 2: the blinking light at the front, circled.'
    tip: 'Over-ear headphones without a case? Hold their power button until the light blinks. No button on the case? Look at the manual: sometimes you press the case twice.'
  - title: Open Bluetooth
    kind: do
    only: [android]
    away: true
    text: Swipe down from the top of the screen. Hold your finger on the Bluetooth sign (1), then press **Pair new device** (2).
    image:
      src: media/shared/bluetooth/bt-android.svg
      alt: 'Two Android phones. 1: the quick settings tile with the Bluetooth sign, circled. 2: in the next screen, the line with a plus, circled.'
      marked: [Pair new device]
    tip: No such line? On a Samsung phone the headphones show straight away under “Available devices”. Switch at the top off? Turn it on.
  - title: Open Bluetooth
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Bluetooth** (1). Is the switch off? Turn it on (2).
    image:
      src: media/shared/bluetooth/bt-iphone.svg
      alt: 'Two iPhones. 1: in the settings list, the line with the Bluetooth sign, circled. 2: in the next screen, the switch at the top, circled.'
      marked: [Bluetooth]
      unmarked: {Settings: earlier}
    tip: Settings is the grey gear on the Home Screen.
  - title: Choose the headphones
    kind: do
    away: true
    text: In a few seconds your headphones’ name shows in the list (1). Press it. If the phone asks, press “Pair”.
    image:
      src: media/shared/bluetooth/bt-list-phone.svg
      alt: 'A list of devices on a phone. 1: the line with a headphones icon, circled. On the right it is shown bigger.'
    tip: Asked for a PIN? Type 0000 or 1234. Headphones not in the list? Hold the case’s button again.
  - title: Listen
    kind: do
    away: true
    text: 'By the headphones’ name it now says they are connected (1). Play a song: the sound goes to them. Next time, just open the case, with Bluetooth on. When they are back in the case, the sound returns to the phone.'
    image:
      src: media/shared/bluetooth/bt-connected-phone.svg
      alt: 'A list of devices on a phone. 1: the first line, with a headphones icon and a short word at its end, circled. On the right it is shown bigger.'
    tip: Sound still on the phone? Open Bluetooth again and press your headphones’ name in the list.
---
You can pair headphones with a computer too: [Connect wireless headphones to a computer](lesson:238-headphones-computer) shows how.
