---
# First-steps lesson: saving a phone's battery when it runs low. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open your phone's Settings app. Tap Battery and then Battery Saver"
#   (https://support.google.com/android/answer/7664692). Makers name the way there differently, so step 2 teaches
#   searching (the magnifying glass in Settings, as lessons 27 and 37 do). The switch's label was not read in a source, so
#   step 4 says "the switch at the top". Samsung calls it "Power saving" (Samsung's help).
# - iPhone (iOS 26): Settings › Battery › (iPhone 15 and later) Power Mode › Low Power Mode switch; when it is on, the
#   battery icon at the top "turns yellow" (https://support.apple.com/101604).
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/basics/battery-*.svg).
id: 46-battery-saver
status: published
order: 116
group: device
reviewed: 2026-12-24
translatedFrom: {lang: lt, source: "70293d38d93b", practice: "d4234784e797"}
title: Make your battery last longer
summary: Your phone is running low and home is far away? Turn on power saving mode, and the battery lasts longer.
minutes: 3
recipe: how-to
level: everyday
teaches: [battery-saver]
skills: {battery-saver: Make the battery last longer}
platforms: [android, iphone]
short:
  - On Android, open **Settings**, press the magnifying glass and type “saver” (“power” on Samsung). Open the line it finds and turn on the switch.
  - On iPhone, open **Settings**, then **Battery** (and **Power Mode**, if you see it). Turn on **Low Power Mode**.
  - Once the phone is charged, you can turn the same switch off.
steps:
  - title: When it helps
    kind: read
    text: Your phone is running low, but you still need it to call or find your way. Power saving mode makes it last longer.
    example:
      call:
        - them: Call me when you get to the station. I'll meet you.
        - me: Fine, but my phone's battery is low.
  - title: Find power saving mode
    kind: do
    only: [android]
    away: true
    text: |
      Open **Settings** and press the magnifying glass (1). Type “saver” and open **Battery Saver** (2).

      On a Samsung phone, type “power” and open the line about power saving.
    image:
      src: media/shared/basics/battery-open-android.svg
      alt: 'Two Android phones. 1: at the top of Settings, the search box with a magnifying glass is outlined. 2: in the results, the first line with a battery sign is outlined.'
      marked: [Battery Saver]
      unmarked: {Settings: earlier}
    tip: Nothing found? Type just “battery” and look for the line about saving.
  - title: Find power saving mode
    kind: do
    only: [iphone]
    away: true
    text: |
      Open **Settings** and press **Battery** (1). On a newer iPhone, also press **Power Mode** (2).
    image:
      src: media/shared/basics/battery-open-iphone.svg
      alt: 'Two iPhones. 1: in the Settings list, the line with a battery sign is outlined. 2: on the battery page, the line under the green bar is outlined.'
      marked: [Battery, Power Mode]
      unmarked: {Settings: earlier}
    tip: No “Power Mode” line? The switch is already on this page, so go on.
  - title: Turn it on
    kind: do
    only: [android]
    away: true
    text: Turn on the switch at the top (1). The phone saves power while this switch is on.
    image:
      src: media/shared/basics/battery-on-android.svg
      alt: 'An Android phone and its top line, enlarged. 1: a switch that is off is outlined. Below, the same switch is green, on.'
  - title: Turn it on
    kind: do
    only: [iphone]
    away: true
    text: Turn on **Low Power Mode** (1). The battery sign at the top turns yellow.
    image:
      src: media/shared/basics/battery-on-iphone.svg
      alt: 'An iPhone and its top line, enlarged. 1: a switch that is off is outlined. Below, the switch is green and the battery sign is yellow.'
      marked: [Low Power Mode]
---
Power saving mode deletes nothing. Once the phone is charged, you turn it off with the same switch.
