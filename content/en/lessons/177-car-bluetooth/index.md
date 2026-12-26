---
# Everyday lesson: connect a phone to the car over Bluetooth. Not learner text.
# Why: calls with both hands on the wheel, music and spoken directions through the car's speakers.
# Neighbour: lesson 58 (headphones). The phone's words are the same; new here are the car's menu and the code.
# Facts (every page opened and read 2026-12-26):
# - The car's side, Kia manual (https://ownersmanual.kia.com/ivi/ccNC_Lite/AV/EUR/English/Phone_btconnect.html): "Park the
#   vehicle at a safe place before connecting a Bluetooth device"; Phone on the Home screen or the call button on the
#   steering wheel, "Add new"; the car's name shows on its screen; the code on the phone must match the code on the car's
#   screen, approve on the phone; the phone asks to allow access to contacts; later it connects automatically.
# - Tesla manual (read in Lithuanian, https://service.tesla.com/docs/Public/diy/model3/lt_lt/GUID-1E34B9B4-A9F2-4832-8BE9-307564974393.html):
#   the same number on both screens, confirm on the phone, allow contacts or not; there you pick the phone on the
#   car's screen (hence the tip of step 4).
# - Android (https://support.google.com/android/answer/9417604): swipe down, touch and hold Bluetooth, "Pair new device",
#   tap the name; asked for a passcode, try 0000 or 1234.
# - iPhone (https://support.apple.com/HT204091): Settings › Bluetooth, turn it on, tap the name. Cars
#   (https://support.apple.com/en-us/102521): "Most cars require a phone setup on the car display", details in the car's
#   manual; CarPlay shows on the car's display.
# - Translators: take the phone's menu names from Google and Apple help pages in your language.
# Pictures: wordless drawings shared by every language (media/shared/bluetooth/car-*.svg).
id: 177-car-bluetooth
status: published
translatedFrom: {lang: lt, source: "d421ad037337", practice: "841252c164b8"}
unverified: "The phone's and the car's words come from Google, Apple, Kia and Tesla help pages; nobody checked the Pair button, choosing the sound source or switching on the ignition on a real phone and car"
order: 417
group: device
reviewed: 2026-12-26
title: Connect your phone to the car
summary: Take calls with both hands on the wheel, and hear music and directions through the car's speakers. You connect it once.
minutes: 5
recipe: how-to
level: everyday
teaches: [car-bluetooth]
skills: {car-bluetooth: Connect a phone to the car}
platforms: [android, iphone]
short:
  - Connect the phone only while the car is parked in a safe place. Switch on the ignition.
  - On the car's screen, open the phone menu and add a new phone.
  - On the phone, open Bluetooth and press the car's name in the list.
  - The same code on the phone and on the car's screen? Confirm it. Not your car? Don't let it see your contacts.
  - Play a song. It comes from the car's speakers.
steps:
  - title: Get the car ready
    kind: do
    away: none
    text: Connect the phone only while the car is parked in a safe place. Switch on the ignition. On the car's screen, press the phone sign (1), then the line that adds a new phone (2).
    image:
      src: media/shared/bluetooth/car-menu.svg
      alt: "Two views of a car's screen. 1: the sign of a phone handset on the home screen, circled. 2: in the next view, the top line with a plus, circled."
    tip: Every car's menu is different. No phone sign? Look for Bluetooth in the settings. Not a touch screen? Use the buttons beside it. The car's manual shows the exact way.
  - title: Open Bluetooth on the phone
    kind: do
    only: [android]
    away: true
    text: Swipe down from the top of the screen (on a Samsung, from the top right corner). Hold your finger on the Bluetooth icon (1), then press **Pair new device** (2). A Samsung phone has no such line. The car shows in the list straight away.
    image:
      src: media/shared/bluetooth/car-bt-android.svg
      alt: 'Two Android phones. 1: the quick settings tile with the Bluetooth icon, circled. 2: in the next screen, the line with a plus, circled.'
      marked: [Pair new device]
    tip: Nothing in the list, and the switch at the top is off? Turn it on.
  - title: Open Bluetooth on the phone
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Bluetooth** (1). Is the switch off? Turn it on (2).
    image:
      src: media/shared/bluetooth/car-bt-iphone.svg
      alt: 'Two iPhones. 1: in the settings list, the line with the Bluetooth icon, circled. 2: in the next screen, the switch at the top, circled.'
      marked: [Bluetooth]
      unmarked: {Settings: earlier}
    tip: Settings is the grey gear on the Home Screen.
  - title: Choose the car
    kind: do
    away: true
    text: In a few seconds your car shows in the phone's list (1). Press it. More than one car there? Choose the name that your own car's screen shows.
    image:
      src: media/shared/bluetooth/car-list.svg
      alt: 'A list of devices on a phone. 1: the line with a car icon, circled. On the right it is shown bigger.'
    tip: Car not in the list? Open the phone menu on its screen again; it may have stopped waiting. Some cars list the phones they find. Then press yours on the car's screen.
  - title: Compare the code
    kind: do
    away: true
    text: The phone and the car's screen must show the same code. If it isn't your car, on Android first switch off contacts and call history. Then press **Pair** (1), and confirm on the car if it asks (2). Codes differ? Cancel.
    image:
      src: media/shared/bluetooth/car-code.svg
      alt: "The same code, 482 913, on a phone and on a car's screen. 1: the dark confirm button on the phone, circled. 2: the same button on the car's screen, circled."
      marked: [Pair]
    tip: An iPhone asks about contacts after pairing. For a car that isn't yours, choose **Don't Allow**. The codes differed? Start again. Asked to type a code? See if the car's screen shows one. If not, try 0000 or 1234.
  - title: Try it out
    kind: do
    away: true
    text: While still parked, play a song on the phone (1). It comes from the car's speakers. No sound? Choose Bluetooth in the car's music menu (sometimes “BT Audio”). While driving, answer calls with the car's button and leave the phone alone.
    image:
      src: media/shared/bluetooth/car-play.svg
      alt: "A phone playing a song. 1: the round play button, circled. An arrow leads to the car's screen, which shows the same song and a speaker sign."
    tip: Want the map on the car's screen too? Android Auto and CarPlay do that. The car's manual says whether your car has them.
---
Next time the phone connects by itself when you switch on the ignition. Just leave the phone's Bluetooth on. [Wireless headphones](lesson:58-bluetooth) connect to a phone in much the same way.

Returning a rented or borrowed car? Delete your phone in its phone menu. Your contacts and call history usually go with it.
