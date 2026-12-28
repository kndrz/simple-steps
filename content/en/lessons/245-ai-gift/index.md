---
# Lesson: the learner says who the gift is for and how much they can spend; the AI suggests a few ideas and says why
#   each one fits. Not learner text.
# Why this lesson: a cheerful, everyday use of AI: a gift for a birthday or a holiday when ideas run out. Next door: 239
#   (dishes with AI; its steps are the model), 178 (a picture for a card with AI), 05 (a first question to AI).
# Sources (opened and read 2026-12-27):
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; some
#   may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - AI makes mistakes: "it can produce incorrect or misleading outputs"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth). So the person checks prices and products.
# - No name needed: age and interests are enough for the AI (lesson 13: what you write to the AI is kept by the company).
# - 2026-12-28, after a walk as a newcomer: the last step's title is "Now your own gift", as in Lithuanian. No fact
#   changed.
# The chat in step 1 is ours, not an AI answer; the step says so. We asked ChatGPT nothing.
# Amounts have no currency, as in lesson 09, so a fork writes its own.
# Pictures: from lessons 239 and 213 (media/shared/chatgpt/): phone-paste.svg, type.svg, lang-reply-*.svg, fix-own-*.svg.
id: 245-ai-gift
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen whether the AI suggests exactly five ideas and says why each one fits"
order: 514
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "8d07c7ac2aac", practice: "3f4d85d4ee03"}
title: Don't know what to give? Ask AI
summary: A birthday coming up and no ideas? Tell AI who the gift is for and how much you can spend, and it suggests a few ideas.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-gift]
uses: [copy-paste, ask-ai]
skills: {ai-gift: Ask AI for gift ideas}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “Suggest 5 gift ideas. For each one, say why it fits.”'
  - Add how old the person is, what they're into and how much you can spend.
  - Not quite right? Say what you don't want and ask for other ideas.
  - Check the prices in the shop; AI can be wrong.
open: https://chatgpt.com
steps:
  - title: 'See it: a gift for a ten-year-old'
    kind: read
    text: We made up this chat; the AI may answer differently. The more you say about the person, the closer the AI gets.
    example:
      app: An example we made up
      turns:
        - me: Suggest 3 gifts for a ten-year-old who loves dinosaurs and drawing. I can spend up to 20.
        - ai: |
            1. **A dinosaur drawing book**: it teaches drawing step by step.
            2. **A dig kit**: you “dig” dinosaur bones out of plaster.
            3. **Felt-tip pens and a big sketchbook**: somewhere to draw the dinosaurs.
  - title: Try it with our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT suggests gifts for the ten-year-old we made up. See what it offers.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: 'Suggest 5 gift ideas. For each one, write one sentence on why it fits. For: a ten-year-old who loves dinosaurs and drawing. I can spend up to 20.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try it with our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT suggests gifts for the ten-year-old we made up. See what it offers.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: 'Suggest 5 gift ideas. For each one, write one sentence on why it fits. For: a ten-year-old who loves dinosaurs and drawing. I can spend up to 20.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of text in the grown text box, which is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask for other ideas
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), write: “Suggest 3 more, but no books.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1: a short request typed in the box, 2: the round button with an arrow.'
    tip: Want a gift you'll make yourself? Say so. None of them right? Say why.
  - title: Ask for other ideas
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), write: “Suggest 3 more, but no books.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1: a short request typed in the box, 2: the round button with an arrow.'
    tip: Want a gift you'll make yourself? Say so. None of them right? Say why.
  - title: Now your own gift
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write the person's age, what they're into and how much you want to spend. No need for their name.
    there: There, paste the request, write about the person under it and press the arrow.
    prompt: 'Suggest 5 gift ideas. For each one, write one sentence on why it fits. Who it''s for and how much I can spend:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. On the right, the box enlarged: grey lines of the request at the top, and below them the text you wrote, ringed.'
    tip: Check prices and products in the shop; AI can be wrong or not know what's on sale now.
  - title: Now your own gift
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write the person's age, what they're into and how much you want to spend. No need for their name.
    there: There, paste the request, write about the person under it and press Enter.
    prompt: 'Suggest 5 gift ideas. For each one, write one sentence on why it fits. Who it''s for and how much I can spend:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the text you wrote, ringed.'
    tip: Check prices and products in the shop; AI can be wrong or not know what's on sale now.
---
Talking to AI for the first time? Start with [Your first question to AI](lesson:05-first-ai-question). Want a card to go with the gift? [Make a picture for a birthday card with AI](lesson:178-ai-card) helps with its picture.
