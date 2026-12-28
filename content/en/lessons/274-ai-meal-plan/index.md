---
# Home AI lesson: a week of dinners and one shopping list with ChatGPT. Not learner text.
# Why this lesson: the daily "what shall we cook?" and several trips to the shop; AI makes a plan and a list in a minute,
# and the learner adds what only they know (what's already at home, who doesn't eat what, how much to spend).
# Facts: lesson 239 (cooking from what's in the fridge) and lesson 269 (a plan by weeks) use the same steps and drawings
# (media/shared/chatgpt/*.svg; the word "Paste" was checked there). We made up the example chat.
# Facts checked 2026-12-28: ChatGPT without an account, see the header of lesson 05 (asked live 2026-12-23, signed out);
#   the first sign under an answer copies it (two sheets), see the header of lesson 07 (read live 2026-12-24).
# 2026-12-28, after walking the lesson in order: step 3 has a shorter sentence to type; its tip asks for cheaper
#   dishes (AI does not know a shop's prices, as the text after the steps says); a tip says how to copy the list.
id: 274-ai-meal-plan
status: published
unverified: "Nobody has sent ChatGPT this request: how the AI groups the list hasn't been seen on a real screen"
order: 543
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "43ce4134ff67", practice: "9f3bd07b2f10"}
title: What's for dinner this week? AI will plan the meals and a shopping list
summary: Tired of deciding what to cook every day? AI will plan the week's dinners and make one shopping list.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-meal-plan]
uses: [copy-paste, ask-ai]
skills: {ai-meal-plan: Plan a week of meals and a shopping list with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Say how many of you there are and what you don''t eat. Ask: “Plan 7 dinners and a shopping list.”'
  - Ask it to group the list by the shop's aisles.
  - Cross out what you already have at home. Check prices and ingredients yourself.
open: https://chatgpt.com
steps:
  - title: 'See it: dinners for three'
    kind: read
    text: A dinner for each day, then one shopping list at the end.
    example:
      app: Our made-up example
      turns:
        - me: There are three of us, and our child doesn't eat fish. Plan 3 dinners and a shopping list.
        - ai: |
            - Monday: chicken stew with rice.
            - Tuesday: pasta with minced meat and tomatoes.
            - Wednesday: an omelette with vegetables.
            - Shopping: chicken, rice, pasta, minced meat, tomatoes, eggs, a pepper.
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will plan the week's dinners and a shopping list.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: 'There are three of us, and our child doesn''t eat fish. Plan 7 simple dinners so that leftovers do for the next day''s lunch. At the end, give one shopping list grouped by the shop''s aisles. Keep it short.'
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
      ChatGPT will plan the week's dinners and a shopping list.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: 'There are three of us, and our child doesn''t eat fish. Plan 7 simple dinners so that leftovers do for the next day''s lunch. At the end, give one shopping list grouped by the shop''s aisles. Keep it short.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the enlarged text box are a few lines of text; the box is outlined.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Cross out what you have
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), write, for example, that you already have rice and potatoes. Press the arrow (2), and the AI will take them off the list.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: 'Too expensive? Write: “Suggest cheaper dishes.”'
  - title: Cross out what you have
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), write, for example, that you already have rice and potatoes. Press the arrow (2), and the AI will take them off the list.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1: a short answer typed in the box; 2: a round button with an arrow.'
    tip: 'Too expensive? Write: “Suggest cheaper dishes.”'
  - title: Now, your family
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write how many of you there are and what you don't eat.
    there: There, paste the request, write about your family under it and press the arrow.
    prompt: 'Plan 7 simple dinners and a shopping list grouped by the shop''s aisles. Keep it short, with no introduction. How many of us there are and what we don''t eat:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, outlined.'
    tip: Under the answer, press the two sheets and paste the list into your phone's notes. In the shop you can tick off what's in the basket.
  - title: Now, your family
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write how many of you there are and what you don't eat.
    there: There, paste the request, write about your family under it and press Enter.
    prompt: 'Plan 7 simple dinners and a shopping list grouped by the shop''s aisles. Keep it short, with no introduction. How many of us there are and what we don''t eat:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, outlined.'
    tip: You can print the list or send it to whoever goes shopping.
---
AI doesn't know what's in your fridge or what things cost in your shop. Check the list and cross out what you already have. If anyone in the family has an allergy, check the ingredients yourself.

Copy the list into your phone's notes and tick things off in the shop. See [A shopping list on your phone](lesson:115-shopping-list).
