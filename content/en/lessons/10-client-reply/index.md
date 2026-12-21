---
id: 10-client-reply
status: published
translatedFrom: {lang: lt, source: "bd713d5f3093"}
order: 10
group: work
reviewed: 2026-12-19
title: Reply to a client politely and fast
summary: An angry, vague or very long message from a client. AI drafts the answer, you send it.
minutes: 10
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft, copy-paste]
uses: [ask-ai]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Chats may be used to improve the model unless the setting is switched off, so personal details stay out:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 2, rule first-visit).
#   On a computer Enter sends at once, Shift and Enter make a new line (step 4, in sight).
# Pictures of the AI app (steps 3-7) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 1 of a messaging app, step 2 of a notes app (public/media/shared/phone/).
# The client's message of step 1 is made up (a name, a street and a number to take out in step 2).
# Real screenshots are an option: capture/manual/10-client-reply.md. Translating: write Copy and Paste in bold as your phone shows them.
short:
  - Copy the client's message into a note first. Delete names, phone numbers, addresses and order numbers there. Then paste it into AI.
  - 'Say what you want to answer, in simple words: “Tell the client I can come on Thursday, not sooner.”'
  - 'Ask: “Write a polite, short reply.” Not strict enough? Say “stricter”.'
  - Read it before you send it. It is sent in your name.
explain:
  image: media/shared/explain/interpreter.svg
  alt: Three people in a row. The first speaks in a spiky speech bubble. The helper in the middle passes it on to the third in a smooth bubble with even lines.
  lines:
    - AI is an interpreter between you and the client.
    - 'You say it workshop-style: Thursday, not sooner, same price.'
    - The interpreter says it politely. What is said is still your call.
    - It may add a word you never said. Read the reply before sending.
steps:
  - title: Copy the client's message
    kind: do
    away: true
    text: |
      Hold your finger on the message until a menu appears. Choose **Copy** or the two small sheets.

      On a computer: select it with the mouse, Ctrl and C (Mac: Cmd and C).

      None at hand? Copy this made-up one: “Hello, the tap you fixed on Monday drips again. Can you come today? Rita Jones, 12 Oak Street, 000 000 000”
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'A messaging app on a phone. A finger is held on the client''s message, and a menu appeared under it. Enlarged on the right: the line with two small sheets, to copy, is circled.'
      marked: [Copy]
    tip: |
      In an email or the made-up message, hold a finger on the text. Drag the markers over all of it and choose **Copy**.

      To select with the mouse, press at the first word, hold the button and move to the last word.
  - title: Take out names and numbers first
    kind: do
    covers: true
    away: true
    text: |
      Clean a copy before AI sees it. Open your notes app, hold your finger in a new note and choose **Paste** (1).

      Delete names, phone numbers, addresses and order numbers. Then drag the markers over all of the text and choose **Copy** (2).

      On a computer, do the same in Notepad (Mac: Notes).
    image:
      src: media/shared/phone/note-delete-names.svg
      alt: 'Two phones with a notes app. 1: in a new note, Paste is circled in the menu above the finger. 2: the client''s message, a name and a number struck out and circled, all selected, Copy circled.'
      marked: [Paste, Copy]
    tip: |
      Instead of a name, you can write “the client”. To delete, press just after a name, then the keyboard's delete key, the arrow with a cross.

      On a computer, paste it into Notepad (on a Mac, Notes) with Ctrl and V and delete with Backspace. Then press Ctrl and A, and Ctrl and C. On a Mac, press Cmd instead of Ctrl.
  - title: Paste it into the AI app
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Hold your finger in the text field and choose **Paste**: the copy without names. On a computer, press Ctrl and V together (Mac: Cmd and V). Do not send it yet.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held in the text field. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: You can also use another AI app ([how to open it](lesson:05-first-ai-question)).
  - title: Say what you want to answer
    kind: do
    text: |
      In the same field, under the client's message, write your answer the way you would say it to a colleague.

      For example: **Tell the client I can come on Thursday, not sooner. The price stays the same.**

      Do not send it yet. On a computer, Shift and Enter together make a new line.
    image:
      src: media/shared/chatgpt/phone-type.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The text field holds a long text: the client''s message, then your own words. On the right the whole field is enlarged and circled.'
    tip: It does not have to sound nice. On a computer, Enter alone sends at once, so press Shift and Enter together for a new line.
  - title: Ask for a polite reply
    kind: do
    text: |
      Under your words, add: **Write a polite, short reply to the client.**

      Press the send button, the arrow next to the text field.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top, with your text in the text field. Enlarged on the right: the round send button with the arrow is circled.'
  - title: Change the tone
    kind: do
    text: |
      The reply is not what you wanted? Say so in one word or one sentence (1):

      **Stricter.**

      **Shorter.**

      **Simpler, the way I talk.**

      AI writes a new reply (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first reply, 1 marks a short request and 2 the new, shorter reply.'
  - title: Read it and send it yourself
    kind: do
    away: true
    text: |
      The reply is sent in your name. Check the dates, prices and promises. AI may have added what you did not say.

      Under the reply, press the two sheets. Paste it in your message to the client and delete AI's lines around it. Fill in the name and anything in [square brackets]. Then send it.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the reply, a row of small signs. The first one, two sheets, is circled.'
    tip: The client is very angry? Prepare the reply now, and send it an hour later, after you read it once more.
---
You decide what to answer. AI only helps you say it politely and briefly.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
