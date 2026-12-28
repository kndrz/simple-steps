---
# Phone lesson: open a QR code that is in a photo or a screenshot, without the camera. Not learner text.
# Why: a ticket or a poster with a code often comes in a message, and a phone can't scan its own screen. Lesson 44
#   scans a code with the camera, lesson 336 spots a scammer's code; this one opens a code from a photo.
# Facts (read 2026-12-28):
# - Google Photos (help 7539151): in an open photo, Google Lens recognises what is in it; text can be selected.
# - iPhone (iDownloadBlog, 2023-11-15, updated 2026-06-04): in Photos, touch and hold the QR code – a link and a menu
#   show ("Open in Safari"); or the Live Text sign at the bottom right.
# - The code in step 2's picture is real: it opens the example page https://example.com (a domain reserved for
#   examples, RFC 2606), so there is something to try. The other drawings of this lesson carry the same code.
# Pictures: wordless drawings (media/shared/qrshot/).
id: 359-qr-from-photo
status: published
unverified: "the Lens sign in Google Photos and the iPhone menu not seen on a real phone"
translatedFrom: {lang: lt, source: "bd51d0ed1e08", practice: "5fb01ac2a2ff"}
order: 628
group: device
reviewed: 2026-12-28
title: A QR code on your own screen? Open it without the camera
summary: A friend sent a photo of a ticket or a poster with a QR code? Your phone can read the code straight from the photo.
minutes: 3
recipe: how-to
level: everyday
teaches: [qr-from-photo]
uses: [scan-qr, screenshot]
skills: {qr-from-photo: Open a QR code from a photo}
platforms: [android, iphone]
short:
  - The camera can't scan a code on the same phone, but the phone reads it from a photo by itself.
  - On an Android phone, open the photo in Google Photos and press the “Lens” sign.
  - On an iPhone, open the photo and hold your finger on the code.
  - Read the address before you open the link.
steps:
  - title: A code on your own screen
    kind: read
    text: Tickets and posters with a QR code often come in a message. A phone can't scan its own screen, but it reads the code from a photo or a screenshot.
    image:
      src: media/shared/qrshot/chat.svg
      alt: 'A phone shows a chat. A photo came in: a ticket with a blue band at the top and a big QR code.'
  - title: Take a screenshot
    kind: do
    away: none
    text: This ticket has a real QR code (1) that opens an example page. Take a screenshot of this screen, as in the [screenshot lesson](lesson:31-take-screenshot).
    image:
      src: media/shared/qrshot/practice.svg
      alt: 'A big ticket with a blue band at the top, two lines and a big QR code. 1 – the whole ticket is circled.'
  - title: Open Lens
    kind: do
    away: true
    only: [android]
    text: Open the screenshot in the Google Photos app. At the bottom, press the “Lens” sign (1).
    image:
      src: media/shared/qrshot/lens-android.svg
      alt: 'A phone shows a photo of a ticket with a QR code on a dark background. At the bottom, four signs; 1 – the third one is circled.'
    tip: The photo opened in another app? Open Google Photos and find it there.
  - title: Read the address
    kind: do
    away: true
    only: [android]
    text: A link with an address shows at the bottom (1). Read it. Do you know the address? Press the link.
    image:
      src: media/shared/qrshot/link-android.svg
      alt: 'A phone shows the photo with the QR code framed by corners. At the bottom, a white panel; 1 – a link with a globe sign and the address example.com is circled.'
    tip: This lesson's code leads to an example page – it's safe to open.
  - title: Hold the code
    kind: do
    away: true
    only: [iphone]
    text: Open the screenshot in the Photos app. Hold your finger on the QR code (1). A link with an address shows (2) – read it. Know it? Press the link.
    image:
      src: media/shared/qrshot/hold-iphone.svg
      alt: 'A phone shows the photo of a ticket. 1 – the QR code is circled. Above it, a menu opened; 2 – its first row, with a globe sign and the address example.com, is circled.'
    tip: No menu? At the bottom right, press the sign with corners, then the code. This lesson's code leads to an example page – it's safe to open.
---
This way you can open a code from any photo: a ticket someone sent, a poster or a screenshot. The code asks you to pay? First read [A QR code asks you to pay? Check it first](lesson:336-qr-scam).
