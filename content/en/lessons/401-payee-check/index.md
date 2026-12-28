---
# Safety lesson: the bank's payee check before a transfer (the name and the account number). Not learner text.
# Translated from the Lithuanian lesson. Why: banks in the euro area check, before a transfer in euros, whether the
#   payee's name matches the account number, and show the answer. People don't know what "close match" or "no match"
#   means, and scammers tell them to ignore the warning. The lesson teaches reading the answer and stopping when the
#   name doesn't match.
# Facts (read 2026-12-28):
# - Bank of Lithuania, its page on the payee check (https://www.lb.lt/lt/gavejo-tikrinimo-paslauga, updated
#   2025-09-17): from 9 October 2025, banks check the name against the account number before a transfer in euros; the
#   answers are match, close match (the real name is shown), no match, and check not possible; the final decision is
#   yours, and if you confirm a transfer although the name doesn't match, the risk is yours; the payee is checked only
#   in your bank's app or online banking, and banks never ask for it by text or email. The date is a country fact
#   (country:).
# - The words of the answers differ between banks, so the drawings are general and the steps describe them in their
#   own words.
# Pictures: new wordless drawings in media/shared/payee/.
# Next door: 283 (the "safe account"), 67 (paying a bill), 318 (other people's money through your account).
id: 401-payee-check
status: published
unverified: "The words of the answers differ between banks: the steps use the Bank of Lithuania's words, not seen on a real bank screen"
order: 670
group: safe
reviewed: 2026-12-28
countryChecked: [step 1 tip]
translatedFrom: {lang: lt, source: "a7be7c09660f", practice: "50e4b22547c2"}
title: The bank says the payee's name doesn't match? Stop the transfer
summary: Before a transfer, the bank checks the name against the account number. If they don't match, don't send until you're sure who you're paying.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [payee-check]
uses: [spot-scam]
skills: {payee-check: Understand the bank's payee check}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Before a transfer, the bank compares the payee's name with the account number.
  - 'Match: you can go on. Close match: the bank shows the real name; compare.'
  - 'No match: stop, and check some other way.'
  - The payee says it's a bank error? That's what scammers say.
country:
  step 1 tip: 'since when banks check the payee, and for which transfers'
steps:
  - title: What is it?
    kind: read
    text: Before sending money, the bank compares the payee's name with the account number (1). You see the answer (2) before you confirm the transfer.
    image:
      src: media/shared/payee/check.svg
      alt: 'A phone with a bank transfer form. 1: two fields, the payee''s name and the account number 00 0000 0000 0000, outlined. 2: below them, a pink message with a red cross and lines of text, outlined.'
    tip: Your bank's website says since when it checks the payee, and for which transfers.
  - title: What does the answer mean?
    kind: read
    text: 'Match (1): you can go on. Close match (2): the bank shows the real name; compare. No match (3): stop. Couldn''t check (4): make sure some other way who you''re paying.'
    image:
      src: media/shared/payee/results.svg
      alt: 'Four answer rows, one under another. 1: green, with a tick. 2: yellow, with a wave sign, and a person sign by its second line. 3: pink, with a red cross. 4: grey, with a question mark.'
  - title: What do you do?
    kind: read
    text: |
      You're buying something from an ad and sending the money to the seller. The bank says the name doesn't match. The seller writes: “Ignore it, it's a bank error.”
    compare:
      - text: Send the money anyway
        good: false
        why: A mismatch is a serious sign. If the money goes to scammers, getting it back is very hard.
      - text: Stop the transfer and check
        good: true
        why: That works. Ask whose account it is, or pay when you collect the item.
  - title: The payee is checked only at your bank
    kind: read
    text: |
      The check happens only in your bank's app or website, when you make a transfer yourself.
    warning: Got a text or email saying you must “confirm the payee”? That's a scam; don't press the link.
---
Already sent the money and suspect a scam? Call your bank at once.

The lesson [“Told to move your money to a “safe account”? Hang up”](lesson:283-safe-account-scam) shows how to spot scammers who call “from the bank”.
