---
# Device lesson: the camera from the locked screen – two presses of the side button (Android) or a swipe to the left
# (iPhone). Not learner text. Why: while you unlock the phone and look for the camera, the bird flies off.
# Next door: lesson 24 (the same words for the big round button and the small picture next to it), lesson 49 (a phone
# locked with a code), lesson 126 (five presses of the side button call for help, so the text says "only twice").
# Facts (read 2026-12-26):
# - Pixel (https://support.google.com/pixelphone/answer/7443425?hl=en, "Open Camera or Wallet with the power
#   button"): "You can open your camera from any screen by pressing your phone's power button twice"; switched on in
#   Settings › System › Gestures › Double press power button › Use double press, with the camera chosen unless you
#   change it; older Pixels: "Quickly open camera". The same on
#   https://support.google.com/pixelcamera/answer/6164997 ("Double-press your phone's Power button").
# - Samsung (https://www.samsung.com/uk/support/mobile-devices/how-to-customise-the-side-button-with-new-features-on-your-galaxy-phone-and-tablet/,
#   updated 2025-08-19): "double pressing the Side button opens the Camera app by default"; Settings › Advanced
#   features › Side button › Double press.
# - iPhone (https://support.apple.com/guide/iphone/iphcd5c65ccf/ios, iOS 27): "Open Camera: Swipe left. On supported
#   models, you can touch and hold the Camera button, then lift your finger" (at the bottom right of the locked
#   screen, the flashlight on the left).
# - What a locked phone shows. Apple (WWDC24, "Build a great Lock Screen camera capture experience",
#   https://developer.apple.com/videos/play/wwdc2024/10204/): "Camera maintains my privacy by only showing photos and
#   videos I've captured while I had the camera presented"; more only after unlocking; the photos go into the
#   library. Android (AOSP, "How double-click power launches the camera",
#   https://android.googlesource.com/platform/frameworks/base/+/HEAD/packages/SystemUI/docs/camera.md): a locked
#   phone starts the secure camera, "giving that app the cue to not allow access to the photo roll, etc". A phone that
#   recognised a face or a finger is already unlocked and shows every photo (step 4 tip).
# Translating: take the settings words of your language from the same help pages (?hl=<code> for Google,
# samsung.com/<country>/support for Samsung).
# All pictures are wordless drawings shared by every language (media/shared/quickcam/): an Android phone with its
# screen off and a padlock, the side button outlined with two dots, then the camera; an iPhone's locked screen with the
# side button and a swipe to the left outlined, then the camera; the camera on a bird with the round button and the
# small picture outlined, then the photo open; for the test, a locked phone and a bird on a branch (no marks).
id: 217-quick-camera
status: published
order: 487
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "88d2acc07ca1", practice: "4c358dae7d26"}
unverified: "The Pixel and Samsung settings words come from the help pages (2026-12-26); nobody has seen them on a real phone in this language"
title: Open the camera quickly, even on a locked phone
summary: A bird on the windowsill or a child's first step? By the time you unlock the phone, the moment is gone. Open the camera in a second.
minutes: 3
recipe: how-to
level: everyday
teaches: [quick-camera]
uses: [take-photo, screen-lock]
skills: {quick-camera: Open the camera on a locked phone}
platforms: [android, iphone]
short:
  - 'On an Android phone, find the side button that turns the screen off and press it twice, quickly. Only twice: five presses can call for help.'
  - On an iPhone, swipe left on the locked screen.
  - The camera opens at once, with no need to unlock the phone.
  - While the phone is locked, it shows only the photos you just took. Everything else stays locked.
steps:
  - title: Why it helps
    kind: read
    text: While you unlock the phone and look for the camera, the moment passes. You can open the camera at once, even on the locked screen.
    compare:
      - text: Unlock the phone, find the camera and open it
        why: It takes a few seconds, and the bird has flown off.
        good: false
      - text: Open the camera straight from the locked screen
        why: One move is enough, and the phone stays locked.
        good: true
  - title: Open the camera
    kind: do
    only: [android]
    away: true
    text: Lock the phone. After a second, press the side button twice, quickly (1), and the camera opens. Five presses call for help.
    image:
      src: media/shared/quickcam/open-android.svg
      alt: 'Two Android phones. On the left, a dark screen with a padlock. 1: the side button outlined, with two dots next to it. On the right, the camera open.'
    tip: 'The camera didn''t open? On a Pixel, open “Settings” › “System” › “Gestures” › “Double press power button” and turn on “Use double press”. On a Samsung, open “Settings” › “Advanced features” › “Side button” and turn on “Double press”.'
  - title: Open the camera
    kind: do
    only: [iphone]
    away: true
    text: 'Lock the phone, then press the side button again (1): the locked screen lights up. Swipe left (2), and the camera opens.'
    image:
      src: media/shared/quickcam/open-iphone.svg
      alt: 'Two iPhones. On the left, the locked screen. 1: the side button outlined. 2: a finger swiping to the left, outlined. On the right, the camera open.'
    tip: Or hold your finger on the camera sign at the bottom right of the locked screen, then lift it.
  - title: Take a photo
    kind: do
    away: true
    text: Open the camera again. Press the round button (1), then the picture next to it (2). You see only the photos you just took.
    image:
      src: media/shared/quickcam/shoot-look.svg
      alt: 'Two phones. On the left, the camera on a bird on a branch. 1: the big round button outlined. 2: the small picture next to it. On the right, the photo just taken, open.'
    tip: Seeing all your photos? The phone recognised your face or finger and unlocked itself. Want to send the photo? Unlock the phone, and it is with your other photos.
---
You can hand your locked phone with the camera open to someone, so they can take your photo. They won't see your photos or messages.
