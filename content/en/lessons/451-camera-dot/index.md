---
# Phone lesson: a green (or, on an iPhone, orange) dot lit up at the top of the screen: which app uses the camera or
#   microphone, and is that how it should be. Not learner text.
# Why: the dot scares people ("is someone watching me?"), though most often it's just the camera, a video call or
#   voice search. Neighbours: 156 (app permissions), 04 (scams).
# Facts (read 2026-12-28):
# - Android Help 13532937: when apps use the camera or microphone, a green indicator appears in the top-right corner
#   of the screen. Swipe down and tap the indicator to see which app or service uses them; tap again to manage
#   permissions. Some steps work only on Android 12 and up.
# - Samsung support (the green dot at the top of the screen): open the notification panel and tap the green dot.
# - Apple iPhone User Guide iph168c4bbd5: a green indicator when an app uses the camera (also the camera and
#   microphone together); orange when it uses the microphone without the camera; if an app used either recently, a
#   notice appears at the top of Control Center. Control Center opens with a swipe down from the top-right corner; on
#   an iPhone with a round button below the screen, with a swipe up from the bottom edge (lesson 437).
# Pictures: wordless drawings (media/shared/camdot/).
id: 451-camera-dot
status: published
unverified: "older Android phones may not show the dot; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "59c14f612e21", practice: "32d7e9c54fff"}
order: 720
group: safe
reviewed: 2026-12-28
title: A green dot at the top of the screen? See which app uses the camera
summary: A green or orange dot lit up at the top of your phone's screen? The phone is telling you an app is using the camera or microphone. Find out which one, and whether that's how it should be.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [camera-dot]
skills: {camera-dot: Recognise the camera and microphone dot}
platforms: [android, iphone]
short:
  - A green dot at the top of the screen means an app is using the camera or microphone right now. On an iPhone, an orange dot means the microphone only.
  - Taking photos, on a video call or searching by voice? Then that's how it should be.
  - "Which app? On Android, swipe down from the top of the screen and press the green sign. On an iPhone, open Control Center: its name is at the top."
  - Don't recognise the app? Take away its permission to use the camera and microphone.
steps:
  - title: What it looks like
    kind: read
    only: [android]
    text: A green sign with a camera or microphone appears in the top-right corner. After a few seconds, only a green dot stays (1). The phone is telling you an app is using the camera or microphone right now.
    image:
      src: media/shared/camdot/seen-android.svg
      alt: 'Two phone status bars with the time and signal icons. 1: in both, the green sign next to the signal bars is circled: long with a camera at the top, a small dot at the bottom.'
  - title: What it looks like
    kind: read
    only: [iphone]
    text: A dot lights up at the top of the screen, next to the signal bars. Green (1) means an app is using the camera. Orange (2) means it's using the microphone.
    image:
      src: media/shared/camdot/seen-iphone.svg
      alt: 'Two iPhone status bars with the time and signal icons. 1: in the top one, a green dot is circled. 2: in the bottom one, an orange dot in the same place is circled.'
  - title: The dot is on for no reason?
    kind: read
    text: The dot lit up, but you're not taking photos or talking to anyone. What do you do?
    compare:
      - text: Delete all your apps
        why: No need. Find that one app and take away its permission.
        good: false
      - text: See which app turned it on
        why: Good. Then you'll know whether it's an app you opened, or one to stop.
        good: true
  - title: See which app
    kind: do
    away: true
    only: [android]
    text: Swipe down from the very top of the screen and press the green sign with a camera or microphone (1). A box opens, showing which app is using them (2).
    image:
      src: media/shared/camdot/which-android.svg
      alt: 'Two phones. 1: in the pulled-down top panel, the green sign with a camera is circled, next to a down arrow. 2: on the next screen, a line in a box with a camera sign and the app name is circled.'
    tip: Press the app's line to open its permissions. There you can block the camera or microphone.
  - title: See which app
    kind: do
    away: true
    only: [iphone]
    text: Swipe down from the top-right corner of the screen (1) to open Control Center. At the top, a note shows which app is using or just used the camera or microphone (2).
    image:
      src: media/shared/camdot/which-iphone.svg
      alt: 'Two iPhone screens. 1: an arrow pointing down in the top-right corner is circled. 2: at the top of Control Center, a note with a green dot is circled.'
    tip: Is there a round button below the screen? Then Control Center opens with a swipe up from the bottom edge.
---
Don't recognise the app, or shouldn't it see and hear you? [Take away its permission](lesson:156-app-permissions).
