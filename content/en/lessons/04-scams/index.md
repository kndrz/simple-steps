---
id: 04-scams
status: published
translatedFrom: {lang: lt, source: "f35dc207f7d5", practice: "dc62b33cd2f4"}
countryChecked: [short 5, step 4 tip]
order: 33
group: safe
reviewed: 2026-12-24
title: 'Scams: how to spot them'
summary: A message “from the bank”, a call about a text message code and a “child” with a new number. How to spot a scam and what to do.
minutes: 5
recipe: stay-safe
level: start
teaches: [spot-scam]
# Facts checked (not learner text), all read 2026-12-24:
# - Legitimate companies never ask for PIN codes, passwords, bank login data or security codes by email, message,
#   social network or phone (step 2); a call can show a spoofed number that looks like the bank's own (step 2 tip):
#   the factsheet of the European supervisory authorities (EBA, EIOPA, ESMA) "Online financial frauds and scams in
#   an AI world" (2025), read in the copy a national supervisor publishes: https://www.lb.lt/lt/kaip-galiu-apsisaugoti
# - Hang up and call the institution yourself on its official number: the source language's central bank and
#   police, campaign of 2025-12-15, https://www.lb.lt/lt/naujienos/pradedama-kampanija-padek-rageli-raginama-nesuteikti-sukciams-progos
# - Phone app words (read 2026-12-19 and 2026-12-22): iPhone keypad "Add Number", then "Create New Contact" (iOS
#   CallsDialer ADD_NUMBER, ADD_TO_NEW); Android (AOSP Dialer, Google Phone) "Create new contact".
# - The key that saves the new contact (read 2026-12-24): iPhone "Done" (Apple's iPhone User Guide, "Create a
#   contact": https://support.apple.com/guide/iphone/iph3e0ca2db/ios); Android "Save" (Google Contacts help, "When
#   you're done, tap Save": https://support.google.com/contacts/answer/1069522?co=GENIE.Platform%3DAndroid).
# - 2026-12-24, after the pre-merge walk: step 4 names both phones' keys in its text, ends with the save key, and says
#   to call the police too; where to report stays in the tip, and short line 5 names the police (in the source
#   language with its number: a country place).
# - 2026-12-24, rewritten (See, Do, Your own, Test): 8 steps (read, spot, spot, do, spot, spot, spot, read; a Try it
#   on step 4), now 4: read, read, read, do. The three examples are words in the page: a message with its three
#   signs marked, a call, a message from a "child". Steps 1 to 3 are read, not spot: a spot step needs a picture
#   (rule kind), and a picture and an example cannot share a step (rule example).
# Every message, sender and address is made up (….example). The drawing of step 4 has no words
# (public/media/shared/safety/).
# Translating: the tip of step 4 holds facts of one country (country: below): where to report a scam. Write the
#   police number and website and the office for fake messages of your country, and list the sources here. Short
#   line 5 may give the police number too (country: below). The amounts in step 3 and in the questions are made up:
#   add your currency.
short:
  - It hurries you, asks for your details or a code, sends a link? Those are the signs of a scam.
  - A call “from the bank” asks for a code or tells you to install an app? End the call. A real bank asks for neither.
  - Your “child” writes from a new number and asks for money? Call them on the old number.
  - Take your bank's number from your card and save it in your phone.
  - Already pressed a link or paid? Call your bank right away, then the police.
explain:
  image: media/shared/explain/stranger-at-door.svg
  alt: A person stands in their open doorway and holds a key. Outside, a stranger in a cap has brought a parcel and reaches out for the key. A red cross is between them.
  lines:
    - A scam is a stranger bringing a parcel you never ordered.
    - 'In a hurry, they want something small first: a payment, a code.'
    - The cap and the parcel prove nothing. Anyone can get them.
    - Keep your key. Shut the door, then call the company yourself.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 5: 'calling the police: a country''s version adds their number'
  step 4 tip: 'where to report a scam: the police number and website, the office for fake messages and websites'
steps:
  - title: Look at this message
    kind: read
    text: |
      Three things give a scam away: it hurries you, asks for your details and sends a link. Do not press such a link.
    example:
      got:
        from: Bank
        text: 'Your card is blocked. **Within 1 hour** **confirm your details**: **bank-verify.example**'
    tip: Not sure? Open your bank's app or website yourself, not through the link.
  - title: A call “from the bank”
    kind: read
    text: |
      End the call. A real bank never asks for codes and never asks you to install anything.
    example:
      call:
        - them: Good afternoon, this is the bank's security team. Someone is trying to take a large sum from your account. Tell me the code from the text message and we will stop it.
        - me: Thank you. I will call the bank on the number from my card.
    tip: 'Your screen may even show the bank''s real number: scammers can fake it. End the call anyway and call the bank yourself.'
  - title: “Dad, I lost my phone”
    kind: read
    text: |
      A new number, hurry, money. Before you do anything, call your child on the old number.
    example:
      got:
        from: Unknown number
        text: Dad, I lost my phone, I am writing from a **new number**. **Quickly**, send me **250**, I will pay you back tomorrow.
    tip: Most often your child answers and knows nothing about it.
  - title: Save your bank's real number
    kind: do
    away: true
    onPhone: true
    sensitive: false
    text: |
      In the Phone app, dial the number from your bank card. Press **Create new contact** (1) (iPhone: **Add Number**, then **Create New Contact**). Type the name “My bank” and press **Save** (iPhone: **Done**).

      When in doubt, call this number yourself: even a call showing “My bank” can be a scammer.
    image:
      src: media/shared/safety/save-number.svg
      alt: The back of a bank card with the bank's phone number circled. An arrow points to a phone with this number typed in. Under it, the new contact button (a person with a plus) is circled, marked 1.
      marked: [Create new contact]
      unmarked: {Add Number: device, Save: later, Done: later}
    tip: Already pressed a link or paid? Call your bank and the police right away. Report a scam to the police by phone or on the police website. Many countries also have an office that takes reports about fake messages and websites.
---
Anybody can be tricked. This lesson shows three common scams and what to do then.
