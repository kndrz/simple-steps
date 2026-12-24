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
# Translating: name the camera app as your phones do. The drawings are shared and wordless (media/shared/qr/*.svg);
# example.com is an example address.
id: 44-scan-qr
status: published
translatedFrom: {lang: lt, source: "30674d4edaef", practice: "515f2908a9fe"}
order: 120
group: device
reviewed: 2026-12-24
title: Scan a QR code
summary: A square of dots on a menu, a poster or a bill? Point the camera, read the address, and only then open it.
minutes: 3
recipe: how-to
level: everyday
teaches: [scan-qr]
uses: [take-photo]
platforms: [android, iphone]
short:
  - A QR code is a square of dots. It opens a website, so you don't type the address.
  - Open the **Camera** app and point it at the code. No need to take a photo.
  - A link with an address shows on the screen. Read it, and only then press it.
  - A code on a street machine or a sticker asks you to pay? Pay only in the official app.
steps:
  - title: What it's for
    kind: read
    text: A QR code is a square of dots on a menu, a poster, a ticket or a bill. The phone camera reads it and opens a website. You don't type the address.
    image:
      src: media/shared/qr/qr-idea.svg
      alt: 'On the left, a sheet of paper with a QR code. An arrow leads to a phone on the right with a website open, example.com at the top.'
  - title: Point the camera
    kind: do
    away: true
    text: |
      Open the **Camera** app. Find a QR code, for example on a package or a receipt. Point the phone at it so all of it shows on the screen (1). No need to take a photo.
    image:
      src: media/shared/qr/qr-point.svg
      marked: [code]
      unmarked: {Camera: earlier}
      alt: 'A phone with the camera open. On the screen, a sheet with a QR code, ringed (1). On the right, the same sheet the phone points at.'
    tip: Nothing shows? Hold the phone still, a little closer or further away from it. On an older Android phone, the Google Lens app reads the code.
  - title: Read the address
    kind: do
    away: true
    text: |
      A link with the website's address shows on the screen (1). Read it. Is it the website you expect? Then press the link.
    image:
      src: media/shared/qr/qr-link.svg
      alt: 'The phone camera shows a QR code with a link under it: a globe sign and the address example.com. On the right, the link enlarged and ringed (1).'
    warning: Scammers can stick their own code on a parking meter or a poster. The page asks for your card? Pay only in the official app or at the machine itself.
---
Next time you'll open a menu, a ticket or instructions in a moment. Just always read the address first.
