---
# Facts checked (not learner text):
# - ChatGPT works without an account "in supported countries, including Europe and the UK"; chats are
#   not saved while logged out: https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account
# - Asked live 2026-12-23 on chatgpt.com, signed out, in the source language (lt), on a phone-sized screen (360x640,
#   Chromium set up as a phone, not a real phone): the step 1 question, then "Shorter.", then the step 4
#   example. All three in one chat, no sign-in wall. Step 1 shows the first two answers, translated and
#   shortened: the first went on with a second way (vinegar) and advice; emojis dropped.
# - Read off the same page that day (the lt page): a cookie window first (its keys in English, read
#   2026-12-19: "Reject non-essential" / "Accept all"; the Open key names it); a microphone shows while
#   signed out (step 4 tip; dictation itself not tried); the send key is round, with an arrow; "Log in"
#   at the top right; under the box a line saying ChatGPT can make mistakes.
# - 2026-12-23, rewritten (See, Do, Your own, Test). A do step cannot carry an example (rule kind wants a
#   picture, rule example refuses both), so the "Shorter" turn of step 3 is shown in step 1.
# Every picture is a drawing of ChatGPT in a phone's browser, without its words (public/media/shared/chatgpt/).
# Translating: translate ChatGPT's answers in step 1 as they are, or ask the question once in your
#   language, signed out, and use that answer, shortened.
id: 05-first-ai-question
status: published
translatedFrom: {lang: lt, source: "e1fd4abd386d", practice: "ddef0bff3353"}
order: 5
group: ai
reviewed: 2026-12-23
title: Your first question to AI
summary: Ask ChatGPT your first question in plain words. No account needed.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ask-ai]
uses: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - AI (artificial intelligence) is a program you talk to in plain words.
  - Press **Open chatgpt.com** below. No account is needed.
  - Write your question the way you would ask a person, and press the arrow.
  - Answer too long? Write **Shorter**.
  - AI is sometimes wrong and still sounds sure. Check anything that matters.
open: https://chatgpt.com
explain:
  image: media/shared/explain/ai-helper.svg
  alt: A person asks a question at a counter. A helper in front of full bookshelves hands over three answers. Two have a green tick, one has a red cross.
  lines:
    - AI is like a helper who has read a whole library.
    - You ask in your own words; it answers at once, plainly.
    - It answers from memory. Sometimes it is wrong, but still sounds sure.
    - So check anything that matters somewhere else too.
steps:
  - title: 'See it: a question and an answer'
    kind: read
    text: Ask in plain words, as you would ask a person. Answer too long? Write “Shorter”.
    example:
      app: ChatGPT
      turns:
        - me: How do I remove limescale from a kettle?
        - ai: |
            You can easily remove limescale from a kettle with vinegar or citric acid. Here are two good ways:

            **1. With citric acid**

            - Pour about 0.5–1 l of water into the kettle.
            - Add 1–2 tablespoons of citric acid.
            - Boil the water.
            - Leave it for 15–20 minutes.
            - Pour the water out and rinse the kettle well.
            - Boil clean water once more and pour it out.

            **2. With vinegar** …
        - me: Shorter.
        - ai: |
            Pour 1 litre of water into the kettle and add 1–2 spoons of citric acid.

            1. Boil it.
            2. Leave it for 15–20 min.
            3. Pour it out and rinse.
            4. Boil clean water and pour it out.
  - title: Ask the same thing
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      You can use ChatGPT without an account. The answer comes in a few seconds.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: How do I remove limescale from a kettle?
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again.
  - title: Ask the same thing
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      You can use ChatGPT without an account. The answer comes in a few seconds.
    there: There, click the box. Hold Ctrl (on a Mac, Cmd) and press V, then Enter.
    prompt: How do I remove limescale from a kettle?
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of notes in the grown text field, which is circled. The microphone sign is at its bottom right, next to the round send button.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again, hold Ctrl and press V. On a Mac, press Cmd instead of Ctrl.
  - title: 'Write: Shorter'
    kind: do
    only: [android, iphone]
    text: |
      In the same chat, write **Shorter** (1) and press the arrow (2). A shorter answer appears.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first answer, 1 marks a short request typed in the field, not sent yet, and 2 the round button with the arrow.'
      marked: [Shorter, arrow]
    tip: Too hard to follow? Write “Explain it more simply”. No need to ask again. AI remembers the chat.
  - title: 'Write: Shorter'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the same chat, write “Shorter” and press Enter. A shorter answer appears.
    image:
      src: media/shared/chatgpt/send.svg
      alt: The ChatGPT page with a short request typed in the text field. At the right of the field, the round button with the arrow is circled. You can press it instead of Enter.
    tip: Too hard to follow? Write “Explain it more simply”. No need to ask again. AI remembers the chat.
  - title: Now, your own question
    kind: do
    only: [android, iphone]
    text: |
      Ask about something on your mind today. For example: **What can I make for dinner with potatoes and eggs?**

      In the same chat, write your question and press the arrow.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top, with a question typed in the text field. Enlarged on the right: the round send button with the arrow is circled.'
    tip: Hard to type? Press the microphone in the box and say your question.
  - title: Now, your own question
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Ask about something on your mind today. For example: **What can I make for dinner with potatoes and eggs?**

      In the same chat, write your question and press Enter.
    image:
      src: media/shared/chatgpt/send.svg
      alt: The ChatGPT page with a question typed in the text field. At the right of the field, the round button with the arrow is circled.
    tip: Hard to type? Press the microphone in the box and say your question.
---
AI (artificial intelligence) is a program you talk to in plain words. It answers in a few seconds. There are no special commands.
