---
# Phone lesson: holding the side button a little longer brings up the voice assistant (Gemini, Siri): take it off the
#   button. Not learner text.
# Why: the button gets held down in a pocket or in the hand, the phone starts listening, and it seems to act by itself.
# Facts (read 2026-12-28):
# - Gemini Apps help 16938321, "Remove Gemini from your power button": "Tap System > Gestures > Press and hold power
#   button"; "Select the action that you want when you press and hold the power button"; "'Digital assistant' opens
#   your default digital assistant app"; can't find it? Search for "power", "side button" or "gesture". The help
#   doesn't name the other action (the power menu).
# - Samsung help (stored copy): Advanced features > Side button > Press and hold: Gemini at first, can be changed to
#   the power off menu.
# - Apple iPhone User Guide iphc28624b81abc (iOS 27, read in Lithuanian): Settings > Siri > Requests, the switch to
#   activate Siri with the side button; for the voice, "Siri" or "Hey Siri" > Off. The English names below follow
#   that guide and weren't checked on an English screen (see unverified).
# Pictures: wordless drawings (media/shared/assistant/).
id: 409-assistant-button
status: published
unverified: "settings on Samsung and other phones may have other names; the English iPhone names follow the Lithuanian guide; the settings screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "ffe22b74772d", practice: "a9ea62f59ce9"}
order: 678
group: device
reviewed: 2026-12-28
title: Hold the side button and a voice assistant starts talking? Take it off the button
summary: Hold the side button a little longer, and Gemini or Siri comes on and starts listening to you. If you don't need that, you can take the assistant off the button.
minutes: 3
recipe: how-to
level: everyday
teaches: [assistant-button]
uses: [settings-search]
skills: {assistant-button: Take the voice assistant off the side button}
platforms: [android, iphone]
short:
  - Your phone isn't broken. Holding the side button a little longer brings up the voice assistant.
  - On Android, go to “Settings” › “System” › “Gestures” › “Press and hold power button”. Choose the power menu instead of the digital assistant.
  - On an iPhone, go to “Settings” › “Siri” › “Requests”. Switch off calling Siri with the side button.
steps:
  - title: What it looks like
    kind: read
    text: Hold the side button a little longer, and a box pops up at the bottom of the screen. The phone starts listening to you. That's the voice assistant, Gemini or Siri. It usually comes on by accident, when the button gets pressed in a pocket or in your hand.
    image:
      src: media/shared/assistant/side-key.svg
      alt: 'A phone with a home screen and a white box at the bottom, with a coloured stripe and a microphone. A finger holds down a button on the side of the phone.'
  - title: Take it off the button
    kind: do
    away: true
    only: [android]
    text: Open “Settings” › “System” › **Gestures** (1) › “Press and hold power button”. Instead of “Digital assistant”, choose the other action, the power menu (2).
    image:
      src: media/shared/assistant/android.svg
      alt: 'Two phones. 1: in the settings list, a line with a hand sign is ringed. 2: on the next screen, under a phone with its side button marked, two choices: the first is picked, the second is ringed.'
      marked: [Gestures]
    tip: Can't find it? Type “side button” or “power” into the settings search.
  - title: Take it off the button
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings”, press **Siri** (1), then “Requests”. Switch off **Press Side Button for Siri** (2).
    image:
      src: media/shared/assistant/iphone.svg
      alt: 'Two iPhone screens. 1: in a list, a line with a coloured circle is ringed. 2: on the next screen, a line with a switch that is on is ringed.'
      marked: [Siri, Press Side Button for Siri]
    tip: Siri answers though you didn't press the button? In the same place, choose “Off” for “Siri” or “Hey Siri”.
---
The phone started reading aloud everything on the screen? That's another setting: the [screen reader](lesson:235-screen-reader-off).
