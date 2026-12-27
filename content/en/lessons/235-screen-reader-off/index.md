---
# Device lesson: the phone starts saying everything aloud and presses "stop working": the screen reader came on by
# accident (TalkBack on Android, VoiceOver on an iPhone). Not learner text.
# Why: both volume buttons pressed in a pocket, three presses of the side button or a child's curious fingers turn the
# screen reader on. Then one touch only selects (a frame and a voice), and people think the phone is broken. Nothing
# is broken: one touch selects, two quick presses open, two fingers (three on an iPhone) scroll.
# Next door: lesson 77 (the opposite: reading aloud on purpose), lesson 27 (bigger letters, the same settings
# sections), lesson 134 (searching the settings), lesson 188 (TalkBack only mentioned).
# The lesson NEVER asks the learner to turn the screen reader on to practise. So steps 2 to 4 are kind: read ("if
# this happens, do that", docs/LESSONS.md "Step kinds"): when the phone is not talking, the same buttons turn the
# screen reader on. The only kind: do is step 5: turning the shortcut off is safe at any time. The practice is the
# Check yourself questions, each with a new example.
# Facts (read 2026-12-27):
# - Android (Google, "Turn off TalkBack", https://support.google.com/accessibility/android/answer/14252950?hl=en):
#   "Press and hold both volume keys for a few seconds. Listen for confirmation that TalkBack is turned off"; in the
#   settings: Settings › Accessibility › TalkBack › the "Use TalkBack" switch › "Turn off" in the confirmation;
#   "Touch the item with one finger, then double-tap anywhere on the screen with one finger"; to scroll, "Place 2
#   fingers on the screen and drag up or down"; the notifications bar opens "from the top of the screen, swipe down
#   with 2 fingers". Its last step, on the same page: Settings › Accessibility › TalkBack › turn off "TalkBack
#   shortcut" ("To make sure you don't accidentally turn on TalkBack in the future"). Gestures:
#   https://support.google.com/accessibility/android/answer/6151827?hl=en ("Select an item: Tap", "Activate:
#   Double-tap", "Scroll up or down: 2-finger swipe up or down"). Shortcuts:
#   https://support.google.com/accessibility/android/answer/7650693.
#   The voice command ("Hey Google, turn off TalkBack") is left out: the source language has no such command, and
#   the lesson keeps the same steps in every language.
# - Samsung (https://www.samsung.com/us/support/answer/ANS00092222, page date 2024-06-12): hold Volume up and Volume
#   down "for at least 3 seconds", which works only when the TalkBack shortcut is on; through the settings: swipe
#   down from the top with two fingers, touch the Settings icon and double-tap it, scroll with two fingers to
#   Accessibility, TalkBack, the switch at the top, "Turn off"; the shortcut is turned off under Accessibility ›
#   Advanced settings. On old phones (One UI before 3.1) the screen reader was called Voice Assistant: not in the
#   lesson.
# - iPhone (Apple's iPhone User Guide, iOS 27, read in its Lithuanian edition,
#   https://support.apple.com/lt-lt/guide/iphone/iph3e2e415f/ios; English edition:
#   https://support.apple.com/guide/iphone/iph3e2e415f/ios): Settings › Accessibility › VoiceOver, turn it on or
#   off; the Accessibility Shortcut, if VoiceOver is set on it; VoiceOver changes the gestures that control the
#   iPhone; a gesture that does not work is tried faster. The shortcut
#   (https://support.apple.com/guide/iphone/iph3e2e31a5/ios): Settings › Accessibility › Accessibility Shortcut;
#   triple-click the side button (Face ID) or the Home button. Gestures
#   (https://support.apple.com/guide/iphone/iph3e2e2281/ios): touch selects and speaks an item, a double-tap
#   activates it, a three-finger swipe up scrolls down one page. The Home Screen
#   (https://support.apple.com/guide/iphone/iph3e2e2329/ios): drag one finger up from the bottom edge of the screen
#   until the phone vibrates, then lift the finger. The English labels (Accessibility, VoiceOver, Accessibility
#   Shortcut) are Apple's own; the body of the English edition could not be opened on 2026-12-27, so unverified:
#   says so. Siri ("Turn off VoiceOver") is left out for the same reason as the Google command.
# - After a restart the screen reader is still on: it is a setting, not a fault. No help page says this sentence; it
#   is how both systems are known to behave (the comparison of step 1).
# Translating: take the settings words of your language from the same help pages (?hl=<code> for Google,
# samsung.com/<country>/support for Samsung, support.apple.com/<locale>/guide/iphone/... for Apple). Where Samsung
# names the accessibility section differently from Google in your language (as in Lithuanian), say so in step 4's
# text, as the source does. Your language's words for "tap" stay apart: one touch selects, two quick presses open.
# All pictures are wordless drawings shared by every language (media/shared/screenreader/): a talking phone with a
# frame around an app and sound waves, the volume buttons outlined (Android) or the side button with three dots
# (iPhone), next to it the quiet phone; the settings list with one line outlined (a person sign), then the screen
# reader's line (a speaker), a dot and two dots for "touch once, press twice", two or three fingers with an arrow
# for scrolling; the switch outlined while on and the right button of the confirmation window (Android), or the
# switch before and after (iPhone); the shortcut's switch (Android) and the line with a tick (iPhone); for the test,
# a talking phone with the frame (no marks).
id: 235-screen-reader-off
status: published
order: 504
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "4cd3602d9d62", practice: "3852cc3421df"}
unverified: "The settings words come from Google's, Samsung's and Apple's help pages (2026-12-27); nobody has seen them on a real phone in this language, and the body of Apple's English pages could not be opened that day"
title: The phone reads everything aloud? Turn off the screen reader
summary: 'Your phone started talking, and presses no longer work? It is not broken: the screen reader came on by accident. You turn it off in a minute.'
minutes: 4
recipe: how-to
level: everyday
teaches: [screen-reader-off]
skills: {screen-reader-off: Turn off a screen reader that came on by accident}
platforms: [android, iphone]
short:
  - The phone talks, and a touch only puts a frame around things? The screen reader came on by accident. The phone is not broken.
  - While the screen reader is on, touch once, then press twice quickly. Scroll a list with two fingers (three on an iPhone).
  - 'The quick way: on an Android phone, hold both volume buttons for about 3 seconds. On an iPhone, press the side button three times quickly. Do not do it when the phone is not talking: that is how the screen reader comes on.'
  - Did not work? On an Android phone, open the “Settings” app, then “Accessibility” › “TalkBack”, and turn off the switch at the top.
  - On an iPhone, open the “Settings” app, then “Accessibility” › “VoiceOver”, and turn off the switch.
