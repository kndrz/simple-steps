---
# Stay-safe lesson: in the name of a hotel, a booking app message asks you to enter your card again through a link.
# Not learner text. Translated from the Lithuanian lesson. Why: scammers take over real hotels' accounts on booking
# sites and write to guests in the same chat: the card "couldn't be verified", the booking "will be cancelled" unless
# you confirm it through a link within hours. The link leads to a fake payment page (Which?, 2025-01-29 "A scammer
# messaged me through Booking.com's app"; Bitdefender and BleepingComputer on taken-over hotel accounts).
# Booking.com says it never asks for payment details by email, chat message, text or phone; the advice is to check
# the booking and its payment terms yourself and to contact the hotel on a number you trust. The message, the hotel
# and the address are made up.
# Next door: 165 (where a link goes), 148 (lock a card), 311 (asked to vote; the pull request with 311 to 315).
# Pictures: wordless drawings (media/shared/bookingscam/): the list of trips in an app; a booking with the phone
# number, and the call screen.
id: 322-booking-scam
status: published
order: 591
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "0405bcee20fb", practice: "956962c671d4"}
title: The hotel asks for your card details in a message? Check your booking first
summary: The hotel writes in the booking app that your card wasn't verified, and sends a link? That's how scammers write. Open the booking yourself.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [booking-scam]
uses: [spot-scam, check-link]
skills: {booking-scam: Spot a fake hotel message about your card}
platforms: [android, iphone]
short:
  - The hotel writes that your card couldn't be verified and asks you to do it through a link? It's a scam.
  - Scammers take over real hotels' accounts, so the message comes into the same chat.
  - Don't press the link. Open the app or website you booked on yourself, and look at the booking.
  - Not sure? Call the hotel on the number in your booking.
steps:
  - title: A message from the hotel
    kind: read
    text: |
      Scammers sometimes take over a real hotel's account on a booking website. Then they write to guests in the same chat the hotel would use.
    example:
      got:
        from: Seaside Hotel
        text: 'Hello! **We couldn''t verify your card.** Please confirm it **within 12 hours**, or your booking will be cancelled: **confirm-booking.example**'
  - title: What do you do?
    kind: read
    text: |
      The link opens a page that looks like the booking website and asks for your card details.
    compare:
      - text: Enter your card details so the booking isn't cancelled
        why: The page is fake. Your card details would go to the scammers.
        good: false
      - text: Leave the link alone and check the booking in the app
        why: Good. If something really is wrong, you'll see it in the booking itself.
        good: true
  - title: Check the booking yourself
    kind: do
    away: true
    text: Open the app or website you booked on yourself, and find the booking (1). It shows whether the booking stands and how to pay for it.
    image:
      src: media/shared/bookingscam/trips.svg
      alt: 'A phone with a list of trips. 1: the first card, with a house picture and a green tick, is marked.'
  - title: Call the hotel
    kind: do
    away: true
    sensitive: false
    text: Find the hotel's phone number in the booking (1) and call it (2). Ask whether they really wrote to you about your card.
    image:
      src: media/shared/bookingscam/call-hotel.svg
      alt: 'Two phones. On the left, a booking; 1: a line with a phone sign is marked. On the right, the call screen; 2: the green key with a phone at the bottom is marked.'
    tip: Don't reply to that message. If scammers have taken over the account, they're the ones who'll answer.
---
Booking.com says it never asks for payment details by email, message or phone. If your card really didn't work, it shows in the booking itself, in the app.

Already entered your card details? Lock the card straight away and call your bank. To lock a card, see [“Lost your card? Lock it in the app”](lesson:148-lock-card). To see where a link really goes, see [“See where a link goes before you press it”](lesson:165-check-link).
