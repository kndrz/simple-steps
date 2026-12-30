---
# AI lesson: AI makes a month-by-month sowing and planting calendar for a garden. Not learner text.
# Translated from the Lithuanian lesson; built like lessons 269 and 274, with the same ChatGPT drawings.
# The example is made up and holds only common knowledge; AI doesn't know this year's weather or the seed
# variety, so the lesson says to check the forecast (lesson 86) and the seed packet.
# Country-neutral: the example names no place; its months follow from the frost date the example itself gives
#   ("frosts until late May"), and step 4 asks the learner for their region. A fork changes both to its climate.
# Facts checked 2026-12-28 (for the source country): frosts in May, the national weather service,
#   https://www.meteo.lt/app/uploads/2026/05/Salna_geg.11-d-1.pdf ; tomatoes sown indoors 8 to 10 weeks before the
#   last frost and planted out after it:
#   https://www.tv3.lt/naujiena/gyvenimas/pasake-kada-galima-seti-pomidorus-isidemekite-n1212228
# 2026-12-28, after walking the lesson in order: step 3 asks one short question; step 4 also asks for the region
#   (the request ends "and where"); a tip says how to copy the calendar.
id: 284-ai-garden
status: published
unverified: "Nobody has sent ChatGPT this request: the calendar it makes hasn't been seen on a real screen"
order: 553
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "8e97224af52a", practice: "60eb84ccb209"}
title: When to sow and plant? AI makes a garden calendar
summary: Not sure when to sow tomatoes and when to plant them outside? AI makes a month-by-month calendar for your garden.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-garden]
uses: [copy-paste, ask-ai]
skills: {ai-garden: Make a garden calendar with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Say what you''ll grow and whether you have a greenhouse. Ask: “Make a sowing and planting calendar by month.”'
  - Ask what you don't know, for example when to plant garlic.
  - Before planting outside, check the weather forecast and the seed packet.
open: https://chatgpt.com
steps:
  - title: 'See it: three vegetables'
    kind: read
    text: For each month, the calendar says what to do indoors and what outside.
    example:
      app: Our made-up example
      turns:
        - me: Outdoor garden, frosts until late May. I'll grow tomatoes, cucumbers and onions. Make a calendar by month.
        - ai: |
            - March: sow tomato seeds indoors on the windowsill.
            - Late April: plant onion sets outside.
            - Late May: sow cucumbers outside once the soil is warm.
            - Early June: move the tomato seedlings outside.
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will make a garden calendar by month.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: 'My garden is outdoors, I have no greenhouse, and frosts last until late May. I''ll grow tomatoes, cucumbers, carrots, onions and dill. Make a sowing and planting calendar by month: what to sow indoors, what outside and when to transplant. Keep it short, as a list.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held on the text box. Enlarged on the right: in a small dark menu above the finger, the first choice, Paste, is outlined.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will make a garden calendar by month.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: 'My garden is outdoors, I have no greenhouse, and frosts last until late May. I''ll grow tomatoes, cucumbers, carrots, onions and dill. Make a sowing and planting calendar by month: what to sow indoors, what outside and when to transplant. Keep it short, as a list.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the enlarged text box are a few lines of text; the box is outlined.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask what you don't know
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), ask, for example, when to plant garlic. Press the arrow (2), and the AI will answer.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Have a greenhouse? Write, for example, “I'll grow the tomatoes in a greenhouse; change the calendar.”
  - title: Ask what you don't know
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), ask, for example, when to plant garlic. Press the arrow (2), and the AI will answer.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1: a short answer typed in the box; 2: a round button with an arrow.'
    tip: Have a greenhouse? Write, for example, “I'll grow the tomatoes in a greenhouse; change the calendar.”
  - title: Now, your garden
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write what you'll grow, whether you have a greenhouse and your region.
    there: There, paste the request, write about your garden under it and press the arrow.
    prompt: 'Make a sowing and planting calendar by month for my garden: what to sow indoors, what outside and when to transplant. Keep it short, as a list, with no introduction. What I''ll grow and where:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, outlined.'
    tip: Under the answer, press the two sheets and paste the calendar into your phone's notes. In spring you won't have to look for it.
  - title: Now, your garden
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write what you'll grow, whether you have a greenhouse and your region.
    there: There, paste the request, write about your garden under it and press Enter.
    prompt: 'Make a sowing and planting calendar by month for my garden: what to sow indoors, what outside and when to transplant. Keep it short, as a list, with no introduction. What I''ll grow and where:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, outlined.'
    tip: You can print the calendar and hang it by the door.
---
AI doesn't know this year's weather. Before planting outside, check the forecast for frost, as [“Check tomorrow's weather”](lesson:86-weather) shows.

The time on the seed packet fits that variety, so it matters more than the AI's advice.
