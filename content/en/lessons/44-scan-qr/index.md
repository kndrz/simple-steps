---
# A first-steps lesson: scan a QR code with the phone camera, and read the address before opening it. Not learner text.
# Facts checked 2026-12-24:
# - iPhone: "Open the Camera app on your iPhone. In Photo mode, position iPhone so that the QR code appears inside
#   the camera frame. Tap the link that appears at the bottom of the screen" (iPhone User Guide, "Scan a QR code",
#   https://support.apple.com/en-ie/guide/iphone/scan-a-qr-code-iphe8bda8762/ios); "Hold your device so that the QR
#   code appears, then tap the link" (https://support.apple.com/102680).
# - Android: "Open your camera app. Point it at the code… Pause for the app to automatically detect the code", then a
#   notification with the link shows (https://www.android.com/intl/en_us/articles/how-do-you-scan-qr-codes-on-android).
#   Where the link shows depends on the maker, so the text says "on the screen". An older phone's camera may not read
#   codes: Google Lens does (tip).
# - Fake QR stickers on parking meters and posters are a known scam ("quishing"): pay only in the official app or machine.
# Translating: name the camera app as your phones do. If the two names differ, give both, as Lithuanian does (“Kamera”
# on iPhone, “Fotoaparatas” on Android): check on a Samsung and a Pixel in your language. The drawings are shared and wordless (media/shared/qr/*.svg);
# example.com is an example address.
id: 44-scan-qr
status: published
translatedFrom: {lang: lt, source: "9543ca7d0c9e", practice: "2f9d6adc60b1"}
order: 120
group: device
reviewed: 2026-12-24
title: Scan a QR code
summary: A square of black blocks on a menu, a poster or a bill? Aim the camera, read the address, and only then open it.
minutes: 3
recipe: how-to
level: everyday
teaches: [scan-qr]
uses: [take-photo]
platforms: [android, iphone]
short:
  - A QR code is a square of black blocks. It opens a website, so you don't type the address.
  - Open the app with the camera icon (“Camera”) and aim it at the code. No need to take a photo.
  - A link with an address shows on the screen. Read it, and only then press it.
  - A code on a parking meter asks you to pay? Pay at the machine or in the official app.
steps:
  - title: What it's for
    kind: read
    text: A QR code is a square of black blocks on a menu, a poster, a ticket or a bill. The phone camera reads it and opens a website. You don't type the address.
    image:
      src: media/shared/qr/qr-idea.svg
      alt: 'On the left, a sheet of paper with a QR code. An arrow leads to a phone on the right with a website open, example.com at the top.'
  - title: Aim the camera
    kind: do
    away: true
    practiceCode: true
    text: |
      When a link shows, don't press it yet: read the address first, then come back here.

      Open the app with the camera icon (“Camera”). Find a QR code on a package, a receipt or a poster. Aim the phone at it so the whole code shows on the screen (1). No need to take a photo.
    image:
      src: media/shared/qr/qr-point.svg
      marked: [code]
      alt: 'A phone with the camera open. On the screen, a sheet with a QR code, ringed (1). On the right, the same sheet the phone is aimed at.'
    tip: Nothing shows? Hold the phone still, a little closer or further away from it. On an older Android phone, press the camera sign in the Google search bar (“Google Lens”).
  - title: Read the address
    kind: do
    away: true
    sensitive: false
    text: |
      Aim the camera at the code again. Read the address in the link (1) letter by letter. Press it only if it really is that place's.
    image:
      src: media/shared/qr/qr-link.svg
      alt: 'The phone camera shows a QR code with a link under it: a globe sign and the address example.com. On the right, the link enlarged and ringed (1).'
    tip: A code on a parking meter? Pay at the machine or in the official app.
    warning: Scammers stick on codes of their own. The page asks for your card or a password? Don't type anything.
---
Next time you'll open a menu, a ticket or instructions in a moment. Just always read the address first.
