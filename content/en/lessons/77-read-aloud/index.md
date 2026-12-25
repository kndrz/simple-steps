---
# Device lesson: the phone reads the screen's text aloud. Not learner text.
# Why: a long letter, tired eyes or small text; listening is easier than reading.
# Facts (2026-12-25):
# - Android: Settings › Accessibility › Select to Speak › turn on the Select to Speak shortcut; start it with a two-finger
#   swipe up or the Accessibility button; tap the text or Play; the player has pause and speed
#   (https://support.google.com/accessibility/android/answer/7349565).
# - iPhone: Settings › Accessibility › Spoken Content › Speak Screen; start it by swiping down with two fingers from the
#   top of the screen; the controls have pause and speed (https://support.apple.com/guide/iphone/iph96b214f0).
# Speech can use online voices, so the lesson makes no claim that nothing is sent anywhere.
# A fork: check that your language has a voice on both phones (the iPhone step's tip says to look in Voices).
# Pictures: drawings without words, shared by every language (media/shared/basics/speak-*.svg, settings-search.svg).
id: 77-read-aloud
status: published
translatedFrom: {lang: lt, source: "abe984d9cfcf", practice: "f7245532bb09"}
order: 305
group: device
reviewed: 2026-12-25
unverified: "No one has checked the settings words, or whether every language has a voice on an iPhone, on a real phone"
title: Have your phone read text aloud
summary: A long letter, or tired eyes? Your phone reads the text out loud; you just listen.
minutes: 4
recipe: how-to
level: everyday
teaches: [read-aloud]
skills: {read-aloud: Turn on reading the screen aloud}
platforms: [android, iphone]
short:
  - In Settings, turn on reading aloud (Android, “Select to Speak”; iPhone, “Speak Screen”).
  - On an Android phone, press the blue person button and press the text.
  - On an iPhone, swipe down with two fingers from the top of the screen.
  - Too fast or too slow? Change the speed in the player.
steps:
  - title: Turn on reading aloud
    kind: do
    only: [android]
    away: true
    text: Open Settings. At the top, press the magnifying glass (1), type “Select to Speak” and open the first line (2). Turn on “Select to Speak shortcut”.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1, at the top of Settings, the search box with a magnifying glass, outlined. 2, after typing, the first line found, outlined.'
    tip: The phone asks whether to allow it? Allow it; otherwise it can't read the screen. Not found? Open “Accessibility” and look there.
  - title: Turn on reading aloud
    kind: do
    only: [iphone]
    away: true
    text: Open Settings. At the top, press the search box (1) and type “Speak Screen”. Open the line it finds and turn the switch on (2).
    image:
      src: media/shared/basics/speak-on-iphone.svg
      alt: 'Two iPhones. 1, at the top of Settings, the search box, outlined. 2, on the next page, a green switch that is on, outlined.'
    tip: Search finds nothing? Open “Accessibility”, then “Spoken Content”.
  - title: Listen to the text
    kind: do
    only: [android]
    away: true
    text: Open a letter or a news story. At the bottom right, press the blue button with a person (1). Press the line to start from, or the triangle, “Play” (2).
    image:
      src: media/shared/basics/speak-use-android.svg
      alt: 'Two Android phones with text. 1, at the bottom right, a blue round button with a person, outlined. 2, in a black player, a white triangle, outlined.'
    tip: No button? Swipe up with two fingers from the bottom of the screen.
  - title: Listen to the text
    kind: do
    only: [iphone]
    away: true
    text: Open a letter or a news story. Swipe down with two fingers from the very top of the screen (1). The phone starts reading. To stop, press pause in the small player (2).
    image:
      src: media/shared/basics/speak-use-iphone.svg
      alt: 'Two iPhones with text. 1, two fingers swipe down from the top of the screen. 2, in a small dark player, the pause sign, outlined.'
    tip: It reads with a strange accent? There may be no voice in your language. In the same place in Settings, in the line “Voices”, look for yours.
  - title: Choose the speed
    kind: do
    away: true
    text: Too fast or too slow? In the player, drag the slider (1) left for slower, right for faster.
    image:
      src: media/shared/basics/speak-speed.svg
      alt: A phone with text, a dark player at the bottom. 1, the white knob of a slider between a slow and a fast sign, outlined.
    tip: No slider? In the player, press the speed sign or “1x”.
---
The phone reads what's on your screen. Before it reads passwords or codes, think whether other people are near.
