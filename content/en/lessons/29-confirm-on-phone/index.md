---
# A lesson of the topic "Services and paperwork": logging in to a bank and paying, confirmed in a sign-in app on
# the phone. Not learner text.
# This is the general version every fork starts from: it names no app, no bank and no country. The source
# language's lesson is about the app Smart-ID; its facts were read on smart-id.com on 2026-12-24:
# - Two codes: PIN1 logs in to e-services and internet banking; PIN2 confirms operations such as bank transfers and
#   signs documents; banks, service providers and public offices NEVER ask for them; a PIN typed wrong three times
#   is locked, at first for a while: https://www.smart-id.com/lt/sauga/pin-kodai/
# - PIN1 has at least 4 digits, PIN2 at least 5. "Make sure that the e-service name and verification code match in
#   the notification and e-service and enter your PIN1 code": https://www.smart-id.com/about-smart-id/
# - Always check the name of the service and the description of the action the app shows; if anything looks
#   unusual or unclear, cancel the request:
#   https://www.smart-id.com/lt/pagalba/duk/smart-id-naujos-funkcijos/ar-kas-nors-gali-sukciauti-naudodamas-qr-koda/
# - A request you did not start: do not type the PIN, press Cancel (bottom left); requests end by themselves after a
#   few minutes: https://www.smart-id.com/lt/pagalba/duk/pin-kodai/smart-id-praso-ivesti-pin-koda-neinicijavus-patvirtinimo-proceso/
# - Only some e-services make you choose the right one of three codes in the app; so step 3 says "compare the
#   codes", and the three codes are in its tip:
#   https://www.smart-id.com/lt/pagalba/duk/smart-id-programeles-naudojimas/kodel-kartais-matau-viena-patvirtinimo-koda-o-kartais-tris/
# - 2026-12-24, rewritten (See, Do, Your own, Test): 6 steps (read, do with a Try it, do, do, do, read), now 3: read,
#   read, do. The two requests are step 1's cards, the two codes step 2, the real login one step 3, read to the end
#   before it starts (a request waits only a few minutes). Steps 1 and 2 are read, not spot: a spot step needs a
#   picture (rule kind), and cards or an example cannot share a step with a picture (rule example). Step 3's
#   drawing is code-first.svg (1 the circles of the first code, 2 the key that cancels): two-codes.svg would leave
#   its 2 (the second code) unsaid, and it does not mark the key that cancels.
# - 2026-12-24, after the pre-merge walk: step 3 has no warning; Cancel is in its text, before the first code, not
#   after it: "They match: the first code. They differ, or you started nothing: Cancel" (smart-id.com: cancel the
#   request, above). The text says to type what the bank asks for; the tip, that a user ID or an ID number may be
#   typed only on the bank's real page or app (a bank's login asks for them before the code: the walk's finding).
# - 2026-12-26, after the whole-project review: "open the bank yourself". The control code also matches on a fake
#   page that passes everything on between the person and the real bank, so comparing the codes is not enough. The
#   rule is line 2 of the short version, step 1 (three things, a third card: a link opened the page) and the first
#   sentence of step 3; the third Check yourself question is a page from a search that shows the same code.
# The screen is drawn after the picture on smart-id.com: the service's name on top, a line that says what you
# confirm, the circles of the code, round keys, the key that cancels at the bottom left. The codes 4827, 7391 and 5512
# are made up. The drawing has no words, shared by all languages (media/shared/services/).
# Translating: the title, the summary, lines 1 and 4 of the short version and the tip of step 3 are the places for
# your country's app (country: below). The source language also names its app and its two codes in the steps
# themselves, where people know them by name: you may do the same in steps 1 to 3. Write the names of the codes and
# the word on the key that cancels as your app shows them, check them on the app maker's own pages and list those
# pages here. The amounts are made up: add your currency.
id: 29-confirm-on-phone
status: published
translatedFrom: {lang: lt, source: "b66dafb88b49", practice: "e9e922602fee"}
countryChecked: [title, summary, short 1, short 4, step 3 tip]
order: 29
group: services
reviewed: 2026-12-24
title: Log in to your bank with your sign-in app
summary: You confirm a login or a payment in an app on your phone. When to type the first code, when the second, and when to press Cancel.
minutes: 5
recipe: how-to
level: everyday
sensitive: true
teaches: [confirm-on-phone]
short:
  - 'Your sign-in app has two codes: the first logs you in, the second confirms a payment or signs a document.'
  - 'Always open the bank yourself: its app or an address you know. Not through a link in a message or an ad in the search results.'
  - Before you type a code, check that the control code on the phone matches the bank's page.
  - Before the second code, read what you confirm and the amount.
  - A request arrives and you started nothing? Press **Cancel**.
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
  title: the app people log in to their bank with
  summary: the app people log in to their bank with, and its two codes
  short 1: the sign-in app and the names of its two codes
  short 4: the name of the code that confirms a payment
  step 3 tip: 'what the app shows: one code or three to choose from; how many wrong tries lock the code; what a bank login asks for'
steps:
  - title: 'See it: three requests'
    kind: read
    text: |
      Before you type a code, check three things. You opened the bank yourself. You started the login yourself. The control codes match.
    compare:
      - text: You opened your bank's page yourself and pressed “Log in”. The page and your phone show the same control code, 4827.
        why: You opened the bank and started the login yourself, and the codes match, so you type the first code.
        good: true
      - text: Evening, the TV is on. Your phone suddenly shows a request with the control code 7391.
        why: You started nothing, so press **Cancel**.
        good: false
      - text: A message says “Your account is blocked” and gives a link. A page like your bank's opens. It and your phone show the same code, 5512.
        why: The link opened the page, not you. A fake page shows the same code too. Press **Cancel**.
        good: false
  - title: The first code or the second?
    kind: read
    text: |
      The first code lets you in. The second code signs a payment or a document. Read the amount before the second code. Wrong amount? Press **Cancel**.
    example:
      got:
        from: Sign-in app
        text: Your bank · Payment · **Water bill, 25.00**
  - title: Log in to your bank
    kind: do
    away: true
    text: |
      Open the bank yourself, not through a link or an ad. Choose your sign-in app and type what the bank asks for. The codes match: type the first code (1). They differ, or you started nothing: press **Cancel** (2).

      Logging in on the same phone? The sign-in app opens by itself: check who is asking.
    image:
      src: media/shared/services/code-first.svg
      alt: A phone with the screen for a code, its lower part enlarged. At the top, four circles for the code are circled and marked 1. At the bottom left, the key that cancels is circled and marked 2.
      marked: [Cancel]
    tip: Some services show three codes. Press the one you see on the bank's page. A code typed wrong several times is locked for a while. The bank asks for a user ID or an ID number? You may type it, but only on the bank's real page or app.
---
This lesson needs the app you confirm a login with on your phone. No such app yet? Your bank helps you set it up.
