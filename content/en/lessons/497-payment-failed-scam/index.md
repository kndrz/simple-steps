---
# Safety lesson: a message or e-mail says a subscription payment failed and the service will stop, with a link to
#   "update your card": usually a scam. Check in the app or on the website itself. Not learner text.
# Why: people really pay for films, music, phone plans or storage, so the message looks real, and the threat to stop
#   the service rushes them. The fake page asks for the card, then for the bank's confirmation code.
# Facts (read 2026-12-28):
# - Netflix Help, "Phishing or suspicious emails or texts claiming to be from Netflix"
#   (https://help.netflix.com/node/65674): the company never asks for card numbers, bank details or passwords in a
#   text or e-mail; don't press links you're not sure about, go to the company's website directly.
# - US FTC, 2024-09-04, "Don't take the bait on phishing scams" (https://consumer.ftc.gov/node/86214): the example is
#   a message about a problem with a streaming account; "Don't click. There's likely nothing wrong."; contact the
#   company through a link you already use or a number you know. The advice fits any country.
# - What to do after entering a card: as in lesson 195 (the bank, the police).
# The sender and the address are made up (….example). Pictures: a new wordless drawing, media/shared/payscam/; the last step uses lesson 12's drawing (media/shared/safety/call-back.svg).
# Next door: 90 (subscriptions), 376 (the sender's address), 195 (a parcel text), 12 (is it a scam).
id: 497-payment-failed-scam
status: published
translatedFrom: {lang: lt, source: "745c7f7628c1", practice: "9a5569f709b7"}
order: 766
group: safe
reviewed: 2026-12-28
title: A message says your payment failed? Check in the app itself
summary: Scammers write in the name of film, music and phone companies that your payment failed and you must update your card, or the service stops. The link leads to a fake page.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [payment-failed-scam]
skills: {payment-failed-scam: Spot a fake message about a failed payment}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A message or email says your subscription payment failed and the service will stop? Don't press the link.
  - Open that service's app or website yourself and check your account.
  - All fine there? Delete the message.
  - Already entered your card details? Call your bank right away.
steps:
  - title: “Update your card”
    kind: read
    text: |
      Scammers send these messages in the name of well-known services: films, music, phone plans, photo storage. The threat that the service will stop is there to rush you. The link leads to a fake page asking for your card details.
    example:
      got:
        from: Films
        text: 'Your payment failed. Update your card within 24 hours, or your account will be suspended: **films-account.example**'
  - title: What do you do?
    kind: read
    text: |
      You watch films on this service every evening. Do you press the link?
    compare:
      - text: Press the link and enter your card details, so the films don't stop
        why: The page is fake; your card details would go to the scammers.
        good: false
      - text: Don't press it, and check your account in the app
        why: That works. If the payment really failed, the app shows it.
        good: true
  - title: Check in the app
    kind: do
    away: true
    text: Open that service's app yourself (1). In your account, check that the subscription is active (2). All fine? Delete the message.
    image:
      src: media/shared/payscam/check.svg
      alt: 'Two phones. 1: on the left, an app''s icon on the home screen is ringed. 2: on the right, on the account page, a line with a green tick is ringed.'
    tip: No app? Type the service's address in the browser yourself and sign in.
  - title: Already entered your card details?
    kind: read
    text: |
      Call your bank right away on the number on your card and ask them to block it. Then report it to the police. Keep the message – it's evidence.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a bank card with the bank's phone number ringed. An arrow points to a phone that dials that number.
    warning: Your bank sent a confirmation code, but you aren't buying anything? Don't enter it anywhere; scammers are trying to pay with your card.
---
The same tricks come by email too: the logo, the colours and the signature look real. The [sender's address lesson](lesson:376-check-sender) shows how to check who really sent it.

Paying for a subscription you no longer need? The [subscriptions lesson](lesson:90-cancel-subscription) shows how to cancel it.
