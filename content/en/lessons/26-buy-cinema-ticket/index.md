---
# This is the general version every fork starts from: it names no cinema and no country. The source language's
# lesson opens the website of the country's biggest cinema chain (forumcinemas.lt, read live on a phone on
# 2026-12-23: a cookie window with Accept all / Choose / Reject, a city, a row of days, films with their times).
# Translating: step 3's Open key is the place for your country's biggest cinema chain (country: step 3 open). Give it
# its own name (name:), say that name in step 3's text, and add its cookie window to meta.cookieWindows.
# Step 4 is written per device (beginner walk, 2026-12-24): on a computer the screenshot is on the clipboard, so the
# question is typed, not copied: copying it would replace the screenshot.
# Step 1's chat is an example written in advance: what an AI app would answer (docs/DECISIONS.md 005).
id: 26-buy-cinema-ticket
status: published
countryChecked: [step 3 open]
translatedFrom: {lang: lt, source: "5d7142f916d2", practice: "075c490e206c"}
order: 26
group: life
reviewed: 2026-12-23
title: Buy a cinema ticket online
summary: Take a screenshot, ask AI and press what it says. Step by step, up to the ticket.
minutes: 10
recipe: how-to
level: confident
ai-stage: ask
teaches: [buy-ticket]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open a cinema's website and take a screenshot of it.
  - 'Press **Open chatgpt.com**, add the screenshot and ask: “What do I press next? Tell me one step at a time.”'
  - Press what AI said. Unclear again? Take a new screenshot and ask the same question.
  - Never send AI a page with your card number or bank codes.
  - The ticket comes by email. At the cinema, show it on your phone.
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
  - title: See how AI helps
    kind: read
    text: Stuck on a cinema website? Send AI a screenshot with a question, and it tells you what to press.
    example:
      app: ChatGPT
      turns:
        - me: I want to buy a cinema ticket. What do I press next? Tell me one step at a time.
          image:
            src: media/shared/tickets/screenshot-films.svg
            alt: 'A screenshot of a cinema website on a phone: a row of days, under it three films with posters and yellow times, the first with 15:00, 18:30 and 21:00.'
        - ai: |
            I see a list of films. Next to the film you want, press a time, for example **18:30**.

            When a new page opens, send me a new screenshot.
  - title: Practise buying a ticket
    kind: do
    text: |
      Take a screenshot, ask AI and press what it says. You pay nothing here. The example shows a phone, but a computer works the same way.
  - title: Open a cinema's website
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: |
      In the Google tab, search for your cinema and open its own website. You see days (1), films (2) and times (3).

      Take a screenshot of this page and come back here.
    image:
      src: media/shared/tickets/film-time.svg
      alt: 'A cinema website, drawn on a phone (wider on a computer), enlarged on the right. 1 is a day in the row of days, 2 a film poster, 3 the time 18:30.'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: 'Any cinema works: the order is the same.'
  - title: Ask AI what to press
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Copy this question and open ChatGPT.
    prompt: I want to buy a cinema ticket. The screenshot shows my screen. What do I press next? Tell me one step at a time, in plain words.
    there: There, press **+** (1), **Photos** (2) and choose the screenshot. Hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: In a phone's browser you can add a picture without an account.
  - title: Ask AI what to press
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Copy this question and open ChatGPT.
    prompt: I want to buy a cinema ticket. The screenshot shows my screen. What do I press next? Tell me one step at a time, in plain words.
    there: There, press **+** (1), **Photo Library** (2) and choose the screenshot. Hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: In a phone's browser you can add a picture without an account.
  - title: Ask AI what to press
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Your computer already holds the screenshot. Paste it and type: **What do I press next? Tell me one step at a time.**
    there: 'There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, type the question (1), then press the arrow (2).'
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text box a pasted picture, under it the question (1), and at the right edge the round send key with an arrow (2).'
    tip: Asked to sign in? A free account will do.
  - title: Do what AI says
    kind: do
    sensitive: true
    tabOf: 3
    text: |
      Return to the cinema's website and press what AI said. First the time of the film, then a free seat (1) and the buy button (2).

      Unclear again? Take a new screenshot and ask again in the same chat.
    image:
      src: media/shared/tickets/seats.svg
      alt: 'The plan of the hall, drawn on a phone (wider on a computer), enlarged on the right. The screen at the top, rows of seats, taken ones grey. 1 two free seats side by side, 2 the dark buy button.'
    warning: Never send AI a page with your card number or bank codes. There, ask in words.
    tip: You don't have to buy today. Bought it? The ticket comes by email; show it on your phone at the cinema. No email? Look in the spam folder.
---
Concert, theatre and bus tickets are bought the same way.

The pictures are general drawings without words. A real website looks a little different, but the order is much the same.

AI suggests what to press. What to buy, and whether to pay, is your decision.
