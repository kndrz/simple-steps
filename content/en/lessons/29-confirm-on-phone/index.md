---
# The first lesson of the topic "Services and paperwork": logging in to a bank or a public service and confirming
# it in an app on the phone. Not learner text.
# This is the general version every fork starts from: it names no app, no bank and no country. The source
# language's lesson is about the app Smart-ID; its facts were read on smart-id.com on 2026-12-23:
# - Two codes: PIN1, at least 4 digits, logs in to e-services; PIN2, at least 5 digits, signs documents or confirms
#   actions such as bank transactions. Before typing: "Make sure that the e-service name and verification code
#   match in the notification and e-service": https://www.smart-id.com/about-smart-id/
# - Some services ask you to choose the right one of 3 control codes:
#   https://www.smart-id.com/help/faq/using-smart-id/why-do-i-sometimes-see-one-confirmation-code-and-sometimes-three/
# - A request you did not start: "don't enter the PIN: instead, click on Cancel (bottom left)"; requests time out
#   after a few minutes: https://www.smart-id.com/help/faq/pin-codes/smart-id-asks-for-a-pin-code-without-you-initiating-the-authorisation/
# - A QR code on a computer's screen, scanned with the app itself, then the first code; on the same phone the app
#   opens by itself: https://www.smart-id.com/help/faq/smart-id-new-features/how-does-the-new-smart-id-protect-me-from-fraud/
# The screen is drawn after the picture on smart-id.com: the service's name on top, a line that says what you
# confirm, the circles of the code, round keys, the key that cancels at the bottom left. Every picture is a
# drawing without words, shared by all languages (media/shared/services/).
# Translating: the tips of steps 1, 3, 4 and 5 are the places for your country's app (country: below); the summary
# and lines 1 and 4 of the short version may name it too. Write the names of the codes and the word on the key
# that cancels as your app shows them, check them on the app maker's own pages and list those pages here.
id: 29-confirm-on-phone
status: published
translatedFrom: {lang: lt, source: "5c184f016537", practice: "206d6a45b65b"}
countryChecked: [summary, short 1, short 4, step 1 tip, step 3 tip, step 4 tip, step 5 tip]
order: 29
group: services
reviewed: 2026-12-23
title: 'Log in to your bank: confirm on your phone'
summary: Your bank or a public service asks you to confirm on your phone. Which code does what, and what to read before you type it.
minutes: 8
recipe: how-to
level: everyday
teaches: [confirm-on-phone]
short:
  - 'The app on your phone has two codes: one to log in, one to confirm.'
  - On your bank's page or in its app, choose to log in with the app on your phone. Always start it yourself.
  - On the phone, read who asks and what for. The control code must be the same as on the bank's page.
  - Logging in takes the first code. Paying or signing a document takes the second.
  - A request arrives and you started nothing? Do not type the code. Press **Cancel**.
explain:
  diagram: what-goes-where
  rows:
    - {thing: {show: key, look: amber}, place: door-open}
    - {thing: {show: pen-line, look: blue}, place: file-text}
  alt: 'Two rows. On top: a yellow key and an arrow to an open door. Below: a blue pen and an arrow to a document.'
  lines:
    - The first code is like a door key. It lets you in.
    - The second code is like your signature. It confirms a payment or a document.
    - You use a key and a signature only when you want something yourself.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: 'the app people log in and confirm with: its name, the names of its two codes, how long each is'
  step 3 tip: what a bank may ask for first, and where the app scans a QR code
  step 4 tip: 'what the app shows: one code or three to choose from, a request after a QR code'
  step 5 tip: 'the app''s own rules: a code typed wrong several times, a request that ends by itself'
steps:
  - title: Two codes, two jobs
    kind: read
    text: |
      The app on your phone has two codes. You made them up yourself when you set the app up.

      1. The first code logs you in.
      2. The second code confirms a payment or signs a document.
    image:
      src: media/shared/services/two-codes.svg
      alt: Two phones. On the left one, a sign for coming in, with an arrow, and four circles for a code, marked 1. On the right one, a signed sheet, a payment card and five circles, marked 2.
    tip: Your app may name the two codes in its own way.
  - title: 'Practise: a request on the phone'
    kind: do
    text: |
      Try it right away, on a copy of a request. No real code is needed here.

      Then the real thing: logging in to your bank.
  - title: Start the login yourself
    kind: do
    away: true
    text: |
      Now for real. Open your bank's app or page, as you always do. Choose to log in with the app on your phone (1). The page shows a control code (2).

      A square QR code instead? Scan it with the app on your phone.
    image:
      src: media/shared/services/login-choose.svg
      alt: Two pages of a bank. Left, three ways to log in; the middle one, with a phone, is circled and marked 1. Right, the code 4827 is circled and marked 2, with a square QR code beside it.
    tip: The bank may first ask for your user name. For a QR code, use the scanner inside the app.
  - title: Read what the phone shows
    kind: do
    away: true
    text: |
      The app opens on your phone with a request. Do not type the code yet. First read:

      1. Who asks. It is your bank.
      2. The control code. It is the same as on the bank's page.
    image:
      src: media/shared/services/request-read.svg
      alt: 'Left: a bank page with the code 4827. Right: a phone. At its top, the sign and name of the bank are circled and marked 1. Below, the same code 4827 is circled and marked 2.'
    tip: Three codes? Press the one from the bank's page. No code after a QR code? Read who asks and what for.
  - title: Type the first code
    kind: do
    away: true
    text: |
      Does it all match? Type the first code (1). The bank's page opens by itself. You are logged in.
    image:
      src: media/shared/services/code-first.svg
      alt: A phone with the screen for a code, its lower part enlarged. At the top, four circles for the code are circled and marked 1. At the bottom left, the key that cancels is circled and marked 2.
      marked: [Cancel]
    tip: A request you neither confirm nor cancel ends by itself after a few minutes.
    warning: A request arrives and you started nothing? Do not type the code. Press **Cancel** (2).
  - title: Paying? Then the second code
    kind: read
    text: |
      When you send money or sign a document, the phone asks for the second code.

      First read what you confirm (1). Is it your payment? Type the second code (2).
    image:
      src: media/shared/services/code-second.svg
      alt: A phone with a request to pay, its upper part enlarged. The lines about who gets the money and about the payment are circled and marked 1. Below, five circles for the code are circled and marked 2.
---
This lesson needs the app you confirm a login with on your phone. No such app yet? Your bank helps you set it up.
