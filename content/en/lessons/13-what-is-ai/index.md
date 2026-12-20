---
# Facts checked 2026-12-14 on the makers' help pages (not learner text):
# - AI "can produce incorrect or misleading outputs", often called a hallucination:
#   https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth
# - On personal plans chats are used to improve the AI by default, and a switch turns that off:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# - "Human reviewers ... review some of the data"; do not enter what a reviewer must not see:
#   https://support.google.com/gemini/answer/13594961
# - Cookie window: chatgpt.com, signed out, EU, phone, read 2026-12-19: "We use cookies", keys
#   **Reject non-essential** / **Accept all**; **Log in** at the top right, no account needed to ask.
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/ and
#   …/ai/), so there is nothing to capture.
# Translating: the four app names in step 1 are examples. Keep the ones people in your country use.
id: 13-what-is-ai
status: published
translatedFrom: {lang: lt, source: "737f5dbebcdc"}
countryChecked: [step 9 tip]
order: 13
group: ai
title: What AI is and how far to trust it
summary: What a chat AI is, what it does well, where it goes wrong and what never to type into it.
minutes: 15
recipe: understand
level: confident
ai-stage: understand
teaches: [ai-limits, ai-private-data]
uses: [ask-ai]
reviewed: 2026-12-14
short:
  - A chat AI is a program that answers in plain words. It is not a person, and it does not know you.
  - 'It is good with words: it explains, writes, translates, shortens a long text and gives ideas.'
  - It can be wrong and still sound sure. Check anything about health, money, law and dates somewhere else.
  - What you type is sent to the company that makes the app, and it is kept there.
  - Never type passwords, card numbers or ID numbers into an AI chat.
explain:
  image: media/shared/explain/well-read-stranger.svg
  alt: A person and a helper at a table. Beside the helper, a pile of books. Of its three lines, two have a green tick, one a red cross. At the next table, someone takes notes.
  lines:
    - AI is a stranger at your table who has read almost everything.
    - 'Good company for words: explaining, writing, translating, ideas.'
    - It never says “I do not know”. Wrong answers sound just as sure.
    - Someone at the next table takes notes. So no passwords or card numbers.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 9 tip: the codes people sign in and confirm payments with (the bank app, the national e-ID)
