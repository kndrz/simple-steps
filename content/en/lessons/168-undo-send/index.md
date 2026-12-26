---
# Device lesson: undo a Gmail email you just sent. Not learner text.
# Why: a reply to all, a missing attachment or the wrong person; Gmail holds the email for a few seconds.
# Lessons 56 (a document by email) and 116 (reply and forward) are next door.
# Sources (read 2026-12-26): https://support.google.com/mail/answer/2645922 – on a computer, "Message sent" and "Undo"
# at the bottom left; the time is set in Settings › See all settings › Undo Send – 5, 10, 20 or 30 seconds › Save
# Changes. In the phone app, a bar at the bottom with "Undo" on the right
# (https://blog.google/products/gmail/how-to-unsend-email-gmail/, 5 seconds by default).
# Pictures: drawings without words (media/shared/email/undo-*.svg).
id: 168-undo-send
status: published
translatedFrom: {lang: lt, source: "d4fe07c1e7e8", practice: "94d3f1761469"}
order: 408
group: device
reviewed: 2026-12-26
unverified: "The phone app's bar comes from Google's blog, not from a checked screen"
title: Sent it too soon? Undo an email in Gmail
summary: Forgot the attachment or wrote to the wrong person? For a few seconds after sending, you can still bring the email back.
minutes: 2
recipe: how-to
level: everyday
teaches: [undo-send]
skills: {undo-send: Undo an email you just sent}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Right after sending, look at the bottom.
  - Press “Undo”, and the email goes back to drafting.
  - You have only a few seconds.
  - On a computer, you can make it up to 30 seconds.
steps:
  - title: A few seconds to fix it
    kind: read
    text: |
      Gmail doesn’t send an email at once, but after a few seconds. Meanwhile, the bottom shows “Undo”.
    compare:
      - text: I forgot the attachment and press “Undo” at once
        why: Fine. The email comes back, and you add the attachment.
        good: true
      - text: I forgot the attachment and wait for the bar to go
        why: Then the email leaves without it.
        good: false
  - title: Press “Undo”
    kind: do
    away: true
    only: [android, iphone]
    text: Right after sending, look at the bottom. In the bar, on the right, press **Undo** (1). The email opens again for writing (2).
    image:
      src: media/shared/email/undo-phone.svg
      alt: 'Two phones. 1, at the bottom, in a dark bar, the blue word on the right is outlined. 2, the email opened again is outlined.'
      marked: [Undo]
    tip: The bar is gone? The email has left. Write a second, short email with the correction.
  - title: Press “Undo”
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Right after sending, look at the bottom left. In the dark box, press **Undo** (1), and the email opens again for writing.
    image:
      src: media/shared/email/undo-computer.svg
      alt: 'A computer screen with a list of emails. 1, at the bottom left, in a dark box, the first blue word is outlined.'
      marked: [Undo]
    tip: The box is gone? The email has left. Write a second, short email with the correction.
  - title: Make the time longer
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: At the top right, press the gear, then “See all settings”. By “Undo Send”, choose 30 (1). At the bottom, press **Save Changes** (2).
    image:
      src: media/shared/email/undo-settings.svg
      alt: 'A computer screen with settings. 1, the box with the number 30 is outlined. 2, at the bottom, the blue button is outlined.'
      marked: [Save Changes]
---
An undone email goes nowhere; fix it and send it again.