steps:
  - title: The phone is not broken
    kind: read
    text: The phone says everything aloud, and a touch only draws a frame? The screen reader, a help for people who cannot see the screen, came on by accident. While it is on, one touch selects, and two quick presses open.
    compare:
      - text: Turn the phone off and on again, or take it to a repair shop
        why: 'The phone still talks after it starts again: the screen reader does not turn off by itself. There is nothing to repair.'
        good: false
      - text: Touch once, then press twice quickly
        why: 'That is how a talking phone is controlled: you open the settings and turn the screen reader off.'
        good: true
  - title: The quick way
    kind: read
    only: [android]
    text: 'Is the phone talking? Hold both volume buttons together (1) for about 3 seconds. The phone says TalkBack is off, and the frame goes away. Never do this while the phone is quiet: that is how the screen reader comes on.'
    image:
      src: media/shared/screenreader/quick-android.svg
      alt: 'Two Android phones. The left one talks: sound waves next to it, a green frame around an app. 1: the volume buttons on the side outlined, two arrows pointing at them. The right one is quiet, no frame.'
    tip: Nothing changed? This way works only when the TalkBack shortcut is on. Then turn the screen reader off in the settings. The next two steps show how.
  - title: The quick way
    kind: read
    only: [iphone]
    text: 'Is the phone talking? Press the side button three times quickly (1). The phone goes quiet, and the frame goes away. Never do this while the phone is quiet: that is how the screen reader comes on.'
    image:
      src: media/shared/screenreader/quick-iphone.svg
      alt: 'Two iPhones. The left one talks: sound waves next to it, a black frame around an app. 1: the side button outlined, three dots next to it. The right one is quiet, no frame.'
    tip: A phone with a round button at the bottom? Press that button three times. Nothing changed? This way works only when the “Accessibility Shortcut” is set up. Then turn the screen reader off in the settings. The next two steps show how.
  - title: Open the screen reader's settings
    kind: read
    only: [android]
    text: Touch whatever you want to open once, then press twice quickly. This way, open the **Settings** app, then the **Accessibility** section (1) and the **TalkBack** line (2). Scroll the list with two fingers.
    image:
      src: media/shared/screenreader/open-android.svg
      alt: 'Two Android phones. 1: in the settings list, the line with a person sign outlined; next to it a dot and two dots, below two fingers with an arrow. 2: on the next page, the first line outlined.'
    tip: Cannot see the “Settings” app? Swipe down from the top of the screen with two fingers, touch the cogwheel and press twice quickly.
  - title: Open the screen reader's settings
    kind: read
    only: [iphone]
    text: Touch whatever you want to open once, then press twice quickly. This way, open the **Settings** app, then the **Accessibility** section (1) and the **VoiceOver** line (2). Scroll the list with three fingers.
    image:
      src: media/shared/screenreader/open-iphone.svg
      alt: 'Two iPhones. 1: in the settings list, the line with a blue person sign outlined; next to it a dot and two dots, below three fingers with an arrow. 2: on the next page, the first line outlined.'
    tip: Another app is open? Slide one finger slowly up from the bottom edge of the screen until the phone vibrates, then lift the finger. On a phone with a round button at the bottom, press that button.
  - title: Turn the screen reader off
    kind: read
    only: [android]
    text: Touch the switch at the top, **Use TalkBack** (1), and press twice quickly. In the window that opens, press **Turn off** (2) in the same way. The phone goes quiet and listens to one press again.
    image:
      src: media/shared/screenreader/off-android.svg
      alt: 'Two Android phones. 1: at the top of the page, the switch outlined while it is on. 2: in the window that opened, the right button outlined.'
    tip: Did not work the first time? Press twice faster, as if you were knocking on a door.
  - title: Turn the screen reader off
    kind: read
    only: [iphone]
    text: Touch the **VoiceOver** switch (1) and press twice quickly. The switch turns grey, the phone goes quiet and listens to one press again.
    image:
      src: media/shared/screenreader/off-iphone.svg
      alt: 'Two iPhones. 1: at the top of the page, the green switch outlined while it is on. On the right, the same page with the switch grey, off.'
    tip: Did not work the first time? Press twice faster, as if you were knocking on a door.
  - title: So it does not happen again
    kind: do
    only: [android]
    away: true
    text: 'Open the **Settings** app, the **Accessibility** section, then **TalkBack**. If the **TalkBack shortcut** switch (1) is on, turn it off. Leave the switch at the top alone: it turns the screen reader on.'
    image:
      src: media/shared/screenreader/shortcut-android.svg
      alt: 'Two Android phones. 1: the second switch outlined while it is on; the switch at the top is off. On the right, the same page with both switches off.'
      marked: [TalkBack shortcut]
      unmarked: {Settings: earlier, Accessibility: earlier, TalkBack: earlier}
    tip: 'The switch is already off? There is nothing to change. No such switch on a Samsung phone? In “Accessibility”, open the advanced settings: they show which buttons turn TalkBack on.'
  - title: So it does not happen again
    kind: do
    only: [iphone]
    away: true
    text: Open the **Settings** app, then the **Accessibility** section. Near the bottom of the page, press **Accessibility Shortcut** (1). If the **VoiceOver** line (2) has a tick, press that line, and the tick goes away.
    image:
      src: media/shared/screenreader/shortcut-iphone.svg
      alt: 'Two iPhones. 1: near the bottom of the page, the line with a blue person sign outlined. 2: on the next page, in a list, the line with a blue tick outlined.'
      marked: [Accessibility Shortcut, VoiceOver]
      unmarked: {Settings: earlier, Accessibility: earlier}
    tip: 'No tick? There is nothing to change: three presses of the side button will not turn the screen reader on.'
---
A screen reader is not a fault: it is a help for people who cannot see the screen. If you ever need it, you turn it on in the same settings.
