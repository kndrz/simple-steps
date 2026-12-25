---
# Services lesson: topping up a prepaid phone plan online. Not learner text.
# Why: prepaid plans are common, and a trip to a kiosk for a top-up voucher is often avoidable.
# Facts (2026-12-25): Lithuanian prepaid brands' apps say you top up "with one button" by e-banking, card or voucher
# code (App Store pages, see the lt file). No one opened the brands' top-up pages, so the flow is drawn in general
# and unverified: says so. A fork: your country's prepaid brands go in the country: places.
# Pictures: drawings without words, shared by every language (media/shared/topup/*.svg); amounts are plain numbers. Pages without a device frame, so they fit a phone and a computer.
id: 74-top-up
status: published
translatedFrom: {lang: lt, source: "672b62afd9df", practice: "fd53342988f7"}
order: 303
group: services
reviewed: 2026-12-25
unverified: "No one has seen a provider's top-up page on a real screen: the key, the form and the choice of bank are drawn in general"
title: Top up your phone plan online
summary: Running out of credit on your phone? Top it up from your phone or computer in a minute, without going to a kiosk.
minutes: 3
recipe: how-to
level: everyday
teaches: [top-up]
skills: {top-up: Top up a phone plan online}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open your phone provider's website or app and press the top-up button.
  - Type the phone number and check it once more.
  - Choose the amount and pay through your bank.
  - Prepaid phone brands let you top up on their own websites and apps.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 4: the country's prepaid phone brands
  step 1 tip: the country's prepaid phone brands and their apps
countryChecked: [short 4, step 1 tip]
steps:
  - title: Open the top-up
    kind: do
    away: true
    text: Open your phone provider's website or app. Press the big “Top up” button (1).
    image:
      src: media/shared/topup/topup-open.svg
      alt: A provider's website. 1, a blue key with a phone and a plus sign, outlined.
    tip: Use your provider's own website or app. Type the address yourself; don't go through an ad in the search results.
  - title: Number and amount
    kind: do
    away: true
    text: Type the phone number (1) and check every digit. Choose the amount (2) and press the pay button (3).
    image:
      src: media/shared/topup/topup-form.svg
      alt: 'A top-up form. 1, the number box with a phone sign, outlined. 2, of three amounts, 5, 10 and 20, the blue 10, outlined. 3, at the bottom, a green key, outlined.'
    tip: Topping up someone else's phone? Copy the number from their message; don't type it from memory. Money sent to the wrong number may not come back.
  - title: Pay
    kind: do
    sensitive: true
    away: true
    text: Choose your bank (1). The bank's page opens; confirm the payment. Back on the site, you see a green tick (2).
    image:
      src: media/shared/topup/topup-pay.svg
      alt: 'Two screens of a website. 1, of four bank signs, the first one, outlined. 2, on the next screen, a big green tick, outlined.'
    warning: An unknown number asks you to top up a phone fast, even if it says it's your child? Don't pay; call their real number.
---
Some top-ups also work in your bank's app; look in its payments.
