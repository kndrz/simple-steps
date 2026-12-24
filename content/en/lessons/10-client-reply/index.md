---
id: 10-client-reply
status: published
translatedFrom: {lang: lt, source: "cff8f41642de", practice: "85fc5a001a9f"}
order: 10
group: work
reviewed: 2026-12-24
title: Reply to a client politely and fast
summary: An angry or unclear message from a client? Tell AI in your own words what to answer, and it writes it politely.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked (not learner text):
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Chats may be used to improve the model unless the setting is switched off, so personal details stay out
#   (step 3's line): https://help.openai.com/en/articles/7730893-data-controls-faq
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - Step 2's prompt asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640
#   (Chromium set up as a phone, not a real phone), word for word. Step 1 shows the answer translated, whole.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 8 entries (a Try it on step 1, the last step written per
#   device), now 3 steps for every device: read, do, do. Step 2 is lesson 12's paste Do block; step 3 opens a new
#   chat for the learner's own client. The made-up client and his message are the review's.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
# Translating: the client's name, the job and the amount are made up; use a name common in your language and add your
#   currency. Write Copy and Paste in bold as your phone shows them.
short:
  - Copy the client's message. Press **Open chatgpt.com** below and paste it there.
  - 'Add in your own words what to answer, and ask: “Write a polite, short reply.”'
  - Too soft? Write **Firmer**.
  - Check dates and promises before you send it. The reply goes out in your name.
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
  - title: 'See it: an angry client, a calm reply'
    kind: read
    text: You say what to answer. AI writes it politely.
    example:
      app: ChatGPT
      got:
        from: Marius
        text: The heating is broken again! I paid 200, and for what? Be here tomorrow!
      turns:
        - me: Tell him I can come on Thursday at 10, and there is nothing to pay for the check. Write a polite, short reply.
        - ai: I am sorry for the trouble. I can come on Thursday at 10:00 and check the heating system again. There is nothing to pay for the second check. Thank you for your patience!
  - title: Try the same
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes a calm reply to the client.
    prompt: |
      A client wrote: “The heating is broken again! I paid 200, and for what? Be here tomorrow!”
      Tell him I can come on Thursday at 10, and there is nothing to pay for the check. Write a polite, short reply.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then Ctrl and V (on a Mac, Cmd and V).'
  - title: Now, a client of yours
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Copy the client's message. AI needs no surname or address. Check dates and promises before you send.
    there: There, hold your finger on the box, press **Paste**, add in your own words what to answer, then the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: Too soft? Write **Firmer**. To copy a message, hold your finger on it and press **Copy**.
---
You decide what to answer. AI helps you say it politely and briefly.

The reply goes out in your name, so read it before you send it.
