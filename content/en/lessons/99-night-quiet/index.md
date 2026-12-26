---
# Device lesson: Do Not Disturb at night on a schedule, with close people let through. Not learner text.
# Lesson 50 (silent mode) is the manual one next door.
# Facts (2026-12-26):
# - Android (https://support.google.com/android/answer/9069335): Sound › Do Not Disturb › Turn on automatically ›
#   Add rule › Time; People – "block or allow calls"; "Allow repeat callers" (the same person twice within 15
#   minutes). Android 15 and later: Modes; Samsung: Do not disturb, Add schedule (not seen). So the text teaches
#   a search in Settings and names no exact menu path.
# - iPhone (https://support.apple.com/guide/iphone/iphd6288a67f/ios): Settings › Focus › Do Not Disturb; People –
#   who may notify you; Set a Schedule › Add Schedule › Time. The text says "the plus by the schedules".
# Translating: take the words in your language from the same pages (?hl=<code>, support.apple.com/<lang>-<country>/);
# the search word is the start of "Do Not Disturb" in your language.
# All pictures are wordless drawings shared by every language (media/shared/dnd/).
id: 99-night-quiet
status: published
order: 334
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "f59da974ca34", practice: "42b03920b7a3"}
unverified: "Nobody has seen the Samsung and iPhone schedule keys in this language on a real phone"
title: Let your phone go quiet at night by itself
summary: Night-time messages wake you, but you don't want to miss a call from family? The phone goes quiet by itself, and their calls still ring.
minutes: 4
recipe: how-to
level: everyday
teaches: [night-quiet]
uses: [silent-mode]
skills: {night-quiet: Set Do Not Disturb for the night}
platforms: [android, iphone]
short:
  - On an Android phone, search Settings for “disturb” and open Do Not Disturb.
  - On an iPhone, open “Settings” › “Focus” › “Do Not Disturb”.
  - Add a time, for example from 22:00 to 7:00.
  - Under “People”, let close family call you.
steps:
  - title: Why it helps
    kind: read
    text: Do Not Disturb silences messages and calls at night. The people you choose can still get through.
    example:
      call:
        - them: Did I wake you? I texted late last night.
        - me: No. My phone goes quiet at night by itself, but your call would have rung.
  - title: Open Do Not Disturb
    kind: do
    only: [android]
    away: true
    text: Open “Settings”. In the search box at the top, type “disturb” (1). Press the line with a moon sign (2).
    image:
      src: media/shared/dnd/dnd-open-android.svg
      alt: 'Two Android phones. 1: the search box at the top, outlined. 2: on the next screen, the first line with a moon sign, outlined.'
    tip: On newer Android phones it may be under “Modes”.
  - title: Set the time
    kind: do
    only: [android]
    away: true
    text: Find the schedule (“Turn on automatically” or “Schedule”) and press the plus (1). Set the start and end, for example 22:00–7:00, and the days (2).
    image:
      src: media/shared/dnd/dnd-time-android.svg
      alt: 'Two Android phones. 1: the line with a plus, outlined. 2: the times 22:00 and 7:00 with a moon and the days ticked, outlined.'
    tip: The schedule only works while its switch is on.
  - title: Let close family call
    kind: do
    only: [android]
    away: true
    text: Go back to Do Not Disturb and press “People” (1). For calls, choose starred contacts. Turn on “Allow repeat callers” (2).
    image:
      src: media/shared/dnd/dnd-people-android.svg
      alt: 'Two Android phones. 1: the line with a person sign, outlined. 2: on the next screen, under contacts with stars, the switch turned on, outlined.'
    tip: To star someone, open them in Contacts and press the star. Anyone who calls twice within 15 minutes gets through anyway.
  - title: Open Do Not Disturb
    kind: do
    only: [iphone]
    away: true
    text: Open “Settings” and press “Focus” (1), then “Do Not Disturb” (2).
    image:
      src: media/shared/dnd/dnd-open-iphone.svg
      alt: 'Two iPhones. 1: the Settings line with a moon sign, outlined. 2: on the next screen, the first line with a moon, outlined.'
    tip: Can't find it in Settings? Type “Focus” in the search box at the top.
  - title: Choose the people
    kind: do
    only: [iphone]
    away: true
    text: Press “People” (1) and add the family whose calls should get through (2).
    image:
      src: media/shared/dnd/dnd-people-iphone.svg
      alt: 'Two iPhones. 1: the line with a person sign, outlined. 2: the list of people added, outlined.'
    tip: Anyone who calls twice within 3 minutes gets through, even if they're not on the list.
  - title: Set the time
    kind: do
    only: [iphone]
    away: true
    text: Go back. Lower down, by the schedules, press the plus (1). Choose a time and set it, for example 22:00–7:00 (2).
    image:
      src: media/shared/dnd/dnd-time-iphone.svg
      alt: 'Two iPhones. 1: the line with a plus, outlined. 2: the times 22:00 and 7:00 with a moon and the days ticked, outlined.'
    tip: The schedule only works while its switch is on.
---
Do Not Disturb doesn't silence your alarm: it rings as usual.
