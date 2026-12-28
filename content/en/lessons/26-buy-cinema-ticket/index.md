---
# This is the general version every fork starts from: it names no cinema and no country. The source language's
# lesson opens the website of the country's biggest cinema chain (forumcinemas.lt, read live on a phone on
# 2026-12-23: a cookie window with Accept all / Choose / Reject, a city, a row of days, films with their times).
# Translating: step 3's Open key is the place for your country's biggest cinema chain (country: step 3 open). Give it
# its own name (name:), say that name in step 3's text, and add its cookie window to meta.cookieWindows.
# Step 4 is written per device (beginner walk, 2026-12-24): on a computer the screenshot is on the clipboard, so the
# question is typed, not copied: copying it would replace the screenshot.
# Site review 2026-12-28 (finding 11): the lesson teaches the purchase itself; AI only helps when the learner is stuck
# (steps 4 to 6: "All clear? Go on."). The steps keep their number and kind, so saved progress needs no move. Step 1
# shows the order of a purchase (order.svg). The order page and the payment page were not seen live (they need a real
# purchase), so step 7 does not name their buttons: it says what to check and "the payment button".
id: 26-buy-cinema-ticket
status: published
countryChecked: [short 1, step 3 open]
translatedFrom: {lang: lt, source: "a509d45cc6f6", practice: "de7f26a39717"}
order: 26
group: life
reviewed: 2026-12-23
title: Buy a cinema ticket online
summary: Choose the film, the time and a seat, check the order and pay. The ticket comes by email.
minutes: 10
recipe: how-to
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open google.com** and open your cinema's own website. Choose the city, the day, the film and the time.
  - On the plan of the hall, press a free seat, then the buy button.
  - Check the film, date, time and price. If all is right, pay.
  - The ticket comes by email. At the cinema, show it on your phone.
  - Stuck? Send AI a screenshot and ask what to press. Never send it the payment page.
open: {url: https://www.google.com, name: Google}
explain:
  diagram: flow
  parts:
    - {show: you, look: blue}
    - credit-card
    - {show: ticket, look: amber}
    - {show: door-open, mark: tick}
  alt: 'From left to right: you, a bank card, a yellow ticket, and an open door with a green tick.'
  lines:
    - It is the same as buying a ticket at the cinema's ticket desk.
    - You choose the film, the time and a seat, then you pay.
    - Only the ticket comes by email, and you show it on your phone.
steps:
  - title: See how buying goes
    kind: read
    text: A ticket is bought in five steps. You choose the film (1), the time (2) and a seat (3), type your email address (4) and pay (5). Then the ticket comes by email.
    image:
      src: media/shared/tickets/order.svg
      alt: 'Five cards with signs: 1 a strip of film, 2 a clock, 3 a seat, 4 an envelope, 5 a bank card.'
  - title: Try buying a ticket
    kind: do
    text: |
      In a made-up cinema, choose a show and a seat, check the order and pay. You pay nothing here. The example shows a phone, but a computer works the same way.
  - title: Open a cinema's website
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      In the Google tab, open your cinema's own website. Choose the day (1), the film (2) and the time (3). Unclear? Take a screenshot.
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'A cinema website, drawn on a phone (wider on a computer), enlarged on the right. 1 is a day in the row of days, 2 a film poster, 3 the time 18:30.'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: 'Any cinema works: the order is the same.'
  - title: Unclear? Ask AI
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      All clear? Go on. If not, copy the question and open ChatGPT.
    prompt: I want to buy a cinema ticket. The screenshot shows my screen. What do I press next? Tell me one step at a time, in plain words.
    there: There, press **+** (1), **Photos** (2) and choose the screenshot. Hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: In a phone's browser you can add a picture without an account.
  - title: Unclear? Ask AI
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      All clear? Go on. If not, copy the question and open ChatGPT.
    prompt: I want to buy a cinema ticket. The screenshot shows my screen. What do I press next? Tell me one step at a time, in plain words.
    there: There, press **+** (1), **Photo Library** (2) and choose the screenshot. Hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: In a phone's browser you can add a picture without an account.
  - title: Unclear? Ask AI
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      All clear? Go on. If not, paste the screenshot and type: **What do I press next? Tell me one step at a time.**
    there: 'There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, type the question (1), then press the arrow (2).'
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text box a pasted picture, under it the question (1), and at the right edge the round send key with an arrow (2).'
    tip: Asked to sign in? A free account will do.
  - title: Choose a seat and check the order
    kind: do
    sensitive: true
    tabOf: 3
    text: |
      On the plan of the hall, press a free seat (1) and the buy button (2).

      Check the film, date, time and price. If all is right, press the payment button. Look for the ticket in your email.
    image:
      src: media/shared/tickets/seats.svg
      alt: 'The plan of the hall, drawn on a phone (wider on a computer), enlarged on the right. The screen at the top, rows of seats, taken ones grey. 1 two free seats side by side, 2 the dark buy button.'
    warning: Never send AI a screenshot of the payment page. There, ask in words.
    tip: You don't have to buy today. No email with the ticket? Look in the spam folder. At the cinema, show the ticket on your phone.
---
Concert, theatre and bus tickets are bought the same way.

The pictures are general drawings without words. A real website looks a little different, but the order is much the same.

If you get stuck, AI tells you what to press. What to buy, and whether to pay, is your decision.
