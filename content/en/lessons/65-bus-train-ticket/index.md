---
# Everyday lesson: a long-distance bus or train ticket bought on the carrier's website or app and shown on the phone.
# Not learner text. Not lesson 26 (cinema ticket): that one teaches asking AI from a screenshot; this one fills in a
# journey search (from, to, when), picks a departure and a discount, and shows the ticket to the inspector.
# This is the general version every fork starts from: it names no carrier and no country.
# Facts checked 2026-12-25 (the source language's lesson names its country's railway and bus sites and their sources):
# carriers sell tickets on their own websites and apps; a bus ticket in an app is shown to the driver on the phone, with
# no printing (https://apps.apple.com/us/app/id1468253904); a railway app keeps every ticket in one place and changes or
# refunds it (https://apps.apple.com/lt/app/ltg-link/id1594730224).
# Translating: short 5 and step 2's tip name your country's railway and bus ticket sites (country:).
# Pictures: wordless drawings shared by every language (media/shared/ticket/*.svg).
id: 65-bus-train-ticket
status: published
translatedFrom: {lang: lt, source: "b5f9957d55f7", practice: "a927e35cb2f3"}
countryChecked: [short 5, step 2 tip]
order: 264
group: life
reviewed: 2026-12-25
title: Buy a bus or train ticket online
summary: Going to another town? Buy the ticket on your phone ahead of time, and show it on the screen on the way.
minutes: 5
recipe: how-to
level: everyday
teaches: [travel-ticket]
skills: {travel-ticket: Buy a bus or train ticket online}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open the railway's or the bus company's website or app.
  - Type where you travel from and to and on which day, then press the search button.
  - Choose a time and, if you have one, a discount. Pay.
  - The ticket comes by email. On the way, show it on your phone.
  - The railway and the bus companies sell tickets on their own websites and apps.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 5: where the country's train and bus tickets are sold online
  step 2 tip: the railway's and the bus companies' own websites and apps
steps:
  - title: Why it helps
    kind: read
    text: You can buy the ticket on your phone or computer ahead of time, with no queue at the ticket office. On the way, you show it on the phone's screen.
    image:
      src: media/shared/ticket/ticket-idea.svg
      alt: 'A phone with a ticket: the route and a square barcode. An arrow leads to a bus.'
  - title: Find the journey
    kind: do
    away: true
    text: |
      Open the railway's or the bus company's website or app. Type where you travel from and to (1), and the day (2). Press the button with a magnifying glass (3).
    image:
      src: media/shared/ticket/ticket-search.svg
      alt: 'Two phones. 1: two boxes with a place sign are outlined. 2: a box with a calendar sign. 3: a blue button with a magnifying glass. Then a list of departures.'
    tip: Buy on the company's or the station's website or app, or their official ticket site. Don't buy through an ad in the search results.
  - title: Choose a departure
    kind: do
    away: true
    text: |
      In the list, press the time that suits you (1). Have a discount? Tick it (2). Press the button at the bottom.
    image:
      src: media/shared/ticket/ticket-pick.svg
      alt: 'Two phones. 1: in the list of departures, the second line is outlined. 2: on the next screen, a ticked line is outlined.'
    tip: With a discount ticket, carry the document that proves it. An inspector may ask for it.
  - title: Pay
    kind: do
    sensitive: true
    away: true
    text: |
      Type your email, choose how to pay and press the pay button (1). A bank page may open: confirm, and you come back. The ticket comes by email.
    image:
      src: media/shared/ticket/ticket-pay.svg
      alt: 'Two phones. 1: on the payment screen, the blue button at the bottom is outlined. Then the ticket with a square barcode.'
    warning: 'Never send your card number or bank codes to anyone: not by message, not as a screenshot, not to AI.'
  - title: Show the ticket
    kind: do
    away: true
    sensitive: true
    text: |
      On the way, open the email or app and show the ticket's code (1).
    image:
      src: media/shared/ticket/ticket-show.svg
      alt: 'A phone with a ticket. 1: the square barcode is outlined.'
    tip: Bought it on a computer, or worried your phone runs out of battery? Open the email with the ticket on your phone, or print the ticket.
---
No email with the ticket? Look in the spam folder. You can usually change or refund the ticket where you bought it.
