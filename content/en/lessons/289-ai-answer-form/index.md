---
# Lesson: when asking AI, say straight away what kind of answer you need (AI stage: ask). Not learner text.
# Why: without instructions AI often answers at length and in hard words. Say the form (how many steps, what words, a
#   list or a table) and you get an answer that is easy to follow. Lesson 05 teaches "Shorter" after the answer; here
#   the form is given up front and changed later. Next door: 05 (first question), 13 (how far to trust AI), 255 (summary).
# Facts: the steps for bleeding a radiator are the usual ones (switch off the heating, let it cool, put a bowl and a
#   cloth underneath, open the valve with the key until water comes out, close it). Nobody sent these prompts to
#   ChatGPT - the answer may differ.
# Pictures: ChatGPT drawings shared with other lessons (media/shared/chatgpt/); for the check, a long and a short
#   answer (media/shared/aianswer/).
# Facts checked 2026-12-28: ChatGPT without an account, OpenAI's help page "The ChatGPT home page" (article
#   9125172): it works in Europe, but "some users may be asked to log in or sign up before sending a message", so
#   "you usually don't need an account" and the tip "Asked to sign in?" stay.
# 2026-12-28, a beginner's walk: step 3 says the words go into the same chat (it has no Open key).
id: 289-ai-answer-form
status: published
unverified: "nobody sent these prompts to ChatGPT: how the AI answers has not been seen on a real screen"
translatedFrom: {lang: lt, source: "da7c7b805eab", practice: "ac01831b001b"}
order: 558
group: ai
reviewed: 2026-12-27
title: Tell AI what kind of answer you want
summary: Answer too long or too complicated? When you ask, say straight away how to answer – how many steps and in what words.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-answer-form]
uses: [copy-paste, ask-ai]
skills: {ai-answer-form: Tell AI what kind of answer you want}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - Write your question and say straight away what kind of answer you want.
  - 'For example: “Answer in 5 short numbered steps, in plain words.”'
  - 'Not quite right? Say what to change: “No jargon”, “As a list”, “In one sentence”.'
open: https://chatgpt.com
steps:
  - title: Same question, different answer
    kind: read
    text: If you don't say what kind of answer you need, AI decides for itself. Often you get a long text full of hard words.
    compare:
      - text: “How do I bleed a radiator?”
        why: AI decides how much to write and how. You may get a long text.
        good: false
      - text: “How do I bleed a radiator? Answer in 5 short numbered steps, in plain words.”
        why: That works. You get short steps that are easy to follow as you go.
        good: true
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT about the radiator and say what kind of answer you want.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: 'How do I bleed a radiator? Answer in 5 short numbered steps, in plain words, without jargon.'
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
      Ask ChatGPT about the radiator and say what kind of answer you want.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: 'How do I bleed a radiator? Answer in 5 short numbered steps, in plain words, without jargon.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown, with a few lines of text in it, and is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Ask for a different answer
    kind: do
    only: [android, iphone]
    text: |
      In the same chat, in the box (1), write: “What tools will I need? Give me a short list.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 – a short request typed in the box, 2 – the round button with an arrow.'
    tip: 'More phrases: “In one sentence”, “As a table”, “With an example”, “Explain it for a beginner”.'
  - title: Ask for a different answer
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the same chat, in the box (1), write: “What tools will I need? Give me a short list.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 – a short request typed in the box, 2 – the round button with an arrow.'
    tip: 'More phrases: “In one sentence”, “As a table”, “With an example”, “Explain it for a beginner”.'
  - title: Now your own question
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask about something you want to do or understand. Change the request's words as you like.
    there: There, paste the request, write your question under it and press the arrow.
    prompt: 'Answer briefly, in numbered steps, in plain words, without jargon. My question:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: AI sometimes gets things wrong, even when it sounds sure. Check anything important, especially about health and money.
  - title: Now your own question
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask about something you want to do or understand. Change the request's words as you like.
    there: There, paste the request, write your question under it and press Enter.
    prompt: 'Answer briefly, in numbered steps, in plain words, without jargon. My question:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: AI sometimes gets things wrong, even when it sounds sure. Check anything important, especially about health and money.
---
You can say what kind of answer you want at any point. AI remembers what you talked about in the same chat. Talking to AI for the first time? Start with the lesson [“Your first question to AI”](lesson:05-first-ai-question).
