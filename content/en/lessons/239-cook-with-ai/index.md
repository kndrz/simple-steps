---
# Lesson: the learner lists what is in the fridge, and AI suggests a few dishes and a recipe in steps. Not learner text.
# Why this lesson: a cheerful, everyday use of AI: dinner from what is at home, without going to the shop.
#   Next door: 05 (a first question to AI), 22 (a recipe on the internet).
# Sources (opened and read 2026-12-27):
# - Without an account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK";
#   some may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - AI makes mistakes: "it can produce incorrect or misleading outputs"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth). So the person checks cooking times.
# - Cook it through: "Cook food thoroughly, especially meat, poultry, eggs and seafood"; "For meat and poultry, make sure
#   that juices are clear, not pink" (WHO Europe,
#   https://www.who.int/europe/news-room/fact-sheets/item/public-health-advice-on-food-safety-during-summer).
# - What you don't eat: AI doesn't know until you say; the example is "No nuts" (a preference, not health data).
# - 2026-12-28, after a walk as a newcomer: the WHO page read again (a copy of 2026-12-27), both sentences unchanged.
#   Step 4's text first says what to get ready (look in the fridge), then what you don't eat; that AI doesn't know
#   it is taught by question 2.
# The chat in step 1 is made up by us, not an AI answer; the step says so. We asked ChatGPT nothing.
# The list: 4 eggs, 3 potatoes, an onion, cheese, sour cream; it makes an omelette, a potato bake and potato pancakes.
# Pictures: from lessons 225, 213 and 203 (media/shared/chatgpt/): phone-paste.svg, type.svg, lang-reply-*.svg,
#   fix-own-*.svg.
id: 239-cook-with-ai
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen whether the AI suggests exactly three dishes and gives the times"
order: 508
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "b44570c45864", practice: "133b97d9dac6"}
title: What can you cook from what's in the fridge? Ask AI
summary: A few things in the fridge and no ideas? AI suggests a few dishes and writes a recipe in steps. No trip to the shop.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-cook]
uses: [copy-paste, ask-ai]
skills: {ai-cook: Ask AI for dishes from what you have at home}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “Suggest 3 simple dishes using only what I have. For each one, say how long it takes.”'
  - Under the request, list what you have in the fridge and the cupboard.
  - Like a dish? Ask for the recipe in short steps.
  - Say at once what you don't eat. Cook meat and fish through, even if the AI gave a shorter time.
open: https://chatgpt.com
steps:
  - title: 'See it: what a few things can make'
    kind: read
    text: We made up this chat; the AI may answer differently. Like one of the dishes? Ask for its recipe.
    example:
      app: An example we made up
      turns:
        - me: 'Suggest 3 simple dishes using only what I have: 4 eggs, 3 potatoes, an onion, cheese, sour cream.'
        - ai: |
            1. **Omelette with onion and cheese**: about 15 min.
            2. **Potato pancakes with sour cream**: about 30 min.
            3. **Potato bake with cheese**: about 50 min.
  - title: Try it with our list
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT suggests dishes from a list we made up. See what it offers.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: |
      Suggest 3 simple dishes using only what I have. I won't buy anything, but I have salt, oil and spices. For each one, say how long it takes.
      I have: 4 eggs, 3 potatoes, an onion, a piece of cheese, some sour cream.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try it with our list
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT suggests dishes from a list we made up. See what it offers.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: |
      Suggest 3 simple dishes using only what I have. I won't buy anything, but I have salt, oil and spices. For each one, say how long it takes.
      I have: 4 eggs, 3 potatoes, an onion, a piece of cheese, some sour cream.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of notes in the grown text field, which is circled. The microphone sign is at its bottom right, next to the round send button.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask for the recipe
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), type: “Write the recipe for the second dish in short steps.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short request typed in the box, 2 the round button with the arrow.'
    tip: No oven? Say so, and the AI suggests something else. Too many steps? Type “Shorter”.
  - title: Ask for the recipe
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), type: “Write the recipe for the second dish in short steps.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short request typed in the box, 2 the round button with the arrow.'
    tip: No oven? Say so, and the AI suggests something else. Too many steps? Type “Shorter”.
  - title: Now, your fridge
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Look in your fridge and cupboard. Say what you don't eat too, for example “No nuts”.
    there: There, paste the request, write what you have under it and press the arrow.
    prompt: 'Suggest 3 simple dishes using only what I have. I won''t buy anything, but I have salt, oil and spices. For each one, say how long it takes. I have:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: Cook meat and fish through, even if the AI gave a shorter time. The juices of cooked meat should be clear, not pink.
  - title: Now, your fridge
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Look in your fridge and cupboard. Say what you don't eat too, for example “No nuts”.
    there: There, paste the request, write what you have under it and press Enter.
    prompt: 'Suggest 3 simple dishes using only what I have. I won''t buy anything, but I have salt, oil and spices. For each one, say how long it takes. I have:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: Cook meat and fish through, even if the AI gave a shorter time. The juices of cooked meat should be clear, not pink.
---
Talking to AI for the first time? Start with [Your first question to AI](lesson:05-first-ai-question). Want to cook one particular dish? [Find a recipe on the internet](lesson:22-find-a-recipe) shows how to find its recipe.
