---
# Facts checked 2026-12-14 on the makers' help pages (not learner text):
# - AI "can produce incorrect or misleading outputs", often called a hallucination:
#   https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth
# - On personal plans chats are used to improve the AI by default, and a switch turns that off:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# - "Human reviewers ... review some of the data"; do not enter what a reviewer must not see:
#   https://support.google.com/gemini/answer/13594961
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/ and
#   …/ai/), so there is nothing to capture.
# Translating: the four app names in step 1 are examples. Keep the ones people in your country use.
id: 13-what-is-ai
status: published
translatedFrom: {lang: lt, source: 7d05a735af79}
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
  - Never type passwords, card numbers or ID numbers into it.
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

      It writes like a person, but it is not one. The reply comes from the program, not from a human.
    image:
      src: media/shared/ai/chat-answer.svg
      alt: The question at the top right and, under it, the answer from AI. The answer is circled.
  - title: It writes the most likely next word
    kind: read
    text: |
      The program has read a huge amount of text: books, websites, conversations. From this it learned which words usually come after other words.

      When you ask, it builds the answer word by word. Each time it takes a word that fits well.

      It does not open a book and look the fact up. It writes what sounds right. Most of the time that is also true.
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
  - title: What it is good at
    kind: read
    text: |
      AI is good with words. It can:

      - Explain a letter, a contract or a difficult word in simple language.
      - Write a message, a letter or a price quote, or make one better.
      - Translate a text.
      - Shorten a long text to its main points.
      - Give ideas for a dinner, a present or a plan.

      Did not understand the answer? Ask again. You can ask as many times as you like.
    image:
      src: media/shared/ai-basics/good-at.svg
      alt: 'Three things with a green tick: a long text made short, a sheet with a pencil, a light bulb.'
  - title: What it is bad at
    kind: read
    text: |
      AI is weak where a fact must be exact.

      - Dates, numbers, names, prices, phone numbers. It may invent them.
      - News. What it learned may be months old.
      - Your own situation. It does not know your contract, your health or what is new in your town.

      It also agrees too quickly. Ask “Am I right?” and it often says yes.
    image:
      src: media/shared/ai-basics/bad-at.svg
      alt: 'Three things with a red cross: a calendar with a question mark, a clock with an arrow that points back, a pin on a map.'
  - title: It can be wrong and still sound sure
    kind: read
    text: |
      This is the most important thing to know about AI.

      A wrong answer looks exactly like a right one. The tone is just as calm, and the sentences are just as neat. AI rarely says “I do not know”.

      It does not lie on purpose. It cannot tell that it is wrong.
    image:
      src: media/shared/ai-basics/same-look.svg
      alt: Two answers that look the same, with an equals sign between them. Under one is a green tick, under the other a red cross.
    warning: An invented law, dose of medicine or phone number looks as real as a true one.
  - title: Check what matters
    kind: read
    text: |
      The more it matters, the more you check.

      Health, money, law, documents, deadlines: ask a person who knows, or read the official website. That can be a doctor, a pharmacist, your bank or the office that sent the letter.

      Everyday things need less checking: a greeting, a shopping list, an idea for the weekend.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: 'A quick test: ask the same question again in a new chat. You start one from the menu of the app. If the facts differ, at least one answer is wrong. The same answer twice still does not prove it is right.'
  - title: Test it on something you know well
    kind: do
    open: https://chatgpt.com
    text: |
      Press **Open chatgpt.com**, or open another AI app. Ask about something you know well: your work, your town or your hobby. For example: **How do I change a car tire the right way?**

      Read the answer slowly. What is right? What is missing? What is wrong?

      Now you have seen how far to trust it on things you do not know.
    image:
      src: media/shared/ai/chat-type.svg
      alt: The AI app with several lines typed in the text field. The whole field is circled.
    tip: No AI app yet? The lesson [Your first question to AI](lesson:05-first-ai-question) shows how to open one.
  - title: Where your words go
    kind: read
    text: |
      What you type does not stay on your device. It is sent to the company that makes the app, and it is kept there.

      Many apps also use your chats to teach their AI, unless you switch that off. People at the company may read some chats.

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
    tip: You can switch off the learning from your chats in the settings of each app. The lesson [Which AI to choose](lesson:15-choose-ai) leads to the steps for each app.
  - title: What never to type
    kind: read
    text: |
      Never type into AI:

      - Passwords and PIN codes.
      - Codes that your bank or an app sends you.
      - Your bank card number.
      - Your ID number, or a photo of your identity document.

      Asking about a letter or a contract? First cover the name, the address and the numbers, or leave them out.
    image:
      src: media/shared/ai-basics/never-type.svg
      alt: 'Three things with a red cross: a key with a password, a bank card with its code, an identity document with its number.'
    tip: Most important are the codes from your bank's app or your electronic ID, for signing in and confirming payments. They never belong in a chat with AI.
    warning: Other people's secrets count too. Do not type the private details of a client, a neighbour or a relative.
---
A chat AI answers almost any question in a few seconds. This lesson explains in plain words what it is, when to trust it and when not.

There is one thing to try, in step 7. The rest is for reading.
