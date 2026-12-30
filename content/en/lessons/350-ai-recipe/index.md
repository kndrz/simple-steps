---
# AI lesson: recalculate a recipe for another number of people with AI's help, and check one amount on the
# calculator. Not learner text.
# Translated from the Lithuanian lesson. Why: a recipe for four and ten guests, or amounts in cups; AI recalculates at
# once but can be wrong, so the request asks it to show the multiplier, and one amount is checked by hand.
# Built like lesson 261 (tiles): two made-up answers, our example, a check on the calculator, your own case. The
# pictures are that lesson's and the ChatGPT drawings (media/shared/chatgpt/, media/shared/materials/calc.svg).
# Example: pancakes for four (250 g flour, 2 eggs, 0.5 l milk, 1 tablespoon sugar, a pinch of salt) for ten; the
# multiplier is 2.5: 625 g, 5 eggs, 1.25 l, 2.5 tablespoons. Worked out by hand.
# Nobody has sent the request to ChatGPT: see unverified.
# Next door: 239 (the fridge), 261 (tiles, then check), 274 (a week's meals), 159 (calculator).
# Facts checked 2026-12-28: ChatGPT without an account, OpenAI's help page "The ChatGPT home page" (article
#   9125172): it works in Europe, but "some users may be asked to log in or sign up before sending a message", so
#   "you usually don't need an account" and the tip "It asks you to sign in?" stay.
# 2026-12-28, a beginner's walk: the calculator step says to open it and its tip says how to find it (in lesson
#   159's words): the learner may not have done that lesson yet.
#   The step with the learner's own recipe: a short recipe is easiest to type; who copies it from a website pastes
#   the request first (or the Copy key would replace the copied recipe).
id: 350-ai-recipe
status: published
unverified: "Nobody has sent this request to ChatGPT: it hasn't been seen on a real screen whether AI shows the multiplier and the amounts in grams"
order: 619
group: ai
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "53d706749752", practice: "afc77ea1e6c8"}
title: Cooking for more people? AI recalculates the recipe, and you check it
summary: A recipe for four, and ten guests are coming? AI recalculates every amount in seconds. You check one amount on the calculator.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-recipe]
uses: [ask-ai, calculator]
skills: {ai-recipe: "Recalculate a recipe with AI's help, then check it"}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Type or paste the recipe and ask: “Recalculate this recipe for 10 people. Show what you multiplied by.”'
  - Check one amount on the calculator.
open: https://chatgpt.com
steps:
  - title: Which answer is more useful?
    kind: read
    text: Ask AI to show what it multiplied by, and you'll spot a mistake yourself. Here are two answers we made up about the same pancakes.
    compare:
      - text: The multiplier is 10 ÷ 4 = 2.5. Flour 250 g × 2.5 = 625 g, eggs 2 × 2.5 = 5, milk 0.5 l × 2.5 = 1.25 l.
        why: You can see what was multiplied by; you'll check it on the calculator in a minute.
        good: true
      - text: You'll need 600 g of flour, 4 eggs and 1 l of milk.
        why: It's not clear how it was worked out. Besides, everything is too little.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is pancakes for four people. ChatGPT recalculates it in a few seconds.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Recalculate this recipe for 10 people. Right now it's for 4 people. Show what you multiplied by, and write the amounts in grams, litres and pieces. The recipe: 250 g flour, 2 eggs, 0.5 l milk, 1 tablespoon sugar, a pinch of salt.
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
      Our example is pancakes for four people. ChatGPT recalculates it in a few seconds.
    there: There, click the box. Hold down Ctrl (on a Mac, Cmd) and press V, then Enter.
    prompt: |
      Recalculate this recipe for 10 people. Right now it's for 4 people. Show what you multiplied by, and write the amounts in grams, litres and pieces. The recipe: 250 g flour, 2 eggs, 0.5 l milk, 1 tablespoon sugar, a pinch of salt.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Check it on the calculator
    kind: do
    away: true
    onPhone: true
    text: Open the calculator and press 250 × 2.5 = (1). It should be 625 (2); that's how many grams of flour ten people need. Did AI write the same?
    image:
      src: media/shared/materials/calc.svg
      alt: 'A phone calculator. At the top, a grey line of the sum typed in. 2 – under it, the answer is ringed. 1 – at the bottom right, the equals key is ringed.'
    tip: 'Can''t find the calculator? On the Home screen, swipe down (iPhone) or up (Android) and type “Calculator”. AI gave a different number? In the same chat, write: “Check again; my calculator shows 625.” Trust the calculator.'
  - title: Now your own recipe
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find your own recipe. A short recipe is easiest to type.
    there: There, paste the request, then the recipe and how many people under it; press the arrow.
    prompt: 'Recalculate this recipe for a different number of people. Show what you multiplied by, and write the amounts in grams, litres and pieces. The recipe and the number of people:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: 'The recipe is on a website? Paste the request first. Then copy the recipe on the website and paste it under the request. The lesson [“Copy and paste”](lesson:25-copy-paste) shows how. The recipe uses cups? Ask: “Turn the cups into grams.”'
  - title: Now your own recipe
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find your own recipe. A short recipe is easiest to type.
    there: There, paste the request, then the recipe and how many people under it; press Enter.
    prompt: 'Recalculate this recipe for a different number of people. Show what you multiplied by, and write the amounts in grams, litres and pieces. The recipe and the number of people:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: 'The recipe is on a website? Paste the request first. Then copy the recipe on the website and paste it under the request. The lesson [“Copy and paste”](lesson:25-copy-paste) shows how. The recipe uses cups? Ask: “Turn the cups into grams.”'
---
When you cook a bigger amount, baking or boiling may take longer; check whether it's done. Add spices a little at a time and taste.

AI can be wrong, so check at least one amount on the calculator. To use it, see [“The phone’s calculator, a percentage and a split bill”](lesson:159-calculator).
