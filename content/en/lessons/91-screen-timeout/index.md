---
# Device lesson: make the time before the screen goes dark (and an iPhone locks) longer. Not learner text.
# Why this lesson: the screen goes dark while someone is still reading a recipe or a letter, so they keep
# touching it or unlocking the phone again. One setting fixes it, and the phone's lock stays.
# Facts (2026-12-26):
# - Pixel: Settings › Display & touch › Screen timeout; the option Screen attention "prevents your screen from
#   turning off if you're looking at it" (https://support.google.com/pixelphone/answer/2818748).
# - Samsung: the step teaches the Settings search, so it works whatever the menu above the line is called; the tip
#   sends to Display.
# - iPhone: Settings › Display & Brightness › Auto-Lock; the last choice is Never; with Low Power Mode on, Auto-Lock
#   is limited to 30 seconds (iOS strings: Preferences.app · Display & Brightness, DisplayAndBrightnessSettings ·
#   AUTOLOCK, NEVER, AUTOLOCK_LPM_FOOTER).
# A fork: take the words from your country's Google help page and iOS strings (applelocalization.com), and the word
# to type in the Android search from your language's name of Screen timeout.
# Pictures: drawings without words, shared by every language (media/shared/screen/): Android Settings with the
# search outlined and a result with a timer sign; a list of times (0:15 … 30:00) with 5:00 chosen; iPhone Settings with the sun line,
# and the display page with the line under the brightness slider; a list of times with a tick beside 5; for
# question 2, the same display page with a grey line and 30, and a yellow battery.
id: 91-screen-timeout
translatedFrom: {lang: lt, source: "546b0852d1e4", practice: "83183b9c6b4f"}
status: published
order: 323
group: device
reviewed: 2026-12-26
unverified: "The Android line's name comes from Google's Pixel help; nobody checked it on a Samsung phone in your language"
title: Keep the screen on while you read
summary: The screen goes dark while you're still reading a recipe or a letter? Make the time longer in Settings. It takes a minute.
minutes: 2
recipe: how-to
level: start
teaches: [screen-timeout]
skills: {screen-timeout: Make the screen stay on longer}
platforms: [android, iphone]
short:
  - On an Android phone, open **Settings**, type “timeout” in the search and press “Screen timeout”.
  - On an iPhone, open **Settings**, press **Display & Brightness**, then **Auto-Lock**.
  - Choose 5 minutes. That is enough time to read, and the phone still locks by itself.
  - While Low Power Mode is on, an iPhone's screen goes dark after 30 seconds.
steps:
  - title: How long to choose?
    kind: read
    text: |
      The screen goes dark when you haven't touched the phone for a while. You can make that time longer.
    compare:
      - text: 30 seconds
        why: Too short. The screen goes dark while you read.
        good: false
      - text: 5 minutes
        why: That works. Time to read, and a phone left lying about still locks by itself.
        good: true
      - text: Never (iPhone only)
        why: The battery runs down fast, and anyone can use a phone left lying about.
        good: false
  - title: Find the screen timeout
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type “timeout” and press the line “Screen timeout” (2).
    image:
      src: media/shared/screen/timeout-find-android.svg
      alt: 'Two Android phones. 1: at the top of Settings, the search box with a magnifying glass is outlined. 2: in the search results, the first line, with a timer sign, is outlined.'
      marked: [magnifying glass]
      unmarked: {Settings: earlier}
    tip: Nothing found? Open “Display” and look there for a line with a time.
  - title: Choose 5 minutes
    kind: do
    only: [android]
    away: true
    text: Choose 5 minutes (1). From now on the screen stays on for 5 minutes after your last touch.
    image:
      src: media/shared/screen/timeout-pick-android.svg
      alt: 'A phone with a list of times: 0:15, 0:30, 1:00, 2:00, 5:00, 10:00, 30:00, and part of the list enlarged beside it. 1: the line with 5:00 and a filled circle is outlined.'
    tip: A Pixel phone also has “Screen attention”. The screen stays on while you look at it.
  - title: Open Auto-Lock
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Display & Brightness** (1). Further down, press **Auto-Lock** (2).
    image:
      src: media/shared/screen/autolock-open-iphone.svg
      alt: 'Two iPhone screens. 1: in Settings, the line with a sun sign is outlined. 2: on the next screen, the line under the brightness slider is outlined.'
      marked: [Display & Brightness, Auto-Lock]
      unmarked: {Settings: earlier}
    tip: Can't see the line? Scroll down. It is under the brightness slider.
  - title: Choose 5 minutes
    kind: do
    only: [iphone]
    away: true
    text: Choose 5 minutes (1). A tick appears beside it. From now on the screen stays on for 5 minutes after your last touch.
    image:
      src: media/shared/screen/autolock-pick-iphone.svg
      alt: 'An iPhone screen with a list of times: 30, 1, 2, 3, 4, 5, and a last line without a number. 1: the line with the number 5 and a blue tick is outlined.'
    tip: The screen still goes dark after 30 seconds? Low Power Mode is on. While it is on, you can't choose more.
---
Reading for a long time? Touch the screen now and then: the time starts again. When you're done, lock the phone with the side button. A locked phone is only safe if unlocking it needs a PIN (lesson 49).
