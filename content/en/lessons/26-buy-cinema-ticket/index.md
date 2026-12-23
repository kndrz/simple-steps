---
# Facts checked 2026-12-23 (not learner text):
# - The order (day, film, time, plan of the hall, buy key): live websites of two cinema chains on a phone, up to
#   choosing seats; no ticket was bought.
# - The ticket comes by email, look in spam too; paid but no ticket: write to the cinema with the bank's
#   confirmation; tickets are often not refunded; a discount may need its card: the same chains' rules and FAQ.
# - The payment page was not seen live (it takes a real purchase), so its keys are described, not named.
# - Cookie windows of chatgpt.com and google.com: as in lessons 6 and 22.
# Cinema websites differ, so the pictures of steps 5 to 8 are general drawings (media/shared/tickets/).
# Translators: step 4's tip names the usual cinema websites of your country.
id: 26-buy-cinema-ticket
status: published
translatedFrom: {lang: lt, source: "4eebe3715b47", practice: "9089d019d34b"}
order: 26
group: life
reviewed: 2026-12-23
countryChecked: [step 4 tip]
title: Buy a cinema ticket online
summary: Film, time, seat, payment. Where it is not clear, AI tells you what to press.
minutes: 15
recipe: how-to
practiceFirst: true
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [web-search, email-address, ask-ai]
country:
  step 4 tip: the websites of the country's biggest cinema chains
short:
  - Press **Open chatgpt.com** below. A window about cookies? Press **Reject non-essential**. Write “Help me buy a cinema ticket online.”
  - In another tab, find your cinema's website. Choose the day, the film, the time and the seats.
  - Not sure what to press? Tell AI what you see on the screen.
  - Type your email address and pay. Do not give AI your card number or bank codes.
  - The ticket comes by email. Show it on your phone at the cinema.
open: https://chatgpt.com
explain:
  diagram: flow
  parts:
    - {show: you, look: blue}
    - helper
    - {show: ticket, look: amber}
    - {show: door-open, mark: tick}
  alt: 'From left to right: you, a helper beside you, a yellow ticket, and an open door with a green tick.'
  lines:
    - It is like going to the ticket desk with a friend who has been there before.
    - You say what you see. Your friend says what to do next.
    - You choose the film, and you pay.
steps:
  - title: Practise buying a ticket
    kind: do
    text: |
      Buy a ticket at a made-up cinema. Not sure what to press? Ask AI. You pay nothing here.

      After that you do the same on a real website.
  - title: They all ask for the same things
    kind: read
    text: |
      Cinema websites look different, but the order is nearly always the same:

      1. The film.
      2. The time.
      3. A seat in the hall.
      4. Your email address.
      5. Payment.
    image:
      src: media/shared/tickets/order.svg
      alt: 'Five cards with signs: 1 a strip of film, 2 a clock, 3 a seat, 4 an envelope, 5 a bank card.'
  - title: Ask AI to help you
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      In the text field, write this and send it:

      **Help me buy a cinema ticket online. Tell me one step at a time.**
    image:
      src: media/shared/chatgpt/phone-type.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. On the right, enlarged and circled: the text field with a text in it and the round send button with an arrow.'
    tip: Keep this tab open. You come back to it when you are not sure what to press.
  - title: Find your cinema
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      Press **Open google.com**. A window about cookies? Press **Reject all**.

      Search for “cinema tickets” and your town. Skip the ad (1). Open your cinema's own website (2).
    image:
      src: media/shared/search/results-phone.svg
      alt: A phone with a list of search results, its top part enlarged beside it. 1 is the dark label of an ad, with a red cross. 2 is the second result, circled, with a green tick.
    tip: Your cinema's website is often printed on its posters and on old tickets.
  - title: Choose the film and the time
    kind: do
    text: |
      Press the day (1). Find the film (2) and press the time (3).

      Not sure what to press? In the ChatGPT tab, write what you see: “I see films and times. What do I press?”
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'A cinema website on a phone, enlarged on the right. 1 is a day in the row of days, 2 a film poster, 3 the time 18:30.'
    detour: {lesson: 28-ask-ai-screen, label: How do I show AI my screen?}
  - title: Choose your seats
    kind: do
    text: |
      On the plan of the hall, press a free seat (1), one for each person. Taken seats have another colour. Then press the buy button (2).

      Not sure where to sit? Ask AI: “The hall has 8 rows. Which one is best?”
    image:
      src: media/shared/tickets/seats.svg
      alt: 'The plan of a cinema hall on a phone, enlarged on the right. The screen is at the top, rows of seats under it, taken ones grey. 1 is two free seats side by side, 2 the dark buy button.'
    tip: It asks for the kind of ticket? Choose adult or child. Buying with a discount? Bring the card that proves it.
  - title: Check and pay
    kind: do
    text: |
      Check the film, the day and the time (1). Type your email address (2). Choose your bank or card (3) and pay.

      Not buying today? Press **I did it, next**.
    image:
      src: media/shared/tickets/pay.svg
      alt: 'An order on a phone, enlarged on the right. 1 is the film, day and time, 2 the field with an envelope for the email address, 3 the ways to pay: two banks and a card.'
    tip: A ticket often cannot be returned, so check the film and the time before you pay.
    warning: Do not give AI your card number, PIN or bank codes.
  - title: Find your ticket
    kind: do
    away: true
    text: |
      Open your email. The ticket is in a message from the cinema. Show it on your phone at the cinema.

      No message? Look in the spam folder. Did not buy a ticket? Press **I did it, finish**.
    image:
      src: media/shared/tickets/ticket.svg
      alt: An email with a ticket on a phone, enlarged on the right. The square code of the ticket is circled.
    tip: You paid, but there is no ticket? Write to the cinema and add the confirmation from your bank.
---
Concert, theatre and bus tickets are bought the same way.

The pictures are general drawings without words. Your cinema's website will look a little different, but the order is much the same.

AI suggests what to press. What to buy, and whether to pay, is your decision.
