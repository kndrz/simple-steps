---
# AI lesson: AI makes a monthly budget from rough income and costs. Not learner text.
# Translated from the Lithuanian lesson; built like lesson 255, with the same ChatGPT drawings.
# Privacy: round sums only, no bank statements, account or card numbers (the short version, a tip and a
# question say so). AI can get sums wrong, so the text after the steps points to lesson 159 (calculator).
# The example is made up: 1,200 income; 450 + 350 + 40 + 120 = 960, so 240 is left (100 put aside, 140 for the rest).
# Step 2's request adds 100 of small things: 960 + 100 = 1,060, so 140 is left; the learner checks that number.
# No currency and no country in the sums: a fork sets sums that fit its wages.
# Facts checked 2026-12-28: ChatGPT without an account, see the header of lesson 05 (asked live 2026-12-23, signed out).
# 2026-12-28, after walking the lesson in order: step 2 says how much should be left (the learner sees at once
#   whether the AI added up right); step 4 says in sight that no bank statement is needed.
id: 304-ai-budget
status: published
unverified: "Nobody has sent ChatGPT this request: the budget it makes hasn't been seen on a real screen"
order: 573
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "399a4f1c1796", practice: "f30818b16c1d"}
title: Where does the money go? AI helps you plan the month
summary: Pay runs out before the month does? Write rough sums, and AI sorts your costs, shows what's left and suggests how much to put aside.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-budget]
uses: [copy-paste, ask-ai]
skills: {ai-budget: Plan the month's spending with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write in round numbers what you earn and what you spend, and ask: “Make my monthly budget.”'
  - Don't paste bank statements or account numbers; rough sums are enough.
  - The AI will suggest where to save, and you decide what to change.
open: https://chatgpt.com
steps:
  - title: 'See it: one month''s plan'
    kind: read
    text: The AI adds up the costs, shows what's left and suggests how much to put aside.
    example:
      app: Our made-up example
      turns:
        - me: I earn 1,200. Rent and bills 450, food 350, phone and internet 40, fuel 120. Make a monthly budget.
        - ai: |
            - Costs: rent 450, food 350, phone and internet 40, fuel 120. In total, 960.
            - 240 is left.
            - Put 100 aside every month for surprises, and keep 140 for gifts and free time.
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will make a budget from the example sums. Check it: 140 should be left.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: 'My income is 1,200 a month. Costs: rent and bills 450, food 350, phone and internet 40, fuel 120, small things about 100. Make my monthly budget: group the costs, show what is left and suggest how much to put aside. Keep it short, as a list.'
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
      ChatGPT will make a budget from the example sums. Check it: 140 should be left.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: 'My income is 1,200 a month. Costs: rent and bills 450, food 350, phone and internet 40, fuel 120, small things about 100. Make my monthly budget: group the costs, show what is left and suggest how much to put aside. Keep it short, as a list.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown to hold a few lines of text and is outlined.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask what you don't know
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), ask, for example, how to save 1,000 in a year. Press the arrow (2), and the AI will change the plan.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Zoomed in on the right: 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Spending too much on something? Write, for example, “I spend too much on food; how can I save?”
  - title: Ask what you don't know
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), ask, for example, how to save 1,000 in a year. Press the arrow (2), and the AI will change the plan.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Spending too much on something? Write, for example, “I spend too much on food; how can I save?”
  - title: Now, your month
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write round sums: what you earn and what you spend. No bank statement needed.
    there: There, paste the request, write your sums under it and press the arrow.
    prompt: 'Make my monthly budget: group the costs, show what is left and suggest how much to put aside. Keep it short, as a list, with no introduction. My monthly income and costs:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is zoomed in on the right: grey lines of the request at the top, and below them the line you typed, outlined.'
    tip: Don't paste a bank statement; it holds your account number and everything you bought. Rough sums are enough.
  - title: Now, your month
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, write round sums: what you earn and what you spend. No bank statement needed.
    there: There, paste the request, write your sums under it and press Enter.
    prompt: 'Make my monthly budget: group the costs, show what is left and suggest how much to put aside. Keep it short, as a list, with no introduction. My monthly income and costs:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the line you typed, outlined.'
    tip: Don't paste a bank statement; it holds your account number and everything you bought. Rough sums are enough.
---
AI counts fast, but it sometimes gets sums wrong. Check them with the phone's calculator, as [“The phone's calculator, a percentage and a split bill”](lesson:159-calculator) shows.

AI doesn't know what matters to you, so its ideas are only a start. You decide what to change. Save the plan, and at the end of the month compare it with what you really spent.
