---
# AI lesson: after a trip or shared shopping – who sends whom how much. AI works it out, the learner checks it with a
#   calculator. Not learner text.
# Why: when several people pay, it's hard to work out who owes whom. AI does it in seconds but can slip, and a
#   calculator catches it. Lesson 159 splits a bill when one person pays.
# Facts (read 2026-12-27):
# - The example: 240 + 120 + 80 + 0 = 440; 440 / 4 = 110. Alex: 240 − 110 = +130; Robin: 120 − 110 = +10;
#   Sam: 80 − 110 = −30; Kim: −110. Three transfers, e.g. Kim to Alex 110, Sam to Alex 20 and to Robin 10
#   (AI may suggest another three, e.g. Kim to Alex 100 and to Robin 10, Sam to Alex 30 – also right).
#   On a calculator: 240 + 120 + 80 = 440, then ÷ 4 = 110 (after "=" the calculator goes on from the result).
# - ChatGPT without an account, the Open button, the there and prompt fields – as in lesson 261.
# - AI makes mistakes: "Sometimes, it might sound confident—even when it's wrong" (OpenAI help 8313428, as in 261).
# - No currency: the steps' text has numbers only (docs/LESSONS.md#country-facts).
# Step 1's answers are made up by us, not by AI; the step says so.
# Pictures: the ChatGPT drawings come from lesson 203 (media/shared/chatgpt/); the calculator from lesson 261
#   (media/shared/materials/calc.svg).
# Facts checked 2026-12-28: ChatGPT without an account, OpenAI's help page "The ChatGPT home page" (article
#   9125172): it works in Europe, but "some users may be asked to log in or sign up before sending a message", so
#   "you usually don't need an account" and the tip "It asks you to sign in?" stay.
# 2026-12-28, a beginner's walk: the calculator step says to open it and its tip says how to find it (in lesson
#   159's words): the learner may not have done that lesson yet.
id: 329-ai-who-owes
status: published
unverified: "nobody has sent this request to ChatGPT: not seen on a real screen which transfers AI suggests"
translatedFrom: {lang: lt, source: "e3d5f5a1dbad", practice: "be6b6db54ad2"}
order: 598
group: ai
reviewed: 2026-12-27
title: Who owes whom? Work it out with AI
summary: Several people paid on a trip? AI works out who should send whom how much. A calculator shows whether it slipped.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-split-costs]
uses: [ask-ai, calculator]
skills: {ai-split-costs: Split shared costs with AI and check the sums}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Below, press **Open chatgpt.com**. Usually you don't need an account.
  - 'Write who paid how much and ask: “Tell me who should send whom how much, so everyone pays the same.”'
  - Check with a calculator how much each person's share is.
  - Send money only after you've checked.
open: https://chatgpt.com
steps:
  - title: Which answer helps more?
    kind: read
    text: 'Four friends went to a lake. Alex paid 240 for the cabin, Robin 120 for food, Sam 80 for fuel, and Kim nothing. Here are two answers we made up.'
    compare:
      - text: 440 in all, 110 each. Kim sends Alex 110, and Sam sends Alex 20 and Robin 10.
        why: It's clear who sends whom how much, and you can check it all in a minute.
        good: true
      - text: Kim owes 110, Sam owes 30.
        why: It doesn't say who gets it – Alex or Robin – or how much each.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is a trip to a lake. ChatGPT works it out in a few seconds.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Help us split our costs equally. Four of us went to a lake. Alex paid 240 for the cabin, Robin 120 for food, Sam 80 for fuel, Kim nothing. Work out each person's share, and tell us who should send whom how much, with as few transfers as possible. Show every step of the sum.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is a trip to a lake. ChatGPT works it out in a few seconds.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: |
      Help us split our costs equally. Four of us went to a lake. Alex paid 240 for the cabin, Robin 120 for food, Sam 80 for fuel, Kim nothing. Work out each person's share, and tell us who should send whom how much, with as few transfers as possible. Show every step of the sum.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Check it with a calculator
    kind: do
    away: true
    onPhone: true
    text: 'Open the calculator. Press 240 + 120 + 80 and the equals key – you get 440, what you spent together. Then press ÷ 4 = (1). It should show 110 (2) – each person''s share. Did AI say the same?'
    image:
      src: media/shared/materials/calc.svg
      alt: 'A phone calculator. At the top, a grey line of the sum typed in. 2 – under it, the answer is ringed. 1 – at the bottom right, the equals key is ringed.'
    tip: 'Can''t find the calculator? On the Home screen, swipe down (iPhone) or up (Android) and type “Calculator”. Check the transfers too: whoever paid more than 110 gets the difference back. Alex gets back 240 − 110 = 130.'
  - title: Now your own costs
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Recall who paid how much: for a trip, a present or a dinner together.
    there: There, paste the request, write who paid how much after it, then press the arrow.
    prompt: 'Help us split our costs equally. Work out each person''s share, and tell us who should send whom how much, with as few transfers as possible. Show every step of the sum. Who paid how much:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: Someone bought something just for themselves? Say so – AI will leave that amount to them alone.
  - title: Now your own costs
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Recall who paid how much: for a trip, a present or a dinner together.
    there: There, paste the request, write who paid how much after it, then press Enter.
    prompt: 'Help us split our costs equally. Work out each person''s share, and tell us who should send whom how much, with as few transfers as possible. Show every step of the sum. Who paid how much:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: Someone bought something just for themselves? Say so – AI will leave that amount to them alone.
---
You can also ask about shared rent, a present or shopping. Names and amounts are enough – AI doesn't need account numbers. AI can slip, so check the numbers with a calculator before you send any money.
