---
# AI lesson: AI turns the facts of a used-car ad into questions for the seller and a list of things to check. Not
# learner text. Translated from the Lithuanian lesson. Why: buying a used car, many people don't know what to ask or
# what to look at; AI suggests questions in a minute, and a mechanic still checks the car. Built like lessons 304 and
# 255, with the same ChatGPT drawings (media/shared/chatgpt/).
# Privacy: only the car's facts, not the seller's name or phone number (a tip and a question). AI can't see the car,
# so the text after the steps sends the learner to a garage and to lesson 04 (scams: don't send money in advance).
# The example is made up: 2014, 210,000 km, diesel, 4,500. Next door: 225 (compare offers with AI).
# Facts checked 2026-12-28: the lesson names no register, tax or car-history site, so there was none to check.
#   ChatGPT without an account, see the header of lesson 05 (asked live 2026-12-23, signed out).
# 2026-12-28, after walking the lesson in order: the request also asks for the make (without it the questions stay
#   general); step 4 says in sight that no names or numbers are needed; the summary no longer says to paste the
#   whole ad (it holds the seller's phone number).
id: 313-ai-used-car
status: published
unverified: "nobody has sent this request to ChatGPT: what questions the AI suggests hasn't been seen on a real screen"
order: 582
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "c6be4e04d8b8", practice: "fc0b37c6d353"}
title: Buying a used car? AI lists the questions to ask the seller
summary: Don't know what to ask the seller or what to look at when you see the car? Write the car's facts from the ad, and AI suggests what to ask and what to check.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-used-car]
uses: [copy-paste, ask-ai]
skills: {ai-used-car: Get ready to buy a used car with AI's help}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write the make, year, mileage, fuel and price from the ad. Ask: “What should I ask the seller and check when I see the car?”'
  - AI can't see the car. Before you buy, take it to a garage to be checked.
open: https://chatgpt.com
steps:
  - title: 'Look: questions for the seller'
    kind: read
    text: The AI suggests what to ask on the phone, before you go to see the car.
    example:
      app: Our made-up example
      turns:
        - me: I'm buying a used car from an ad; 2014, 210,000 km, diesel, 4,500. What should I ask the seller on the phone?
        - ai: |
            - Is there a service book or repair receipts?
            - When were the timing belt and the oil last changed?
            - Has the car been in an accident?
            - Can I take it to a garage to be checked?
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will suggest questions for the example ad.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: "I'm buying a used car from an ad: 2014, 210,000 km, diesel, price 4,500. What questions should I ask the seller on the phone before I go to see it? And what should I check when I see it? Keep it short, as two lists."
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held on the text box. Zoomed in on the right: in a small dark menu above the finger, the first choice, paste, is outlined.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will suggest questions for the example ad.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: "I'm buying a used car from an ad: 2014, 210,000 km, diesel, price 4,500. What questions should I ask the seller on the phone before I go to see it? And what should I check when I see it? Keep it short, as two lists."
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown to hold a few lines of text and is outlined.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask what you don't know
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), ask, for example, how to tell if the mileage has been turned back. Press the arrow (2), and the AI will explain.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Zoomed in on the right: 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Don't understand a word? Write, for example, “Explain simply what a timing belt is.”
  - title: Ask what you don't know
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), ask, for example, how to tell if the mileage has been turned back. Press the arrow (2), and the AI will explain.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Don't understand a word? Write, for example, “Explain simply what a timing belt is.”
  - title: Now, your car
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write the make, year, mileage, fuel and price. No names or numbers needed.
    there: There, paste the request, write the facts under it and press the arrow.
    prompt: "I'm buying a used car. What questions should I ask the seller on the phone, and what should I check when I see the car? Keep it short, as two lists, with no introduction. The facts from the ad:"
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is zoomed in on the right: grey lines of the request at the top, and below them the line you typed, outlined.'
    tip: The AI doesn't need the seller's name, phone number or the car's plate number. The facts from the ad are enough.
  - title: Now, your car
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write the make, year, mileage, fuel and price. No names or numbers needed.
    there: There, paste the request, write the facts under it and press Enter.
    prompt: "I'm buying a used car. What questions should I ask the seller on the phone, and what should I check when I see the car? Keep it short, as two lists, with no introduction. The facts from the ad:"
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the line you typed, outlined.'
    tip: The AI doesn't need the seller's name, phone number or the car's plate number. The facts from the ad are enough.
---
AI can't see the car and doesn't know if the seller tells the truth. Before you buy, take the car to a garage; a mechanic will notice what you won't.

Don't send money before you've seen the car. [“Scams: how to spot them”](lesson:04-scams) shows how to spot scammers. Choosing between several cars? [“Compare two offers with AI”](lesson:225-compare-offers-ai) helps.
