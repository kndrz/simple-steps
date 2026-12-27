---
# Safety lesson: a fake giveaway on social media. Not learner text.
# Translated from the Lithuanian lesson. Why: fake pages copy a well-known shop's name and logo, promise vouchers or
# prizes for a share and a form, and the form asks for card details or a small "delivery" fee. One rule: a real
# prize costs nothing, and nobody asks for card details. Built like lesson 195 (parcel fee).
# The shop and the address are made up (Family Goods, familygoods-gifts.example). Next door: 30 (fake ads),
# 162 (selling scam), 165 (where a link goes), 148 (lock a card).
# Pictures: a wordless drawing (media/shared/giveaway/): a search, the first row is the shop's own site;
# the last step uses lesson 12's drawing (media/shared/safety/call-back.svg).
id: 303-fake-giveaway
status: published
order: 572
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "59f8b4c9afc2", practice: "86adb411b591"}
title: Won a prize? If it asks for your card, it's a scam
summary: A page with a well-known shop's name gives away vouchers for a share and a form? A real giveaway never asks for card details or a fee.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [giveaway-scam]
uses: [spot-scam]
skills: {giveaway-scam: Spot a fake giveaway}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A prize or a voucher for a share and a form? Check first.
  - A real giveaway doesn't ask for card details or a “delivery” fee.
  - Find the shop's website yourself and see if the giveaway is real.
  - Already entered your card details? Call your bank right away.
steps:
  - title: A shop “gives away”
    kind: read
    text: |
      Scammers make posts like this by the thousand. The page copies a well-known shop's name and logo, and the form asks for card details.
    example:
      got:
        from: Family Goods
        text: 'We''re 25 years old! **Free gift vouchers** for the first 500 people. Share this post and **fill in the form: familygoods-gifts.example**'
  - title: What do you do?
    kind: read
    text: |
      You know the shop, and the page has its logo. At the end, the form asks for your card, because “delivery has a small fee”.
    compare:
      - text: Enter the card; it's only a small fee
        why: The scammers don't want the fee; they want your card details.
        good: false
      - text: Write nothing and check on the shop's website
        why: That works. A real giveaway would be on the shop's website too.
        good: true
  - title: Check for yourself
    kind: do
    away: true
    text: Search for the shop's name and open its website (1). Look for news of the giveaway there. Found nothing? Don't press the link in the post.
    image:
      src: media/shared/giveaway/check.svg
      alt: 'A search page. At the top, a search box with typed text. 1, the first result, with a shop sign, is outlined.'
    tip: A fake page is often only a few days old and has just a few posts.
  - title: Already entered your card?
    kind: read
    text: |
      Call your bank right away on the number on your card and ask them to block it. Then report it to the police.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a bank card with the bank's phone number ringed. An arrow points to a phone that dials that number.
    warning: A “bank” calls and asks for a code to “cancel the payment”? Hang up. It's the same scammers.
---
Real giveaways exist, but a prize costs nothing, and nobody asks for your card details. And certainly nobody asks for your bank login, PIN or a code from a message.

You can often lock the card yourself in your bank's app, as [“Lost your card? Lock it in the app”](lesson:148-lock-card) shows. Where a link really goes is in [“See where a link goes before you press it”](lesson:165-check-link).
