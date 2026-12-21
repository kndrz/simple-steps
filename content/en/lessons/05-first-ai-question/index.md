---
# Facts checked 2026-12-14 (not learner text):
# - ChatGPT works without an account "in supported countries, including Europe and the UK"; chats are
#   not saved while logged out: https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account
# - chatgpt.com answers a script with a check for robots (HTTP 403), so every picture is a drawing of
#   ChatGPT's own layout without its words (public/media/shared/chatgpt/): the address, the name, the real
#   places of the buttons. Real screenshots are an option: capture/manual/05-first-ai-question.md.
# - ChatGPT's buttons are described by place and shape, not by name, so the text holds in every language.
#   Named in the tip of step 1, as chatgpt.com shows them logged out (read off the page 2026-12-16, en
#   and lt): "Log in" and "Sign up for free" at the top, the question field in the middle. On a phone
#   only "Log in" shows, at the top right (review round clear-r2, 2026-12-19).
# - Cookie window: chatgpt.com, signed out, EU, phone, read 2026-12-19: "We use cookies", keys
#   **Reject non-essential** / **Accept all** (short version, step 1; rule first-visit).
# Translators: if another AI app is the usual one in your country, name it in step 1 with its address,
# say whether it needs an account, and keep the five steps.
id: 05-first-ai-question
status: published
translatedFrom: {lang: lt, source: "589f4a95d0bc", practice: "309929c8eb05"}
order: 5
group: ai
reviewed: 2026-12-19
title: Your first question to AI
summary: What AI is and how to ask it something in plain words. No special commands, no right or wrong way.
minutes: 15
recipe: how-to
practiceFirst: true
level: confident
ai-stage: ask
teaches: [ask-ai]
uses: [type-text]
short:
  - AI (artificial intelligence) is a program you talk to in plain words, typed or spoken.
  - Press **Open chatgpt.com** below (no account needed). A window about cookies opens first? Press **Reject non-essential**.
  - Write your question the way you would ask a person. Answer too long or too complicated? Write “shorter” or “explain it simply”.
  - AI is sometimes wrong and still sounds sure. Check anything that matters.
  - Never type passwords, card numbers or ID numbers into it.
open: https://chatgpt.com
explain:
  image: media/shared/explain/ai-helper.svg
  alt: A person asks a question at a counter. A helper in front of full bookshelves hands over three answers. Two have a green tick, one has a red cross.
  lines:
    - AI is like a helper who has read a whole library.
    - You ask in your own words; it answers at once, plainly.
    - It answers from memory. Sometimes it is wrong, but still sounds sure.
    - So check anything that matters in a second place.
steps:
  - title: Open ChatGPT
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      First finish the practice on this screen. Then press **Open chatgpt.com**: the real ChatGPT opens in a new tab.

      A window about cookies? Press **Reject non-essential**. No account is needed.
    image:
      src: media/shared/chatgpt/cookies.svg
      alt: 'A computer browser and a phone, both at chatgpt.com. At the bottom, a window about cookies with two keys: the light one, Reject non-essential, is circled; the dark one is Accept all.'
      marked: [Reject non-essential]
    tip: 'ChatGPT is one of the AI apps. **Log in** at the top of the page (on a computer, also **Sign up for free**) is for an account. You do not need one: write your question in the field in the middle.'
  - title: Write a question
    kind: do
    text: |
      Press the text field in the middle or at the bottom of the screen. Write your question the way you would ask a person. For example:

      **How do I remove limescale from a kettle?**

      Press the round button with an arrow.
    image:
      src: media/shared/chatgpt/send.svg
      alt: The ChatGPT page with a question typed in the text field. At the right end of the field, the round button with an arrow is circled.
    warning: Never type passwords, your bank card number or your ID number.
  - title: Read the answer
    kind: do
    text: |
      The answer appears after a few seconds, word by word. Wait until the text stops.

      Scroll a long answer with your finger or with the mouse wheel.
    image:
      src: media/shared/chatgpt/answer.svg
      alt: The ChatGPT page. The question is at the top right and, under it, the answer. The answer is circled.
    warning: AI is sometimes wrong and still writes as if it were sure. When it matters (health, money, documents), check somewhere else.
  - title: Ask for a shorter or simpler answer
    kind: do
    text: |
      AI remembers what you are talking about. You do not need to repeat the question.

      In the same field, write a short request, such as **Shorter** or **Explain it in simple words** (1). Press the button with the arrow again. A new, shorter answer appears under your request (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: The ChatGPT page with a long answer. Under it the number 1 marks a short request, and the number 2 marks the new, shorter answer.
      marked: [Shorter]
    tip: Spelling mistakes do not matter. AI still understands.
  - title: Ask your own question
    kind: do
    text: |
      Now ask about something that matters to you. A few examples:

      - What can I cook for dinner with potatoes and eggs?
      - How do I politely say no to an invitation?
      - Explain what interest on a loan is.
    image:
      src: media/shared/chatgpt/ask-more.svg
      alt: 'The ChatGPT page: the question, the answer and, at the bottom, the empty text field for a new question. The field is circled.'
    tip: Without logging in, your chats are not saved. Next time you simply start again.
---
AI (artificial intelligence) is a program you talk to in plain words. It answers within a few seconds. There are no special commands.

The pictures are drawings of ChatGPT's screen without its words. The marked spot is where you press.

It is easiest to read this lesson on one device and write the question on another. Only have one? That works too: each step says how to go between this lesson and ChatGPT.
