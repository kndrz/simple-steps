---
# Translated from the Lithuanian lesson. Why: many laptops have a small sliding cover or a key that turns the camera
#   off. A closed one looks like a broken camera, and people talk without video or take the computer for repair.
#   Next door: 346 (the browser blocked the camera), 119 (join a meeting).
# Facts (read 2026-12-28):
# - Microsoft, "Camera doesn't work in Windows" (https://support.microsoft.com/windows/hardware/camera/camera-doesn-t-work-in-windows,
#   read in Lithuanian): step 2, check whether your device has a camera switch or button: a keyboard key used with Fn,
#   a sliding switch on the side of the laptop, a small shutter slider built into the camera. A camera that is off
#   may show with a slash; a section on a black screen or no video.
# - Lenovo, "Camera or webcam not working or cannot turn on in Windows 10 or 11" (https://support.lenovo.com/au/nb/solutions/ht118432,
#   updated 2025-03-02): open the camera cover (ThinkShutter) first; press the key with the camera sign (often F8, not
#   always), alone or with Fn; "If the image is blurry, the protective sticker may still be covering the camera".
# - No screen words.
# Pictures: new wordless drawings in media/shared/camcover/ (black, slide, key); key labels as on a keyboard.
id: 479-camera-cover
status: published
order: 748
group: talk
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "236abcd31a53", practice: "6f59f305fae0"}
title: The laptop camera shows only black? Uncover it
summary: In a video call, people see only a black box? The camera is usually fine; a little cover hides it, or a key turns it off. Slide the cover, or press the key with a crossed-out camera.
minutes: 2
recipe: how-to
level: everyday
teaches: [camera-cover]
skills: {camera-cover: Uncover the laptop camera}
uses: [join-meeting]
platforms: [windows, mac, chromebook]
short:
  - The camera picture is black? Look at the little camera above the screen.
  - A cover hides it? Slide it aside.
  - No cover? In the top row of the keyboard, press the key with a crossed-out camera.
  - Still black? The browser may have blocked the camera.
steps:
  - title: Why black?
    kind: read
    text: |
      In a video call, the others see only a black box (1). The camera is usually fine: a little cover hides it (2), or a key turns it off.
    image:
      src: media/shared/camcover/black.svg
      alt: 'A laptop with a video call: a big box with the other person and a small black box in the corner. 1: the black box, outlined. 2: the covered camera at the top of the screen, outlined.'
  - title: What do you do?
    kind: read
    text: |
      The other person says they see only a black box. What do you do?
    compare:
      - text: I decide the camera is broken and talk without video
        why: Not so fast. Usually the camera is only covered or turned off with a key.
        good: false
      - text: I check whether the camera is covered
        why: Right. It's the simplest and most common cause.
        good: true
  - title: Slide the cover
    kind: do
    away: none
    text: Look at the camera above the screen. Does a coloured or striped cover hide it? Slide it aside (1) until the lens shows.
    image:
      src: media/shared/camcover/slide.svg
      alt: 'A close-up of the top of the screen frame with the camera. 1: the cover over the camera, outlined, an arrow showing where to slide it.'
    tip: The picture is blurry? On a new computer, a protective film may still cover the camera; peel it off.
  - title: Press the camera key
    kind: do
    away: none
    text: No cover? In the top row of the keyboard, find the key with a crossed-out camera (1) and press it once.
    image:
      src: media/shared/camcover/key.svg
      alt: 'The left side of a keyboard. 1: in the top row, the key with a crossed-out camera, outlined. The Fn key shows in the bottom row.'
    tip: Doesn't work? Hold down Fn and press that key again.
---
The camera works, but the browser won't let the call use it? See the lesson [“In a video call, nobody can see or hear you? Unblock the camera and microphone”](lesson:346-camera-blocked).
