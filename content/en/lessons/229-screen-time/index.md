---
# Device lesson: see how long you used the phone today and which apps took that time. Not learner text.
# Why this lesson: people want to know where the hours go; the phone already counts, it only takes a look.
# Calm, no judging: the number is neither good nor bad. Limits (app timers, Downtime) only in tips. Not lesson
# 91: that one is about the time before the screen goes dark (Screen timeout).
# Facts checked (2026-12-26):
# - Android: Settings › Digital Wellbeing & parental controls; the chart shows how you used the device today,
#   tap the chart for more; the Screen time list; App timers (https://support.google.com/android/answer/9346420,
#   https://support.google.com/pixelphone/answer/9055704). Searching Settings for "wellbeing" finds the line
#   wherever it is in the list.
# - iPhone: Settings › Screen Time › the daily average chart › Week / Day (Apple iPhone User Guide, iOS 27,
#   https://support.apple.com/guide/iphone/iphbfa595995/ios). App & Website Activity, Downtime, App Limits
#   (https://support.apple.com/108806). The step does not name the "Daily Average" label: it says "the chart".
# Pictures: wordless drawings shared by every language (media/shared/screentime/), described in the lt lesson.
id: 229-screen-time
status: published
order: 498
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "8e1e1f904366", practice: "525fd84492eb"}
unverified: "Nobody has checked the line names and charts on a real phone"
title: See how much time you spend on your phone
summary: Wondering where the hours go? The phone counts by itself. See how long you used it today, and which apps took the time.
minutes: 2
recipe: how-to
level: confident
teaches: [screen-time]
skills: {screen-time: "See how much time you spend on your phone"}
platforms: [android, iphone]
short:
  - The phone counts by itself how long you used it today, and in which apps.
  - On an Android phone, open “Settings”, then “Digital Wellbeing & parental controls”, and press the chart.
  - On an iPhone, open “Settings”, then “Screen Time”, press the chart and choose “Day”.
  - The number is neither good nor bad. It only shows where the time goes.
steps:
  - title: How do you find out where the time goes?
    kind: read
    text: |
      The phone counts by itself how long the screen is on and which apps take that time. It doesn't judge. It only shows.
    compare:
      - text: Guess
        why: We are often wrong. Time on the phone passes without us noticing.
        good: false
      - text: Time it with a clock
        why: Too much effort, and you will still miss something.
        good: false
      - text: Look in the phone's settings
        why: That works. The phone has already counted. You only need to look.
        good: true
  - title: Open Digital Wellbeing
    kind: do
    only: [android]
    away: true
    text: Open **Settings**. In the search (1), type “wellbeing” and press **Digital Wellbeing & parental controls** (2).
    image:
      src: media/shared/screentime/open-android.svg
      alt: 'An Android phone''s Settings. Enlarged beside it: 1, the search box with a magnifying glass is outlined; 2, in the search results, the line with a circle sign is outlined.'
      marked: [search, Digital Wellbeing & parental controls]
      unmarked: {Settings: earlier}
    tip: Search found nothing? Scroll down the list of settings to the line with a circle sign.
  - title: Press the chart
    kind: do
    only: [android]
    away: true
    text: In the middle of the circle is today's time. Press the circle (1). At the top of the list is the app that took the most time (2).
    image:
      src: media/shared/screentime/chart-android.svg
      alt: 'An Android phone with a coloured circle, 2:45 in the middle. 1, the circle is outlined. Beside it, the next screen: a list of apps with the times 1:20, 0:50, 0:25, 0:10; 2, the first line is outlined.'
    tip: Want to limit an app? Digital Wellbeing has “App timers”.
  - title: Open Screen Time
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Screen Time** (1).
    image:
      src: media/shared/screentime/open-iphone.svg
      alt: 'An iPhone''s list of settings. Enlarged beside it: 1, the line with an hourglass sign is outlined.'
      marked: [Screen Time]
      unmarked: {Settings: earlier}
    tip: No chart? Screen Time is not on yet. Turn on App & Website Activity. The time is counted from today.
  - title: Press the chart
    kind: do
    only: [iphone]
    away: true
    text: Press the chart (1). At the top, choose **Day** (2). Below it you will see the apps and their time.
    image:
      src: media/shared/screentime/chart-iphone.svg
      alt: 'iPhone Screen Time: 2:45, seven bars. 1, the chart is outlined. Beside it, the next screen: 2, at the top, the right half of a two-part switch is outlined; below, apps and times 1:20, 0:50, 0:25.'
      marked: [chart, Day]
    tip: Want limits? Screen Time has “Downtime” and “App Limits”.
---
Videos, or maps on a trip, take a lot of time? That is common. What to do about it, and whether to do anything at all, is up to you.
