---
# Lesson: turn on automatic time on the phone. Not learner text.
# Translated from the Lithuanian lesson. Why: after a flat battery, a trip, or when someone turned automatic time off,
#   the phone's clock runs fast or slow. Then alarms ring at the wrong time, reminders come late, and some websites and
#   banking apps won't open (Chrome says "Your clock is behind"). One switch is enough. Next door: 432 (the connection
#   warning), 234 (another city's time), 45 (alarm), 134 (the Settings search).
# Facts (read 2026-12-28):
# - Apple, "If you can't change the time or time zone on your Apple device" (https://support.apple.com/101619,
#   published 2026-01-27): Settings > General > Date & Time > Set Automatically; the phone needs the internet; the
#   switch can be dimmed by a Screen Time passcode or company restrictions.
# - Google Android Help, "Set time, date and time zone" (https://support.google.com/android/answer/2841106): Change date
#   and time; the switches "Automatic date and time" and "Automatic time zone". Other makers' words differ, so the step
#   teaches the Settings search: "date" finds both the date and time page and the switch.
# - Chrome's clock error ("Your clock is behind", "Your clock is ahead"): the strings of a real Chromium 159 and Chrome
#   Help 95669.
# Pictures: new wordless drawings in media/shared/autotime/; the Android search drawing is lessons 27 and 139's
#   media/shared/basics/settings-search.svg with the same alt text. No country facts.
id: 431-auto-time
status: published
unverified: "The Android switch's name comes from Google's help page and may differ on other makers' phones; nobody has seen it on a real screen"
order: 700
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "b92762dae607", practice: "7356c6290817"}
title: The phone shows the wrong time? Turn on automatic time
summary: Alarms ring at the wrong time and some websites won't open? Turn on automatic time, and the phone always shows the right time, even when the clocks change.
minutes: 2
recipe: how-to
level: everyday
teaches: [auto-time]
skills: {auto-time: Keep the right time on the phone}
uses: [settings-search]
platforms: [android, iphone]
short:
  - On Android, open the **Settings** app, type “date” in the search and choose the date and time settings.
  - Turn on the “Automatic date and time” switch.
  - On an iPhone, open the **Settings** app, press **General**, then **Date & Time**. Turn on the “Set Automatically” switch.
  - Still wrong? Connect to the internet and restart the phone.
steps:
  - title: Why the time matters
    kind: read
    text: |
      The phone's clock is fast or slow. Then alarms ring at the wrong time, reminders come late, and some websites and banking apps may not open. What do you do?
    compare:
      - text: I set the right time
        why: It works, but you'll have to fix it again when the clocks change.
        good: false
      - text: I turn on automatic time
        why: Right. The phone gets the exact time from the mobile network or the internet.
        good: true
  - title: Find the date and time settings
    kind: do
    only: [android]
    away: true
    text: Open the **Settings** app and press the magnifier at the top (1). Type “date” and press the line with the words “date and time” (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1: the search field with a magnifying glass at the top of Settings, circled. 2: after typing, the first line found, circled.'
      marked: [magnifier]
      unmarked: {Settings: earlier}
    tip: Nothing found? Type “time”.
  - title: Open Date & Time
    kind: do
    only: [iphone]
    away: true
    text: Open the **Settings** app and press **General** (1). Then press **Date & Time** (2).
    image:
      src: media/shared/autotime/iphone.svg
      alt: 'Two iPhones. 1: in Settings, the line with a grey cog, outlined. 2: on the next page, a line in the middle of the list, outlined.'
      marked: [General, Date & Time]
      unmarked: {Settings: earlier}
  - title: Turn on automatic time
    kind: do
    away: true
    text: Turn on the “Automatic date and time” switch (1); on an iPhone, “Set Automatically”. The switch turns coloured, and the time at the top of the screen corrects itself within moments (2).
    image:
      src: media/shared/autotime/switch.svg
      alt: 'A phone with a settings page. 1: a coloured switch with its knob on the right, outlined. 2: the clock at the top of the screen, outlined.'
    tip: The minutes are right but the hour is wrong? On Android, also turn on the “Automatic time zone” switch.
  - title: Still wrong?
    kind: read
    text: |
      Automatic time needs a connection. Connect to Wi-Fi or turn on mobile data, then restart the phone.
    tip: The switch is grey and won't move? Your workplace may manage the phone, or someone has set limits on it; ask whoever set them.
---
The browser says “Your clock is behind”? Once the time is right, the website will open. Why browsers show such warnings is explained in the lesson [“The browser says “Your connection is not private”? Don't go on”](lesson:432-not-private).

Want to see another city's time too? The lesson [“Add another city to your phone's clock”](lesson:234-world-clock) shows how.
