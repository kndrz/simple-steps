---
# Safety lesson: a QR code on a parking machine or in an unexpected email asks you to pay. Not learner text.
# Why: scammers stick their own codes over real ones, and emails send a code that leads to a fake payment page.
#   Lesson 44 teaches scanning a code and reading the address; this one shows how to spot the trick and what to do.
# Facts (read 2026-12-28):
# - US Federal Trade Commission (FTC), consumer alert, 2023-12-06: "If you see a QR code in an unexpected place,
#   inspect the URL before you open it"; "Don't scan a QR code in an email or text message you weren't expecting,
#   especially if it urges you to act immediately"; contact the company by a phone number or website you trust.
# - FTC, 2026-09-03 ("See a QR code parked somewhere? Don't scan it…yet"): "People have reported scammers covering up
#   legit QR codes on parking meters with a QR code of their own"; "Make sure there are no spelling mistakes or
#   switched letters in the link before you click."
# - The camera shows the address before opening it (lesson 44, Apple and Android guides).
# The email in step 2 and the practice situations are made-up examples.
# Pictures: wordless drawings (media/shared/qrscam/; the link with its address – lesson 44's media/shared/qr/qr-link.svg).
id: 336-qr-scam
status: published
translatedFrom: {lang: lt, source: "4d3742362e6b", practice: "1b7e46ba707f"}
order: 605
group: safe
reviewed: 2026-12-28
title: A QR code asks you to pay? Check it first
summary: Scammers stick their own QR code on a parking machine or send one in an email. Here's how to spot it.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [qr-scam]
skills: {qr-scam: Spot a scammer's QR code}
uses: [scan-qr, spot-scam]
platforms: [android, iphone]
short:
  - 'Scammers stick their own QR code over the real one: on parking machines, charging points, café tables.'
  - The code is stuck on crooked or over another code? Don't scan it – pay at the machine or in the official app.
  - An email you didn't expect rushes you to pay by QR code? Don't scan it – open the website yourself.
  - After scanning, read the address first. Type your card details only on a page you know.
steps:
  - title: A code on a code
    kind: spot
    text: 'A parking machine has a QR code to pay with. Two signs of a scam: another code peeks out from under it (1). The sticker''s corner is peeling off (2).'
    image:
      src: media/shared/qrscam/sticker.svg
      alt: 'A parking machine with a P sign. Below, a framed QR code with another stuck on crooked over it. 1 – the real code''s corner peeks out from under the sticker. 2 – the sticker''s peeling corner is ringed.'
  - title: A code in an unexpected email
    kind: spot
    text: 'You weren''t expecting this email: “Your parcel is on hold. Pay within 24 hours.” Two signs: the rush (1) and a code you have to scan (2).'
    image:
      src: media/shared/qrscam/email.svg
      alt: 'An email from an unknown sender, open on a phone. 1 – a red line with a warning sign and a clock is ringed. 2 – a big QR code under the text is ringed.'
  - title: How to pay safely?
    kind: read
    text: The code looks suspicious, or the email came out of the blue. What do you do?
    compare:
      - text: Pay at the machine itself or in the official app
        why: Safe. The money goes where it should.
        good: true
      - text: Scan the code and quickly type in your card details
        why: That's what the scammers are waiting for. Your card details would go to them.
        good: false
      - text: Find the company's website yourself and pay there
        why: Safe. If the bill or the parcel is real, you'll find it there without the code.
        good: true
    warning: Already typed in your card details? Call your bank at once and block the card.
  - title: Read the address
    kind: do
    away: true
    text: |
      Find a QR code at home, on a package for example. Point the camera at it and read the address in the link (1). Don't press it until you have.
    image:
      src: media/shared/qr/qr-link.svg
      alt: 'The phone camera shows a QR code with a link under it: a globe sign and the address example.com. On the right, the link enlarged and ringed (1).'
    tip: The address looks strange – swapped letters or a name you don't know? Close it. Open a website you know yourself.
---
A code on a machine, a poster or in a letter isn't dangerous in itself. The danger is when it rushes you to pay and you don't get to see where it leads. [Scan a QR code](lesson:44-scan-qr) shows how to scan one.
