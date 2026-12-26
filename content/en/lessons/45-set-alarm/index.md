---
# First-steps lesson: an alarm in the Clock app. Not learner text.
# Facts checked 2026-12-24:
# - Android (Clock app by Google): "Tap Alarm", "tap Add", set the hour and minutes, "Tap OK"
#   (https://support.google.com/android/answer/2840926). On screen, Add is a plus key, so the text says **+**.
#   Samsung's Clock shows wheels and Save at the bottom (review, not yet seen on a real phone): a line in the
#   Android time step, in quotes.
# - iPhone (iOS 26): "Open the Clock app, then tap the Alarms tab. Tap the Add button" (a plus), set a time,
#   "Tap the Done button (the checkmark icon)" (https://support.apple.com/en-gb/118444). iOS 18 and older: "Tap
#   Save" (Apple's iOS 18 guide). The iPhone steps say "the alarm clock sign at the bottom" and "the checkmark",
#   so every language fits without the tab's word. 24-hour languages: drop the AM/PM sentences.
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/basics/alarm-*.svg).
id: 45-set-alarm
status: published
order: 114
group: device
reviewed: 2026-12-24
translatedFrom: {lang: lt, source: "256349401e6c", practice: "347872dd8eee"}
title: Set an alarm on your phone
summary: Your phone can remind you to get up, take your pills or leave on time. You set an alarm in a minute.
minutes: 3
recipe: how-to
level: everyday
teaches: [set-alarm]
skills: {set-alarm: Set an alarm on the phone}
platforms: [android, iphone]
short:
  - Open the **Clock** app.
  - On Android, press **Alarm**, then **+**. Set the time and press **OK**.
  - On iPhone, press the alarm clock sign at the bottom, then **+**. Set the time and press the checkmark at the top right.
  - At the time you set, the phone rings once, even when the screen is locked. To make it ring every day, choose the days of the week.
steps:
  - title: Why it helps
    kind: read
    text: An alarm is not only for the morning. It reminds you to take your pills, leave for the doctor or pick up the children.
    example:
      call:
        - them: Your appointment with the doctor is tomorrow at 10. Please be on time.
        - me: Thank you, I'll set an alarm for 9.
  - title: Open the alarms
    kind: do
    only: [android]
    away: true
    text: |
      Open the **Clock** app. Press **Alarm** (1), then **+** (2). On a Samsung phone, **+** is often at the top.
    image:
      src: media/shared/basics/alarm-add-android.svg
      alt: 'Two Android phones. 1: the bar at the bottom is enlarged, and its alarm clock sign is outlined. 2: in the list of alarms, the key with a plus at the bottom is outlined.'
      marked: [Alarm, +]
      unmarked: {Clock: earlier}
    tip: Can't find the app? On the home screen, swipe up and type “Clock”.
  - title: Open the alarms
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the **Clock** app. Press the alarm clock sign at the bottom (1), then **+** at the top (2).
    image:
      src: media/shared/basics/alarm-add-iphone.svg
      alt: 'Two iPhones. 1: the bar at the bottom is enlarged, and its alarm clock sign is outlined. 2: on the alarms page, the plus at the top right is enlarged and outlined.'
      marked: [+]
      unmarked: {Clock: earlier}
    tip: Can't find the app? On the home screen, swipe down and type “Clock”.
  - title: Set the time
    kind: do
    only: [android]
    away: true
    text: |
      On the round clock, press the hour, then the minutes (1). If you see AM and PM, pick the right one. Then press **OK** (2). The alarm shows in the list with its switch on.

      On a Samsung phone, turn the hours and minutes with your finger, then press “Save” at the bottom.
    image:
      src: media/shared/basics/alarm-time-android.svg
      alt: 'Two Android phones with a clock box. 1: the round clock is outlined. 2: with the time set, the key at the bottom right is outlined.'
      marked: [OK]
    tip: To make it ring every day, press the alarm in the list and choose the days of the week. Alarm not needed any more? Switch it off in the list.
  - title: Set the time
    kind: do
    only: [iphone]
    away: true
    text: |
      Turn the hours and minutes with your finger (1). Then press the checkmark at the top right (2). On an older iPhone it says “Save” there. If you see AM and PM, pick the right one. The alarm shows in the list with its switch on.
    image:
      src: media/shared/basics/alarm-time-iphone.svg
      alt: 'Two iPhones. 1: the highlighted row of hours and minutes is outlined. 2: at the top right, the checkmark in a blue circle is outlined.'
    tip: To make it ring every day, press the alarm in the list and choose the days of the week. Alarm not needed any more? Switch it off in the list.
---
An alarm rings once. For pills every day, press it in the list and choose the days of the week. The phone must be on, but it doesn't need the internet.
