---
id: 10-client-reply
status: published
translatedFrom: {lang: lt, source: "68f4dec2fe1e", practice: "4f6fe5120845"}
order: 10
group: work
reviewed: 2026-12-19
title: Reply to a client politely and fast
summary: An angry, vague or very long message from a client. AI drafts the answer, you send it.
minutes: 10
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Chats may be used to improve the model unless the setting is switched off, so personal details stay out:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 2, rule first-visit).
#   On a computer Enter sends at once, Shift and Enter make a new line (step 3, in sight).
# Pictures of the AI app (steps 2-6) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 1 of a messaging app (public/media/shared/phone/).
# Real screenshots are an option: capture/manual/10-client-reply.md. Translating: write Copy and Paste in bold as your phone shows them.
short:
  - Copy the client's message. Press **Open chatgpt.com** below. Cookie window? **Reject non-essential**. Paste the message there.
  - 'Say what you want to answer, in simple words: “Tell the client I can come on Thursday, not sooner.”'
  - 'Ask: “Write a polite, short reply.” Not strict enough? Say “stricter”.'
  - Read it before you send it. It is sent in your name.
open: https://chatgpt.com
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
      Message on another device? Open this lesson there. Hold a finger on a client's message, or any other. In an email, drag the markers over what you need, without names, addresses or account numbers. Then **Copy** or two sheets.

      Computer: select it with the mouse, Ctrl and C (Mac: Cmd and C).
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'A messaging app on a phone. A finger is held on the client''s message, and a menu appeared under it. Enlarged on the right: the line with two small sheets, to copy, is circled.'
      marked: [Copy]
    tip: |
      To select with the mouse, press at the first word, hold the button and move to the last word.

      To find your place on the other device, open this website there the way you opened it here. Press **Lessons**, then open this lesson.
  - title: Paste it into the AI app
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Hold your finger in the field, **Paste**. On a computer: click in the field, Ctrl and V (Mac: Cmd and V). Do not send yet.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held in the text field. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
  - title: Say what you want to answer
    kind: do
    text: |
      In the same field, under the client's message, write your answer the way you would say it to a colleague.

      For example: **Tell the client I can come on Thursday, not sooner. The price stays the same.**

      Do not send it yet. On a computer, Shift and Enter together make a new line.
    image:
      src: media/shared/chatgpt/phone-type.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The text field holds a long text: the client''s message, then your own words. On the right the whole field is enlarged and circled.'
    tip: It does not have to sound nice.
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
      Try another tone, in one word or one sentence (1):

      **Stricter.**

      **Shorter.**

      **Simpler, the way I talk.**

      Press the arrow (2). AI writes a new reply.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first reply, 1 marks a short request typed in the field, not sent yet, and 2 the round button with the arrow.'
  - title: Check it and copy it
    kind: do
    text: |
      The reply goes out in your name. Check the dates, prices and promises. AI may have added what you did not say.

      Under the reply, press the two sheets. The reply is now copied.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the reply, a row of small signs. The first one, two sheets, is circled.'
  - title: Paste it and send it yourself
    kind: do
    away: true
    only: [android, iphone]
    text: |
      In your message to the client, hold a finger in the text box, then **Paste**. Delete AI's lines (“Here is…”) and fill in anything in [square brackets]. Then send it. Not sending it now? Press **I did it, finish**.
    image:
      src: media/shared/phone/paste.svg
      alt: 'A messaging app on a phone. A finger is held in the empty text field at the bottom. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: The client is very angry? Prepare the reply now, and send it an hour later.
  - title: Paste it and send it yourself
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: |
      You copied it with the two sheets (1). In your message to the client, click in the text box (2), then Ctrl and V (Mac: Cmd and V). Delete AI's lines (“Here is…”) and fill in anything in [square brackets]. Then send it. Not sending it now? Press **I did it, finish**.
    image:
      src: media/shared/chatgpt/copy-paste.svg
      alt: Left, chatgpt.com. Under ChatGPT's answer the two sheets are ringed (1). An arrow leads right, to a new email at mail.google.com. Its text box is ringed (2).
    tip: The client is very angry? Prepare the reply now, and send it an hour later.
---
You decide what to answer. AI only helps you say it politely and briefly.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
