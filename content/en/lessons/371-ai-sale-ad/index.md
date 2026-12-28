---
# Lesson: an ad for something you're selling, with AI's help (AI creates). Not learner text.
# Translated from the Lithuanian lesson. Why: an old bike, a pram or tools sit unused, and writing the ad feels like a
#   chore; from a few facts, AI writes a clear ad. AI tends to dress things up ("excellent condition"), so the lesson
#   teaches crossing out anything untrue. Next door: 162 (selling scam), 280 (a toast with AI, the same pattern), 13
#   (how far to trust AI).
# Facts: AI can make up details (lesson 13), so the request says "add nothing" and the text says to check.
#   Nobody has sent these requests to ChatGPT; the answer may differ from the example in step 1.
# Pictures: ChatGPT drawings shared with other lessons (media/shared/chatgpt/), with lesson 280's alt texts.
# Facts checked 2026-12-28: ChatGPT without an account, see the header of lesson 05 (asked live 2026-12-23, signed out);
#   the first sign under an answer copies it (two sheets), see the header of lesson 07 (read live 2026-12-24).
# 2026-12-28, after walking the lesson in order: step 1 no longer repeats the label of the example; the tip of step 4
#   says how to move the ad to the ad site; the link after the steps has no quotes inside quotes.
id: 371-ai-sale-ad
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen what kind of ad the AI writes"
order: 640
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "ae4818dc5453", practice: "f010c9d8cff3"}
title: Selling something you no longer need? AI can help write the ad
summary: A bike, a pram or tools? Tell AI what it is, what condition it's in and the price. Then check it hasn't made anything up.
minutes: 4
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-sale-ad]
uses: [copy-paste, ask-ai]
skills: {ai-sale-ad: Write an ad for something you're selling with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “Help me write a short ad. Write only what I told you.”'
  - Add what it is, its condition, its faults and the price.
  - Read it and cross out anything untrue. Don't put your home address in the ad.
open: https://chatgpt.com
steps:
  - title: "See it: an ad for a bike"
    kind: read
    text: The AI added “excellent condition” by itself, although the frame has scratches. Cross out words like that.
    example:
      app: An example we made up
      turns:
        - me: "Help me write a short ad. I'm selling a men's bike: 28-inch wheels, 7 gears, ridden for 3 years, a few scratches on the frame. Price: 120."
        - ai: |
            For sale: a men's bike in **excellent condition**. 28-inch wheels, 7 gears, ridden for 3 years. A few scratches on the frame. Price: 120.
  - title: Try it with our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes an ad for the bike we made up. See what comes out.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: "Help me write a short, clear ad for something I'm selling. Write only what I told you; add nothing. The item: a men's bike, 28-inch wheels, 7 gears, ridden for 3 years, a few scratches on the frame. Price: 120."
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
      ChatGPT writes an ad for the bike we made up. See what comes out.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: "Help me write a short, clear ad for something I'm selling. Write only what I told you; add nothing. The item: a men's bike, 28-inch wheels, 7 gears, ridden for 3 years, a few scratches on the frame. Price: 120."
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of text in the grown text box, which is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask for a title
    kind: do
    only: [android, iphone]
    text: |
      The ad needs a short title too. In the box (1), write: “Suggest a short title for the ad.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 – a short request typed in the box, 2 – the round button with an arrow.'
    tip: "Is the ad too long? Write: “Shorten the ad to three sentences.”"
  - title: Ask for a title
    kind: do
    only: [windows, mac, chromebook]
    text: |
      The ad needs a short title too. In the box (1), write: “Suggest a short title for the ad.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 – a short request typed in the box, 2 – the round button with an arrow.'
    tip: "Is the ad too long? Write: “Shorten the ad to three sentences.”"
  - title: Now your own item
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write what it is, its condition, its faults and the price. No address or phone number needed.
    there: There, paste the request, write about the item under it and press the arrow.
    prompt: "Help me write a short, clear ad for something I'm selling. Write only what I told you; add nothing. The item, its condition, its faults and the price:"
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. On the right, the box enlarged: grey lines of the request at the top, and below them the text you wrote, ringed.'
    tip: Under the answer, press the two sheets and paste the ad on the ad site. Read it there and cross out anything the item doesn't have.
  - title: Now your own item
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write what it is, its condition, its faults and the price. No address or phone number needed.
    there: There, paste the request, write about the item under it and press Enter.
    prompt: "Help me write a short, clear ad for something I'm selling. Write only what I told you; add nothing. The item, its condition, its faults and the price:"
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the text you wrote, ringed.'
    tip: Under the answer, press the two sheets and paste the ad on the ad site. Read it there and cross out anything the item doesn't have.
---
Keep only the truth in the ad; the buyer will see the item anyway. A buyer sends a link “to receive your money”? It's a scam, as the lesson [Selling online? A “link to receive your money” is a scam](lesson:162-selling-scam) shows.
