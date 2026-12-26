---
# Device lesson: a short video with the phone's camera, then sent in a chat. Not learner text.
# Why: a strange noise from the washing machine or the car is hard to describe, and a 20-second video lets the repair
# person hear it. Lesson 24 (a photo and sending it) is next door: the same words for the round button, the small
# picture next to it and the photo sign by the text box.
# Facts (read 2026-12-26):
# - iPhone (Apple's iPhone guide, its article on recording video, iOS 27; read in Lithuanian at
#   https://support.apple.com/lt-lt/guide/iphone/iph61f49e4bb/ios, the same article in English:
#   https://support.apple.com/guide/iphone/iph61f49e4bb/ios, whose text the reader could not reach that day): choose
#   Video to switch to video mode; the same Record button starts and stops it (the guide's picture puts it at the
#   bottom centre); to watch the video in Photos, press the thumbnail at the bottom. The app is Camera (as in lesson
#   24). The row of modes is above the round button, with Video left of the chosen Photo.
# - Pixel (https://support.google.com/pixelcamera/answer/7064897?hl=en): "If you're in Photo mode, switch to Video
#   mode" (both modes are signs, the video one "Open video mode"); "To start recording, tap Record"; "To stop
#   recording, tap Stop". No word on the screen, so the Pixel sentence teaches the sign.
# - Samsung (https://www.samsung.com/in/support/mobile-devices/camera-modes-in-samsung-galaxy-smartphones, updated
#   2025-11-25): "VIDEO" in the list of shooting modes, then the record button; "STOP" stops it. Videos go to the
#   Gallery app (https://www.samsung.com/lt/support/mobile-devices/kaip-padaryti-vaizdo-iraso-kadro-nuotrauka/).
#   Makers name and place the mode differently, so the Android step says where it is (the row above the round
#   button) and what to choose (video mode), not a word.
# - While recording, the button turns into a square and the time runs at the top: how both systems look, but none of
#   the pages read says so, so it waits for a real phone (unverified). Sending is lesson 24's way: the photo sign by
#   the text box opens the newest photos and videos, a video shows its length in a corner. A clip of 20 to 30 seconds
#   sends in a chat as it is (the lesson's choice, not a fact from a source).
# Translating: take the iPhone's word for Video from the same Apple article in your language.
# All pictures are wordless drawings shared by every language (media/shared/video/): the camera with its row of modes
# (Android: video right of the chosen mode, iPhone: left of it), the red button and the button with a square while
# recording, the time 0:12 at the top, the photo sign of a chat and the first video with its length 0:20; for the Test
# a camera in photo mode (no-timer.svg, no marks).
id: 186-record-video
status: published
order: 426
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "695d8f974fcc", practice: "66aa8eb16cc5"}
unverified: "Where the video mode sits differs between Android makers, and nobody has seen the iPhone's Video mode, the red button or its square while recording on a real phone in this language"
title: Record a short video and send it
summary: A strange noise from the washing machine or the car? Record it on your phone and send it to the repair person, who can hear it for themselves.
minutes: 3
recipe: how-to
level: everyday
teaches: [record-video]
uses: [take-photo]
skills: {record-video: Record a short video and send it}
platforms: [android, iphone]
short:
  - Open the camera and switch it to video mode. The round button turns red.
  - Press the red button. After 20 to 30 seconds, press it again to stop.
  - In a chat, press the photo sign by the text box, choose the video and send it.
steps:
  - title: Why it helps
    kind: read
    text: A strange noise is hard to describe. A short video shows the repair person, or your family, how it really is.
    example:
      call:
        - them: It's hard to tell from a description. Record the noise the washing machine makes and send it to me.
        - me: Sure, I'll record about 20 seconds and send it right away.
  - title: Switch to video mode
    kind: do
    only: [android]
    away: true
    text: |
      Open the camera. In the row above the round button, choose video mode. The button turns red.

      On a Pixel, press the video camera sign.
    image:
      src: media/shared/video/mode-android.svg
      alt: 'A phone camera showing a washing machine. Beside it, the bottom of the screen enlarged: a row of words above the round button, the word right of the chosen one outlined.'
    tip: The camera is on the home screen or in the list of all apps. The phone asks for permission to use the camera or the microphone? Allow it.
  - title: Switch to video mode
    kind: do
    only: [iphone]
    away: true
    text: Open the “Camera” app. In the row above the round button, press **Video**. The button turns red.
    image:
      src: media/shared/video/mode-iphone.svg
      alt: 'An iPhone camera showing a washing machine. Beside it, the bottom of the screen enlarged: a row of words above the round button, the word left of the chosen one outlined.'
      marked: [Video]
    tip: Can't find the app? On the Home Screen, swipe down and type “Camera”.
  - title: Record, then stop
    kind: do
    away: true
    text: Point the phone at what you want to show and press the red button (1). The time starts running at the top. After 20 to 30 seconds, press the same button again (2). It now shows a square.
    image:
      src: media/shared/video/record.svg
      alt: 'Two phones showing a washing machine. 1: the round button with a red circle, outlined. 2: while recording, the red time 0:12 at the top and the button with a red square, outlined.'
    tip: Hold the phone close, so the sound is clear. Want to watch it first? Press the small picture next to the round button.
  - title: Send the video
    kind: do
    away: true
    text: In the app you text in, open the chat with the person you are sending it to. By the text box, press the photo sign (1). Choose the video you just recorded (2) and press the send arrow.
    image:
      src: media/shared/video/send.svg
      alt: 'Two phones. 1: in a messages app, the photo sign at the end of the box, outlined. 2: in the list of photos, the first video, a washing machine with the length 0:20, outlined.'
    tip: No photo sign? Press the plus sign or the paperclip next to the text box.
---
The video is saved with your photos, so you can also send it later. Long videos take up a lot of room, so delete the ones you no longer need.
