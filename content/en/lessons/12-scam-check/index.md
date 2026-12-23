---
id: 12-scam-check
status: published
translatedFrom: {lang: lt, source: "9617ca2ead8b", practice: "1f404e380aa3"}
countryChecked: [short 4, step 7 tip]
order: 12
group: safe
reviewed: 2026-12-20
title: "Is this a scam? Check a message or a call with AI"
summary: A strange text message, email or call. Before you press or pay anything, get a second opinion in a minute.
minutes: 10
recipe: stay-safe
level: confident
ai-stage: check
teaches: [ai-second-opinion]
uses: [copy-paste, ask-ai, spot-scam]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 3, rule first-visit).
# Pictures of the AI app (steps 3-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 2 of a message on a phone (public/media/shared/phone/).
# Real screenshots are an option: capture/manual/12-scam-check.md.
# Translating: the step 7 tip is a country fact (country: below): where to report a scam. Write Copy
# and Paste in bold as your phone shows them.
short:
  - Do not press the link, do not call back and do not hurry. Scammers always rush you.
  - 'Copy the message. Press **Open chatgpt.com** below. Cookie window? **Reject non-essential**. Paste it there, or describe the call, and ask: “Is this a scam? What are the warning signs?”'
  - AI can be wrong. If it is about money, call the bank or the company yourself, on the number from their official website.
  - Never give codes or passwords to anyone. Not to a caller, and not to AI either.
open: https://chatgpt.com
explain:
  image: media/shared/explain/second-opinion.svg
  alt: A stranger in a cap waits outside a door and is seen through its window. Inside, a person with a question shows a note to a helper before opening.
  lines:
    - A money story at the door? First show the note to a neighbour.
    - 'The neighbour knows the signs: hurry, a strange link, a request to pay.'
    - The neighbour cannot see who is really outside, and is sometimes wrong.
    - So when it is about money, you still call the bank yourself.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 7 tip: where to report a fake message or website, and the police
steps:
  - title: First, press nothing
    kind: read
    text: |
      You got a strange message, email or call? Do not press the link, do not answer and do not call back.

      The message stays where it is. Checking takes a minute, and scammers want you to hurry.

      The example in the picture: an unknown sender (1), words that rush you (2) and a link (3).
    image:
      src: media/shared/safety/scam-message.svg
      alt: A message on a phone. The number 1 marks an unknown sender, 2 marks a line with a clock, 3 marks a blue link with a red cross next to it.
  - title: Copy the text of the message
    kind: do
    away: true
    text: |
      A call, or no message? Press **I did it, next**.

      Message on another device? Open this lesson there. Phone: hold your finger on the text, not the link. In an email, drag the markers over the lines you need. Then **Copy**. Computer: select the text with the mouse, Ctrl and C (Mac: Cmd and C).
    image:
      src: media/shared/phone/copy-message-link.svg
      alt: 'A message from an unknown sender, with a blue link. A finger is held on the words, not on the link. Enlarged on the right: in the menu that appeared, the line with two small sheets is circled.'
      marked: [Copy]
    tip: |
      To select with the mouse, press at the first word, hold the button and move to the last word.
  - title: Paste the text into the AI app
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? **Reject non-essential**.

      A call, or no message? Press **I did it, next**.

      Hold a finger in the field, **Paste**. Computer: click it, Ctrl and V (Mac: Cmd and V). Don't send yet.

      Share only the lines you need, without names, addresses or account numbers.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held in the text field. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: |
      You can also open another AI app. You have not used AI yet? Later, read the lesson “Your first question to AI”.
  - title: Ask if it is a scam
    kind: do
    text: |
      A call? Describe it: who called, what they wanted. No message? Write: **I got a text: pay for your parcel today.**

      Under the pasted text or your words, write: **Is this a scam? What are the warning signs? What should I do?**

      On a computer, a new line: Shift and Enter. Then press the arrow.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top, with the pasted text and the question in the text field. Enlarged on the right: the round send button with the arrow is circled.'
  - title: Read the answer
    kind: do
    text: |
      AI will list what is suspicious in the message. For example: pressure to hurry, a strange link, a request to pay or to say a code.

      You did not understand something? Ask more, for example: **Explain it more simply.**
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: ChatGPT on a phone, chatgpt.com at the top. Your question is at the top right and, under it, the answer. On the right the answer is enlarged and circled.
  - title: When it is about money, check for yourself
    kind: read
    text: |
      AI cannot see who really sent the message. It can be wrong: it can say that a real message is a scam, or that a scam is real.

      If it is about money, call the bank or the company yourself. Take the number from your card or from the official website, not from the message.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a bank card with the bank's phone number circled. An arrow points to a phone where this number is dialled.
  - title: If it is a scam
    kind: read
    text: |
      Do not answer the message and do not delete it: the police may need it.

      You already pressed the link, typed your details or paid? Act fast: call your bank (1), report it to the police (2) and change your passwords (3). More in [the lesson about scams](lesson:04-scams/8).
    image:
      src: media/shared/safety/act-fast.svg
      alt: 'Three steps: 1, a call to the bank; 2, a call to the police; 3, an old key is replaced with a new one.'
    tip: Report a fake message or website to your national cyber security centre, if your country has one. Lost money? Call the police or report it on the police website.
---
AI is a second opinion in a minute. The decision is still yours.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
