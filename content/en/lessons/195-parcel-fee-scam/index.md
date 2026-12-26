---
id: 195-parcel-fee-scam
status: published
order: 431
group: safe
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "ea1be6d1fe32", practice: "1e6e55a56815"}
countryChecked: [short 4, step 4 tip, step 3 tip]
title: A text says “pay for your parcel”? Check first
summary: A message says your parcel is held and asks for a small amount. How to spot the trick and where to check the parcel yourself.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [parcel-scam]
skills: {parcel-scam: Spot a fake parcel message}
uses: [spot-scam, parcel-locker]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A message asks you to pay for a parcel through a link? Don't press it; check for yourself. Usually it's a scam.
  - Couriers don't ask you by message to pay for delivery.
  - Check the parcel yourself, in the shop's email or the courier's app.
  - Already entered your card? Call your bank right away, then the police.
country:
  short 4: the police
  step 4 tip: where to report a scam
  step 3 tip: where to forward a scam text
steps:
  - title: Your parcel is “held”
    kind: read
    text: |
      Thousands of people get this message at once. The amount is small, so you don't stop to think. The link leads to a fake page that asks for your card.
    example:
      got:
        from: Courier
        text: 'Your parcel is held. **Pay a 1.99 fee** by 23:59 today: **courier-parcel.example**'
  - title: What do you do?
    kind: read
    text: |
      You really are waiting for a parcel. Do you pay through the link in the message?
    compare:
      - text: Press the link and pay; it's only 1.99
        why: Scammers don't want 1.99. They want your card details.
        good: false
      - text: Don't press it, and check the parcel yourself
        why: That works. A real parcel shows up without the message's link.
        good: true
  - title: Check the parcel yourself
    kind: do
    away: true
    text: In the shop's order email, press the button to track the parcel (1). There you'll see where the parcel really is. Ordered nothing and pressed nothing? Delete the message.
    image:
      src: media/shared/parcel/parcel-track.svg
      alt: 'Two phones. 1: in the order email, the blue button, outlined. Then a page with the parcel''s route: three green dots and one empty.'
    tip: Many countries have a number or address where you can forward scam texts. Look it up on your police's website.
  - title: Already entered your card?
    kind: read
    text: |
      Call your bank right away on the number on your card and ask them to block it. Don't delete the message. Then report it to the police.
    tip: You can usually also report it on the police website.
    warning: A “bank” calls and asks for a code to “cancel the payment”? Hang up. It's the same scammers.
---
A real courier writes about a parcel you're waiting for. Its tracking number is already in the shop's email. Sometimes customs really must be paid. Then check in the courier's app or website, opened yourself, not through a link. More signs of scams are in [lesson 4](lesson:04-scams).