steps:
  - title: A program you talk to
    kind: read
    text: |
      A chat AI, also called a chatbot, is a program. You write a question in plain words, and it writes an answer.

      ChatGPT, Gemini, Claude and Copilot are apps of this kind. They work in much the same way.

      It writes like a person, but it is not one.
    image:
      src: media/shared/ai/chat-answer.svg
      alt: The question at the top right and, under it, the answer from AI. The answer is circled.
  - title: AI writes the most likely next word
    kind: read
    text: |
      The program has read a huge amount of text and learned which words usually follow each other.

      When you ask, it writes the answer word by word. Each time it picks the most likely word.

      It does not check facts in books. It writes what sounds right. Usually that is true.
    image:
      src: media/shared/ai-basics/next-word.svg
      alt: On the left a pile of sheets with text. On the right an answer being written, with an empty place for the next word. Of three words under it, one is circled.
    explain:
      image: media/shared/explain/by-ear.svg
      alt: A helper plays a guitar and does not look at the music stand behind it. A person listens. Of three notes in the air, two have a green tick and one a red cross.
      lines:
        - AI answers the way a practised musician plays by ear.
        - It has heard so many tunes it knows the likely next note.
        - It does not read the sheet. Mostly, the tune is right.
        - A wrong note is played just as surely as the right ones.
    tip: Many AI apps can also search the internet while they answer. Then they show links, and you can check where the answer comes from.
  - title: What AI is good at
    kind: read
    text: |
      AI is good with words. It can:

      - Explain a letter or a contract in simple words, or make it shorter.
      - Write a message, a letter or a price quote, or make one better.
      - Give ideas for a dinner, a present or a plan.
    image:
      src: media/shared/ai-basics/good-at.svg
      alt: 'Three things with a green tick: a long text made short, a sheet with a pencil, a light bulb.'
    tip: AI also translates a text and explains a difficult word. Did not understand the answer? Ask again. You can ask as many times as you like.
  - title: What AI is bad at
    kind: read
    text: |
      AI is weak where a fact must be exact.

      - Dates, numbers, names, prices, phone numbers. It may invent them.
      - News. What it learned may be months old.
      - Your own situation. It does not know your contract, your health or what is new in your town.
    image:
      src: media/shared/ai-basics/bad-at.svg
      alt: 'Three things with a red cross: a calendar with a question mark, a clock with an arrow that points back, a pin on a map.'
    tip: AI also agrees too quickly. Ask “Am I right?” and it often says yes.
  - title: AI can be wrong and still sound sure
    kind: read
    text: |
      This is the most important thing to know about AI.

      A wrong answer looks exactly like a right one: just as calm and just as clear. AI rarely says “I do not know”.
    image:
      src: media/shared/ai-basics/same-look.svg
      alt: Two answers that look the same, with an equals sign between them. Under one is a green tick, under the other a red cross.
    tip: AI does not lie on purpose. It simply cannot tell that it is wrong.
    warning: An invented law, dose of medicine or phone number looks as real as a true one.
  - title: Check what matters
    kind: read
    text: |
      The more it matters, the more you check.

      Health, money, law, documents, deadlines: ask a person who knows, or read the official website. That can be a doctor, a pharmacist, your bank or the office that sent the letter.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: |
      Everyday things need less checking: a greeting, a shopping list, an idea for the weekend.

      A quick test: ask the same question again in a new chat. You start one from the menu of the app. If the facts differ, at least one answer is wrong. The same answer twice still does not prove it is right.
  - title: Test AI on something you know well
    kind: do
    open: https://chatgpt.com
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**. No account is needed.

      In the field, ask about something you know well. For example: **How do I change a car tire?** Then press the arrow.

      Read the answer slowly. What is right? What is missing? What is wrong?
    image:
      src: media/shared/ai/chat-type.svg
      alt: The AI app with several lines typed in the text field. The whole field is circled.
    tip: |
      The topic can be your work, your town or your hobby, but leave out names and clients' details. The answer shows how far to trust AI on things you do not know.

      You can also open another AI app. The lesson [Your first question to AI](lesson:05-first-ai-question) shows how.
  - title: Where your words go
    kind: read
    text: |
      What you type does not stay on your device. It is sent to the company that makes the app, and it is kept there.

      People at the company may read some chats.

      A good rule: type only what you would show to a stranger.
    image:
      src: media/shared/ai-basics/stored.svg
      alt: A phone with a message. An arrow points to the company's computers, where the same message is kept. An eye looks at it.
    explain:
      diagram: flow
      parts:
        - you
        - {show: mail-open, look: amber}
        - someone
        - archive
      alt: 'From left to right: you, an open yellow letter, a person at the company reading it, and a filing box where it stays.'
      lines:
        - What you type is an open letter, not a sealed one.
        - It travels to the company, and people there can read it.
        - Then it is filed, and it stays in the drawer.
        - So write only what you would let a stranger read.
    tip: Many apps also use your chats to teach their AI. You can switch that off in the settings. The lesson [Which AI to choose](lesson:15-choose-ai) shows how to do it in each app.
  - title: What never to type
    kind: read
    text: |
      Never type into AI:

      - Passwords, PINs and codes from your bank or an app.
      - Your bank card number.
      - Your ID number, or a photo of your ID.

      Asking about a letter? First cover names, addresses and numbers.
    image:
      src: media/shared/ai-basics/never-type.svg
      alt: 'Three things with a red cross: a key with a password, a bank card with its code, an identity document with its number.'
    tip: Most important are the codes from your bank's app or your electronic ID, for signing in and confirming payments. They never belong in a chat with AI.
    warning: Do not type the private details of a client, a neighbour or a relative either.
---
A chat AI answers almost any question in a few seconds. This lesson explains in plain words what it is, when to trust it and when not.

There is one thing to try, in step 7. The rest is for reading.
