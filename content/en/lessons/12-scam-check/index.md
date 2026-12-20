---
id: 12-scam-check
status: published
translatedFrom: {lang: lt, source: "4988f4398fac"}
countryChecked: [short 4, step 8 tip]
order: 12
group: safe
title: "Is this a scam? Check a message or a call with AI"
summary: A strange text message, email or call. Before you press or pay anything, get a second opinion in a minute.
minutes: 10
recipe: stay-safe
level: confident
ai-stage: check
teaches: [ai-second-opinion, copy-paste]
uses: [ask-ai, spot-scam]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 4, rule first-visit).
# Pictures of the AI app (steps 4-6) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 2 of a message on a phone, step 3 of a notes app (public/media/shared/phone/).
# The message of step 2 is made up, like lesson 4's parcel message, with a name to take out in step 3.
# Real screenshots are an option: capture/manual/12-scam-check.md.
# Translating: the step 8 tip is a country fact (country: below): where to report a scam. Write Copy
# and Paste in bold as your phone shows them.
short:
  - Do not press the link, do not call back and do not hurry. Scammers always rush you.
  - 'Copy the message into a note and delete your name and numbers there. Then paste it into AI, or describe the call, and ask: “Is this a scam? What are the warning signs?”'
  - 'AI can be wrong: it may say that a real message is a scam, or that a scam is real. If it is about money, call the bank or the company yourself, on the number from their official website.'
  - Never give codes or passwords to anyone. Not to a caller, and not to AI either.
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
  step 8 tip: where to report a fake message or website, and the police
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
      Hold your finger on the text, not the link, until a menu appears. Choose **Copy** or the two small sheets.

      No such message at hand? Copy this made-up one: “Dear Rita Jones, your parcel has been stopped. Pay 1.99 within 24 hours.”

      It was a call? You describe it in step 5.
    image:
      src: media/shared/phone/copy-message-link.svg
      alt: 'A message from an unknown sender, with a blue link. A finger is held on the words, not on the link. Enlarged on the right: in the menu that appeared, the line with two small sheets is circled.'
      marked: [Copy]
    tip: |
      In an email or the made-up message, a finger selects only one word. Drag the markers over all of the text.

      On a computer, select the text with the mouse. Press at the first word, hold the button and move to the last word. Then press Ctrl and C together. On a Mac, press Cmd instead of Ctrl.
  - title: Take out your own details first
    kind: do
    covers: true
    away: true
    text: |
      Clean a copy before AI sees it. In your notes app, start a new note, hold your finger in it and choose **Paste** (1).

      Delete your name, address and any ID, card or account number. Then drag the markers over all of the text and choose **Copy** (2).

      A call? Go on to step 5.
    image:
      src: media/shared/phone/note-delete-names.svg
      alt: 'Two phones with a notes app. 1: in a new note, Paste is circled in the menu above the finger. 2: the message, a name and a number struck out and circled, all selected, Copy circled.'
    tip: |
      Nothing like that in it? Copy it as it is. To delete, press just after the word, then the keyboard's delete key, the arrow with a cross.

      On a computer, paste it into Notepad (on a Mac, Notes) with Ctrl and V and delete with Backspace. Then press Ctrl and A, and Ctrl and C. On a Mac, press Cmd instead of Ctrl.
  - title: Paste the text into the AI app
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Hold your finger in the text field and choose **Paste**: the copy without your details. Do not send it yet.

      It was a call? There is nothing to paste: go on to step 5.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held in the text field. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: |
      You can also open another AI app. You have not used AI yet? First read [the lesson about your first question](lesson:05-first-ai-question). On a computer, press the text field, then Ctrl and V together. On a Mac, press Cmd instead of Ctrl.
    warning: Never write PINs or passwords.
  - title: Ask if it is a scam
    kind: do
    text: |
      Under the pasted text, write: **Is this a scam? What are the warning signs? What should I do?**

      On a computer, a new line: Shift and Enter.

      A call? Describe it in your own words: who called, what they wanted, how they scared you.

      Then press the send button, the arrow next to the text field.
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
    kind: do
    away: none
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
