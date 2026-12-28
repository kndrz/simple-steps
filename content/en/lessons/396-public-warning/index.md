---
# Safety lesson: a public warning about danger on the phone (cell broadcast). Not learner text.
# Translated from the Lithuanian lesson. Why: the phone suddenly sounds loudly and shows a warning about a storm, a fire
#   or an air threat. Some people panic, others take it for an advert or a scam text and close it unread, and some turn
#   the warnings off. The lesson teaches reading the warning, following the instructions and checking that warnings are on.
# Facts (read 2026-12-28):
# - Alkas.lt (2024-04-17, https://alkas.lt/2024/04/17/paprastai-ir-aiskiai-kodel-ispejamuosius-pranesimus-kartais-gauna-ne-visi-gyventojai,
#   quoting a Tele2 expert): state warnings go out by cell broadcast to every phone in the area, not by SMS; the Fire and
#   Rescue Department uses them; Android (Samsung): Settings > Safety and emergency > Wireless emergency alerts > "Allow
#   alerts"; iPhone: Settings > Notifications > the government alert switches at the bottom.
# - Google Android Help (https://support.google.com/android/answer/9319337): Settings > Notifications > Wireless
#   emergency alerts.
# - Apple (https://support.apple.com/en-euro/102516): Settings > Notifications > the bottom of the screen; the alert has a
#   special sound like an alarm; some government alerts can't be turned off.
# - lt72.lt (the Lithuanian Fire and Rescue Department): the system is tested at least twice a year at 11:52 with the
#   sirens, announced in advance. LRT (2025-12-18): during the test, people were asked to turn on the radio or TV and
#   follow the instructions. These are country facts (country:).
# Pictures: new wordless drawings in media/shared/publicwarn/.
# Next door: 126 (call for help with the side buttons), 154 (ringer volume), 386 and 195 (fake texts).
id: 396-public-warning
status: published
unverified: "The Samsung menu words come from a 2024 article and Google's from its help page, not seen on a real screen; the iPhone's name for the alerts section in Lithuanian was not found, so it isn't named"
order: 665
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "c19110f5a037", practice: "dff39a3e18e2"}
countryChecked: [step 1 tip, step 5 tip]
title: Your phone sounded an alarm and shows a warning? Read it to the end
summary: The state warns every phone in an area about a storm, a flood or another danger. Read the warning and do what it says.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [public-warning]
skills: {public-warning: Understand a public warning on your phone}
platforms: [android, iphone]
short:
  - A loud alarm and a warning on the screen? It's the state warning every phone in the area about danger.
  - Read it to the end and follow the instructions.
  - The radio or TV will tell you more.
  - Don't turn warnings off. Check in your phone's settings that they're on.
country:
  step 1 tip: who sends public warnings and when the system is tested
  step 5 tip: where to hear more
steps:
  - title: What is it?
    kind: read
    text: The state can warn every phone in an area about a storm, a flood, a fire or another danger. The phone sounds a special alarm like a siren (1). A window with the warning appears on the screen (2).
    image:
      src: media/shared/publicwarn/what.svg
      alt: 'A phone with sound waves to its right. 1: the sound waves, outlined. 2: on the screen, a window with a warning sign and lines of text, outlined.'
    tip: The warnings come from the state's rescue or civil protection service. It tests the system now and then and announces the tests in advance.
  - title: What do you do?
    kind: read
    text: |
      In the evening, your phone sounds loudly. On the screen: a storm warning, and advice to stay at home.
    compare:
      - text: Close the window without reading it; it may be an advert
        good: false
        why: Warnings are sent when there's danger. Without reading it, you won't know what to do.
      - text: Read it to the end and follow the instructions
        good: true
        why: That works. The warning says what has happened and what to do.
  - title: Check that warnings are on
    kind: do
    only: [android]
    away: true
    text: Open the **Settings** app, press **Safety and emergency**, then **Wireless emergency alerts** (1). The **Allow alerts** switch (2) must be on.
    image:
      src: media/shared/publicwarn/android.svg
      alt: 'Two phones. 1: on the left, in the safety settings, a line with a yellow triangle sign, outlined. 2: on the right, at the top, a switch that is on, outlined.'
      marked: [Wireless emergency alerts, Allow alerts]
      unmarked: {Settings: earlier, Safety and emergency: earlier}
    tip: No such line? In the Settings app, press “Notifications”, then “Wireless emergency alerts”.
  - title: Check that warnings are on
    kind: do
    only: [iphone]
    away: true
    text: Open the **Settings** app and press **Notifications** (1). Scroll right to the bottom; the alert switches there (2) must be on.
    image:
      src: media/shared/publicwarn/iphone.svg
      alt: 'Two iPhones. 1: on the left, in the list of settings, a line with a red bell sign, outlined. 2: on the right, at the bottom of the list, a few switches that are on, outlined.'
      marked: [Notifications]
      unmarked: {Settings: earlier}
    tip: Some warnings can't be turned off; that's how it should be.
  - title: You got a warning
    kind: read
    text: |
      Read it to the end and follow the instructions, for example, stay at home and close the windows. The radio or TV will tell you more.
    tip: The public broadcaster's radio and TV give more information.
    warning: A message about danger asks you to pay or type in your details? It's a scam; a public warning never asks for money or details.
---
Someone close lives nearby and may have missed the warning? Call them and let them know.

Need urgent help? The lesson [“Call for help fast with the side buttons”](lesson:126-sos-call) shows how to call for it quickly.
