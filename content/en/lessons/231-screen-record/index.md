---
# Device lesson: a screen recording, a short video of what happens on the phone's screen, sent to the person who
# helps. Not learner text. Why: "the phone is doing something strange" is hard to explain in words; a 20-second
# recording shows a son or daughter, a colleague or the repair shop exactly what happens. The phone can already do
# it: nothing to sign in to, nothing to install.
# Next door: lesson 31 (a screenshot is one still picture; this one moves, and is tried on this very page too),
# lesson 197 (don't install a program that lets a "helper" control the phone: a recording holds only what you show),
# lesson 123 (the share window, the same words), lessons 102 and 70 (chat apps).
# Facts (read 2026-12-27):
# - Android / Pixel (https://support.google.com/android/answer/9075928, "Take a screenshot or record your screen on
#   your Android device"; the same on https://support.google.com/pixelphone/answer/14639773): swipe down twice from
#   the top of the screen; tap "Screen record" (not there: swipe right, or tap Edit and drag it into Quick
#   Settings); choose what to record (one app or the entire screen) and tap "Start"; the recording begins after the
#   countdown; "To stop recording, swipe down from the top of the screen and tap the Screen recorder notification";
#   the video is in the Photos app: Collections › On this device › Movies.
# - The system's own words (AOSP, packages/SystemUI/res/values/strings.xml,
#   https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/packages/SystemUI/res/values/strings.xml;
#   a translation takes its own from values-<code>/strings.xml beside it):
#   quick_settings_screen_record_label "Screen record", screenrecord_permission_dialog_option_text_entire_screen
#   "Record entire screen", screenrecord_continue "Start", screenrecord_stop_label "Stop" (the button on the line
#   "Recording screen"), screenrecord_stop_dialog_button "Stop recording"; the tile's name "Screen record" is the
#   help page's. The window "Record your screen?" itself warns: "When you're recording your entire screen, anything
#   shown on your screen is recorded": hence the one calm line in step 1.
# - Samsung (https://www.samsung.com/uk/support/mobile-devices/record-and-capture-your-galaxy-phone-screen/,
#   updated 2026-10-21): swipe down for the Quick panel; "Screen recorder" (a video camera sign); "Start recording";
#   a three-second countdown; the Stop sign in the toolbar at the top right; the video is in the Gallery app
#   (Screen recordings). Not there: swipe down again on the buttons.
# - iPhone (https://support.apple.com/102653, 2026-09-14): swipe down from the top-right corner, tap the gray Record
#   button, wait for the three-second countdown; "Exit Control Center to record your screen"; to stop, tap the Screen
#   Recording button at the top of the screen, then Stop; the video is in the Photos app. The iPhone guide, read
#   in its Lithuanian edition (https://support.apple.com/lt-lt/guide/iphone/iph52f6e1987/ios; the English page gave
#   only its menu to the reader's tool): on models with a Dynamic Island tap the red circle, then the stop sign; on
#   others the red timer at the top left, then Stop; recordings are under Collections › Media Types, in the album of
#   screen recordings. Adding the button: the add sign in Control Center, then the key that adds a control
#   (https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios). The English names in the tips ("Add a
#   Control", "Screen Recording", "Media Types", "Screen Recordings") were not read on an English page that day:
#   see unverified.
# - Unless you change it, a recording has no sound of your voice (both phones switch the microphone on
#   separately), so the lesson leaves sound out, and the closing paragraph says to write the explanation in the
#   message.
# Steps 2 and 3 are done right here (away: none): the learner records this lesson's page, as lesson 31 has them
# take its screenshot.
# Translating: take the button words of your language from the same help pages (?hl=<code> for Google,
# samsung.com/<country>/support for Samsung, support.apple.com/<language> for Apple).
# All pictures are wordless drawings shared by every language (media/shared/screenrec/): Android's quick settings
# with the record button outlined, then a window with its blue button outlined; an iPhone's Control Center with the
# round button outlined, then the lesson's page with a red dot at the top; the page being scrolled and the stop
# button (Android: in the panel; iPhone: in the bar at the top, grown wider); the photos app with the recording
# outlined; the recording open with the share sign outlined, then the window with apps; for the test, a screen
# being recorded with a message dropping in (no marks).
id: 231-screen-record
status: published
order: 500
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "88a114a6cc51", practice: "b5da3a4403e0"}
unverified: "The Android, Samsung and iPhone words come from the makers' help pages and the system's own word files (2026-12-27); the iPhone names in the tips were not found on an English page; nobody has seen any of them on a real phone in this language"
title: Record your screen to show what is wrong
summary: Hard to describe what the phone is “doing wrong”? Record the screen and send the short video to the person who helps you.
minutes: 4
recipe: how-to
level: everyday
teaches: [screen-record]
uses: [screenshot, share-link]
skills: {screen-record: Record the screen and send the recording}
platforms: [android, iphone]
short:
  - On an Android phone, swipe down twice from the top of the screen. Press **Screen record** (on a Samsung, **Screen recorder**), then **Start**.
  - On an iPhone, swipe down from the top-right corner of the screen. Press the button with a dot in a circle.
  - Show what is wrong, then stop the recording. On an Android phone, swipe down and press **Stop**. On an iPhone, press the red dot at the top of the screen, then the small square.
  - The recording is in the app **Photos** or **Gallery**. Open it, press the share sign and send it to a chat.
  - Everything that was on the screen is in the recording, also messages that arrived just then. So watch it before you send it.
