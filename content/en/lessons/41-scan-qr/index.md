---
# New topic (2026-12-24): a QR code on a menu, a bill or a poster. Not learner text.
# Facts checked 2026-12-24:
# - Android: "Open your camera app. Point it at the code … Pause for the app to automatically detect the code",
#   then a notification with the link appears (https://www.android.com/intl/en_us/articles/how-do-you-scan-qr-codes-on-android);
#   Google Camera: tap the banner that appears (https://support.google.com/camerafromgoogle/answer/12033278).
#   The camera app's name and the banner's place depend on the maker, so the lesson teaches its look (a link under
#   the code), not a word.
# - iPhone: "Open the Camera app … Hold your device so the QR code appears, then tap the link"
#   (https://support.apple.com/102680). The key shows an address, not a word, so the lesson names no word.
# - Safety: scammers cover the QR codes on parking meters with their own; check the address before you open it
#   (FTC, 2023-12, https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information).
# Pictures are wordless drawings shared by every language (media/shared/qr/); the codes are drawn, not real.
id: 41-scan-qr
translatedFrom: {lang: lt, source: "a64caa63419d", practice: "baa75656eeb7"}
status: published
order: 160
group: life
reviewed: 2026-12-24
title: Scan a QR code
summary: The black square on a menu or a poster opens a page on your phone. The camera is all you need.
minutes: 3
recipe: how-to
level: everyday
teaches: [scan-qr]
uses: [take-photo]
platforms: [android, iphone]
short:
  - A QR code is the black square on a menu, a poster or a package.
  - Open the camera and point it at the code. No need to take a photo.
  - A link appears under the code. Press it, and the page opens.
  - Look at the address in the address bar. A code on a sticker on a parking meter? Pay at the meter, not through the code.
steps:
  - title: What a QR code is
    kind: read
    text: The black square (1) is a link to a page. Point the camera at it, and the phone shows the link (2).
    image:
      src: media/shared/qr/where.svg
      alt: 'Left, a café menu with a black square code at the bottom (1). Right, a phone camera pointed at the code; under the code, a white strip with a link sign (2).'
    tip: You find QR codes on bills, packaging, tickets and café tables.
  - title: Point the camera
    kind: do
    only: [android]
    away: true
    text: |
      Open the camera and point it at the QR code, so all of it is in the picture. Wait a second.

      A link appeared under the code (1)? Press it. This lesson stays in its own tab.
    image:
      src: media/shared/qr/scan-android.svg
      alt: 'An Android phone camera pointed at a code. 1: under the code, a white strip with a link sign and an address is ringed.'
    tip: 'No link? Move the phone closer or further away. The camera may have a Google Lens button: press it.'
  - title: Point the camera
    kind: do
    only: [iphone]
    away: true
    text: |
      Open the camera and point it at the QR code, so all of it is in the picture. Wait a second.

      A yellow link appeared under the code (1)? Press it. This lesson stays in its own tab.
    image:
      src: media/shared/qr/scan-iphone.svg
      alt: 'An iPhone camera pointed at a code, its corners yellow. 1: under the code, a yellow key with a compass sign and an address is ringed.'
    tip: No link? Move the phone closer or further away and wait.
  - title: Look at the address
    kind: do
    away: true
    text: |
      A page opened. Look at its address in the address bar (1). It should be the page you expected, for example the café's menu.
    image:
      src: media/shared/qr/check-address.svg
      alt: 'A page opened on a phone. 1: the address box at the top, with the address menu.example, is ringed.'
    tip: 'Does the page ask for your card or a password? Do not type them in: pay or sign in the way you always do. A code on a sticker on a parking meter? Pay at the meter or in an app you already have.'
---
This way you open a café's menu, a timetable or a poster's page.
