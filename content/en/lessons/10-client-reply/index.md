---
id: 10-client-reply
status: published
translatedFrom: {lang: lt, source: c83e2ac3d201}
order: 10
group: work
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
# Pictures of the AI app (steps 2-6) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 1 of a messaging app (public/media/shared/phone/).
# Real screenshots are an option: capture/manual/10-client-reply.md. Translating: write Copy and Paste in bold as your phone shows them.
short:
  - Copy the client's message into AI. Leave out names, phone numbers and addresses.
  - 'Say what you want to answer, in simple words: “Tell him I can come on Thursday, not sooner.”'
  - 'Ask: “Write a polite, short reply.” Too soft? Say “firmer”.'
  - Read it before you send it. It is sent in your name.
explain:
  image: media/shared/explain/interpreter.svg
  alt: Three people in a row. The first speaks in a spiky speech bubble. The helper in the middle passes it on to the third in a smooth bubble with neat lines.
  lines:
    - AI is an interpreter between you and the client.
    - 'You say it workshop-style: Thursday, not sooner, same price.'
    - The interpreter says it politely. What is said is still your call.
    - It may add a word you never said. Read the reply before sending.
steps:
  - title: Copy the client's message
    kind: do
    text: |
      Hold your finger on the client's message until a menu appears. Choose **Copy** or the sign with two small sheets.

      In an email, mark the text with your finger and choose **Copy** in the same way.
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'A messaging app on a phone. A finger is held on the client''s message, and a menu appeared under it. Enlarged on the right: the line with two small sheets, to copy, is circled.'
  - title: Paste it into the AI app
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**, or open another AI app ([how to do that](lesson:05-first-ai-question)).

      Hold your finger in the text field and choose **Paste**.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held in the text field. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
    warning: Before you send, delete names, phone numbers and addresses from the message. AI does not need them to write a reply.
  - title: Say what you want to answer
    kind: do
    text: |
      Under the client's message, write your answer the way you would say it to a colleague. It does not have to sound nice.

      For example: **Tell him I can come on Thursday, not sooner. The price stays the same.**
    image:
      src: media/shared/chatgpt/phone-type.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The text field holds a long text: the client''s message, then your own words. On the right the whole field is enlarged and circled.'
  - title: Ask for a polite reply
    kind: do
    text: |
      Add: **Write a polite, short reply to the client.**

      Press the send key, the arrow next to the text field.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top, with your text in the text field. Enlarged on the right: the round send key with the arrow is circled.'
  - title: Change the tone
    kind: do
    text: |
      The reply is not what you wanted? Say so in one word or one sentence (1):

      **Firmer.**

      **Shorter.**

      **Simpler, the way I talk.**

      AI writes a new reply (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first reply, 1 marks a short request and 2 the new, shorter reply.'
  - title: Read it and send it yourself
    kind: do
    text: |
      The reply is sent in your name. Check the dates, the prices and the promises. AI may have added something you did not say.

      Under the reply, press the copy sign, two small sheets. Paste the text into your message to the client and send it.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the reply, a row of small signs. The first one, two sheets, is circled.'
    tip: The client is very angry? Prepare the reply now, and send it an hour later, after you read it once more.
---
You decide what to answer. AI only helps you say it politely and briefly.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