steps:
  - title: Why it helps
    kind: read
    text: The words “the phone is doing something strange” don't say what happened. A short screen recording shows it. Everything on the screen gets in, also arriving messages. So first close what others shouldn't see, and watch the recording before sending.
    compare:
      - text: Describe on a call what the screen shows
        why: It is hard to put into words, and the person helping has to guess.
        good: false
      - text: Let someone control your phone through a program
        why: They would see everything on the phone. A recording holds only what you show.
        good: false
      - text: Send a 20-second screen recording
        why: This works. The person sees what you press and what happens.
        good: true
  - title: Start recording
    kind: do
    only: [android]
    away: none
    text: |
      Try it here: record this page.

      Swipe down twice from the top of the screen (1) and press **Screen record** (2). If the phone asks what to record, choose “Record entire screen”. Press **Start** (3).
    image:
      src: media/shared/screenrec/start-android.svg
      alt: 'Two Android phones. On the left, the quick settings buttons. 1: an arrow down from the top of the screen. 2: the button with a dot in a circle, outlined. On the right, a window. 3: its blue button.'
      marked: [Screen record, Start]
    tip: The recording starts after a few seconds. On a Samsung, swipe down from the top-right corner. The button there is called “Screen recorder”, and “Start recording” starts it. Can't find the button? Swipe the buttons sideways, or press the pencil and drag the button next to the others.
  - title: Start recording
    kind: do
    only: [iphone]
    away: none
    text: |
      Try it here: record this page.

      Swipe down from the top-right corner of the screen (1). Press the button with a dot in a circle (2), then swipe up to return to the lesson. The recording starts after three seconds.
    image:
      src: media/shared/screenrec/start-iphone.svg
      alt: 'Two iPhones. On the left, Control Center. 1: an arrow down from the top-right corner. 2: the round button with a dot in a circle, outlined. On the right, the lesson''s page with a red dot at the top.'
      marked: [button with a dot in a circle]
    tip: No such button? In Control Center, press the plus, then “Add a Control”, and choose “Screen Recording”. A phone with a round button at the bottom? Open Control Center with a swipe up from the bottom of the screen.
  - title: Show it, then stop
    kind: do
    only: [android]
    away: none
    text: Scroll this page up and down, as if showing what is wrong. Then swipe down from the top of the screen (1) and press **Stop** (2). On a Samsung, press the small square at the top right.
    image:
      src: media/shared/screenrec/stop-android.svg
      alt: 'Two Android phones. On the left, a finger scrolls the page, a red sign at the top. 1: an arrow down from the top of the screen. On the right, the panel. 2: the button on the line with a red sign.'
      marked: [Stop]
    tip: Can't see “Stop”? Press the red sign at the top of the screen, then “Stop recording”.
  - title: Show it, then stop
    kind: do
    only: [iphone]
    away: none
    text: 'Scroll this page up and down, as if showing what is wrong. Then press the red dot at the top of the screen (1). The bar grows wider: press its small square (2).'
    image:
      src: media/shared/screenrec/stop-iphone.svg
      alt: 'Two iPhones. On the left, a finger scrolls the page. 1: the small bar with a red dot at the top, outlined. On the right, the bar grown wider. 2: its white button with a red square, outlined.'
    tip: No dot, but the clock at the top left has turned red? Press it, then “Stop”.
  - title: Find the recording and watch it
    kind: do
    only: [android]
    away: true
    text: Open the app “Photos”. At the bottom, press **Collections** (1), then **On this device** and **Movies**. Press the newest recording (2) and watch it. The other person sees the same. On a Samsung, the recording is in the app “Gallery”.
    image:
      src: media/shared/screenrec/find-android.svg
      alt: 'Two Android phones. On the left, the photos app. 1: the middle sign in the bar at the bottom, outlined. On the right, a folder of videos. 2: the first one, a small picture of the lesson''s page.'
      marked: [Collections]
      unmarked: {On this device: later, Movies: later}
    tip: Does the recording show something you don't want to show? Delete it and record again. In Samsung's “Gallery”, all such recordings are under “Albums”, then “Screen recordings”.
  - title: Find the recording and watch it
    kind: do
    only: [iphone]
    away: true
    text: Open the app “Photos”. The newest recording is at the very end (1). Press it and watch it. The other person sees the same.
    image:
      src: media/shared/screenrec/find-iphone.svg
      alt: 'Two iPhones. On the left, the photos app. 1: the last picture, a small picture of the lesson''s page, outlined. On the right, the recording open on the whole screen.'
    tip: Can't find it? Press “Collections”, then under “Media Types” press “Screen Recordings”. Does the recording show something you don't want to show? Delete it and record again.
  - title: Send the recording
    kind: do
    only: [android]
    away: true
    text: With the recording open, press the share sign, three joined dots (1). Choose the app you write to people in (2), then the person, and send it.
    image:
      src: media/shared/screenrec/send-android.svg
      alt: 'Two Android phones. On the left, the recording open. 1: the first sign at the bottom, three joined dots, outlined. On the right, a window with people and apps. 2: the blue app, outlined.'
    tip: No signs under the recording? Press the recording once, and they appear. Can't see your app? Swipe the apps sideways, the others are further on.
  - title: Send the recording
    kind: do
    only: [iphone]
    away: true
    text: With the recording open, press the share sign, a square with an arrow up (1). Choose the app you write to people in (2), then the person, and send it.
    image:
      src: media/shared/screenrec/send-iphone.svg
      alt: 'Two iPhones. On the left, the recording open. 1: the first sign at the bottom, a square with an arrow up, outlined. On the right, a window with people and apps. 2: the green app, outlined.'
    tip: No signs under the recording? Press the recording once, and they appear. Can't see your app? Swipe the apps sideways, the others are further on.
---
When something really doesn't work, start the recording, open that app and repeat what fails. A recording has no sound of your voice. So write in the message next to it what you expected to happen.
