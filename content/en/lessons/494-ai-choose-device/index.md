---
# AI lesson: choosing a phone or a laptop, AI suggests three models for your needs and budget, and you check the price
#   and feel in a shop. Not learner text.
# Why this lesson: shop shelves are full of similar models, and the numbers (GB, mAh, inches) say nothing. A seller
#   often offers a dearer one. From plain words ("I make a lot of calls, the battery should last two days") AI makes a
#   short list with pros and cons. AI may not know the newest models and prices, so the lesson teaches checking them in
#   a shop. Lessons 225 (two offers), 313 (a used car) and 255 (a summary) are close; 313 is the model.
# The examples are made up: a phone up to 250 and a laptop up to 600; the model names are replaced with letters.
id: 494-ai-choose-device
status: published
unverified: "nobody has sent these requests to ChatGPT: nobody has seen on a real screen which models AI suggests"
order: 763
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "cbc9f3800a30", practice: "e62843751d2b"}
title: Choosing a new phone or computer? AI suggests three, and you check them
summary: Not sure which phone or laptop to buy? Tell AI what you'll use it for and how much you want to spend; AI suggests three and says what each is good at. Check the price in a shop.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-choose-device]
uses: [copy-paste, ask-ai]
skills: {ai-choose-device: Choose a phone or a computer with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write what you''ll use the device for and how much you want to spend. Then ask: “Suggest 3 models and say what each is good and bad at.”'
  - AI may not know the newest models and prices. Check them in a shop.
  - Before you buy, hold the device in your hands.
open: https://chatgpt.com
steps:
  - title: 'See it: a phone for your needs'
    kind: read
    text: We made up this chat and replaced the model names with letters. AI may answer differently and may not know the newest models or prices.
    example:
      app: An example we made up
      turns:
        - me: 'I''m choosing a phone for up to 250. I make a lot of calls and take photos, and the battery must last two days. Suggest 3 models and say what each is good and bad at.'
        - ai: |
            - A: the battery lasts two days, and the screen is big; photos in the dark are weaker.
            - B: the best camera of the three; the battery lasts about a day.
            - C: small and light; the screen is smaller.
            In the shop, check the price and whether the phone feels comfortable in your hand.
  - title: Try it with our needs
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will suggest three laptops for needs we made up.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      I'm choosing a laptop for up to 600. I'll use it for email, documents and video calls. A big screen and quiet running matter. Suggest 3 models and, for each, say what it's good and bad at. At the end, say what to check in the shop.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try it with our needs
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will suggest three laptops for needs we made up.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: |
      I'm choosing a laptop for up to 600. I'll use it for email, documents and video calls. A big screen and quiet running matter. Suggest 3 models and, for each, say what it's good and bad at. At the end, say what to check in the shop.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Does it all fit?
    kind: do
    only: [android, iphone]
    text: |
      Check that all three cost up to 600. At the end, there should be a list of what to check in the shop. If anything is missing, write it in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: A word you don't understand? Ask AI what it means in plain words.
  - title: Does it all fit?
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Check that all three cost up to 600. At the end, there should be a list of what to check in the shop. If anything is missing, write it in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: A word you don't understand? Ask AI what it means in plain words.
  - title: Now your own purchase
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Think what you'll use the device for and how much to spend. No name or address is needed.
    there: Paste the request, write what you need and for how much under it, and press the arrow.
    prompt: 'Suggest 3 models and, for each, say what it''s good and bad at. At the end, say what to check in the shop. What I need:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you pasted, ringed.'
    tip: Have an old device? Write what didn't suit you about it; the suggestions will fit better.
  - title: Now your own purchase
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Think what you'll use the device for and how much to spend. No name or address is needed.
    there: Paste the request, write what you need and for how much under it, and press Enter.
    prompt: 'Suggest 3 models and, for each, say what it''s good and bad at. At the end, say what to check in the shop. What I need:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you pasted, ringed.'
    tip: Have an old device? Write what didn't suit you about it; the suggestions will fit better.
---
AI can't see the shop, and prices and models change. Before you buy, check the price in the shop or on its website, and hold the device in your hands.

Choosing between two particular offers? The lesson [“Compare two offers with AI”](lesson:225-compare-offers-ai) helps.
