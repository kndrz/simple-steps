---
# Lesson: asking AI to put a few questions to you before it answers (AI asks). Not learner text.
# Why: when AI doesn't know what you need the advice for, it guesses and answers in general terms. Let it ask first and
#   the advice fits you. Next door: lessons 05 (first question), 289 (say what kind of answer you want).
# Facts: this is a way of asking, not an app feature; the lesson teaches no button names. Nobody has sent these requests
#   to ChatGPT - the answer may differ.
# Pictures: ChatGPT drawings shared with other lessons (media/shared/chatgpt/); for the check, the AI's questions and
#   your answers (media/shared/aiasks/).
# Facts checked 2026-12-28: ChatGPT without an account, OpenAI's help page "The ChatGPT home page" (article
#   9125172): it works in Europe, but "some users may be asked to log in or sign up before sending a message", so
#   "you usually don't need an account" and the tip "Asked to sign in?" stay.
id: 299-ai-asks-first
status: published
unverified: "nobody sent these requests to ChatGPT: not seen on a real screen how AI asks"
translatedFrom: {lang: lt, source: "b2dd00e18e0b", practice: "f881c8cbdea5"}
order: 568
group: ai
reviewed: 2026-12-27
title: Let AI ask you first
summary: Advice too general? Ask AI to put a few questions to you before it answers. Then it can advise you, not just anyone.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-asks-first]
uses: [copy-paste, ask-ai]
skills: {ai-asks-first: Let AI ask you first}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Below, press **Open chatgpt.com**. You usually don't need an account.
  - Write what you want and add, “Before you advise me, ask me 3 questions, one at a time.”
  - Answer each question briefly.
  - You get advice that fits you, not just anyone.
open: https://chatgpt.com
steps:
  - title: Why let AI ask first
    kind: read
    text: AI doesn't know what you need it for or how much you can spend. If you don't say, it guesses.
    compare:
      - text: “Which laptop should I buy?”
        why: AI doesn't know what you need. The advice will be general.
        good: false
      - text: “I want to buy a laptop. Before you advise me, ask me 3 questions, one at a time.”
        why: Useful. AI first finds out what you need, and only then advises.
        good: true
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT about a laptop and let it ask you first.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: 'I want to buy a laptop. Before you advise me, ask me 3 questions, one at a time, and wait for my answers.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held on the text box. Enlarged on the right: in a small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT about a laptop and let it ask you first.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: 'I want to buy a laptop. Before you advise me, ask me 3 questions, one at a time, and wait for my answers.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown, with a few lines of text in it, and is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Answer the questions
    kind: do
    only: [android, iphone]
    text: |
      AI asks its first question. In the box (1), answer briefly, for example “For email and photos”. Press the arrow (2). Answer all three like this.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 – a short answer typed in the box, 2 – the round button with an arrow.'
    tip: Not sure what to answer? Write, “I don't know – suggest what usually works.” AI asks everything at once? Write, “Ask me one at a time.”
  - title: Answer the questions
    kind: do
    only: [windows, mac, chromebook]
    text: |
      AI asks its first question. In the box (1), answer briefly, for example “For email and photos”. Press the arrow (2). Answer all three like this.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 – a short answer typed in the box, 2 – the round button with an arrow.'
    tip: Not sure what to answer? Write, “I don't know – suggest what usually works.” AI asks everything at once? Write, “Ask me one at a time.”
  - title: Now your own question
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask about something where the advice depends on you: a purchase, a trip or a gift.
    there: There, paste the request, write what you want under it and press the arrow.
    prompt: 'Before you advise me, ask me 3 questions, one at a time, and wait for my answers. My question:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: AI sometimes gets things wrong, even when it sounds sure. Check anything important, especially about health and money.
  - title: Now your own question
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask about something where the advice depends on you: a purchase, a trip or a gift.
    there: There, paste the request, write what you want under it and press Enter.
    prompt: 'Before you advise me, ask me 3 questions, one at a time, and wait for my answers. My question:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: AI sometimes gets things wrong, even when it sounds sure. Check anything important, especially about health and money.
---
Change the number of questions as you like: “ask me 5 questions” or “keep asking until you understand”. The lesson [“Tell AI what kind of answer you want”](lesson:289-ai-answer-form) shows how to say it up front. First time talking to AI? Start with the lesson [“Your first question to AI”](lesson:05-first-ai-question).
