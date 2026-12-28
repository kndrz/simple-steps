---
id: 10-client-reply
status: published
translatedFrom: {lang: lt, source: "426ce0fde558", practice: "7d5e2fdf95a1"}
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
# - 2026-12-24, after the pre-merge walk: step 3 says where the client's message comes from, to delete the surname
#   and address after pasting, and how the reply goes back to the client ("Firmer" stays first in the tip, to keep
#   the Do block high); steps 2 and 3 draw pasting on a phone and on a computer side by side (paste-devices.svg).
# - 2026-12-26, 320 px check: steps 2 and 3 are split by device. Phones get phone-paste.svg (the paste menu enlarged), computers
#   paste-computer.svg (the computer half of paste-devices.svg, Ctrl and V ringed).
# - 2026-12-28, after a walk as a newcomer: the short version asks for "Write a polite, short reply." and step 3 did
#   not, so its tip now has the sentence for the case AI answers something else.
# Pictures: drawings of ChatGPT in a phone's browser beside a computer's (public/media/shared/chatgpt/), shared by
#   every language.
# Translating: the client's name, the job and the amount are made up; use a name common in your language and add your
#   currency. Write Copy and Paste in bold as your phone shows them.
short:
  - Copy the client's message. Press **Open chatgpt.com** below and paste it there.
  - 'Add in your own words what to answer, and ask: “Write a polite, short reply.”'
  - Too soft? Write **Firmer**.
  - Check dates and promises before you send it. The reply goes out in your name.
  - Looks right? Under the answer, press the two sheets and paste it into your chat with the client.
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
        from: Sam
        text: The heating is broken again! I paid 200, and for what? Be here tomorrow!
      turns:
        - me: Tell him I can come on Thursday at 10, and there is nothing to pay for the check. Write a polite, short reply.
        - ai: I am sorry for the trouble. I can come on Thursday at 10:00 and check the heating system again. There is nothing to pay for the second check. Thank you for your patience!
  - title: Try the same
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes a calm reply to the client.
    prompt: |
      A client wrote: “The heating is broken again! I paid 200, and for what? Be here tomorrow!”
      Tell him I can come on Thursday at 10, and there is nothing to pay for the check. Write a polite, short reply.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'No menu? Press the box once, then hold your finger on it again.'
  - title: Try the same
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes a calm reply to the client.
    prompt: |
      A client wrote: “The heating is broken again! I paid 200, and for what? Be here tomorrow!”
      Tell him I can come on Thursday at 10, and there is nothing to pay for the check. Write a polite, short reply.
    there: There, click the box, hold down Ctrl (on a Mac, ⌘ Cmd) and press V, then press the arrow.
    image:
      src: media/shared/chatgpt/paste-computer.svg
      alt: 'ChatGPT on a computer, chatgpt.com in the address bar. The pointer in the text box; on the keyboard below, the keys Ctrl and V ringed.'
      marked: [Ctrl, V]
    tip: 'Nothing appeared? First press **1. Copy**, then click the box again, hold down Ctrl (on a Mac, ⌘ Cmd) and press V.'
  - title: Now, a client of yours
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Open the client's message or email and copy it. After pasting, delete the surname and address.

      Promises right? Under the answer, press the two sheets and paste it into your chat with the client.
    there: There, hold your finger on the box, press **Paste**, add what to answer, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'Too soft? Write **Firmer**. Not the reply you asked for? Add: “Write a polite, short reply to the client.” Wrong promises? Tell ChatGPT what to fix. Copy a message: hold your finger on it and press **Copy**. No such message right now? Make one up.'
  - title: Now, a client of yours
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Open the client's message or email and copy it. After pasting, delete the surname and address.

      Promises right? Under the answer, press the two sheets and paste it into your chat with the client.
    there: There, click the box, hold down Ctrl (on a Mac, ⌘ Cmd) and press V, add what to answer, then press the arrow.
    image:
      src: media/shared/chatgpt/paste-computer.svg
      alt: 'ChatGPT on a computer, chatgpt.com in the address bar. The pointer in the text box; on the keyboard below, the keys Ctrl and V ringed.'
      marked: [Ctrl, V]
    tip: 'Too soft? Write **Firmer**. Not the reply you asked for? Add: “Write a polite, short reply to the client.” Wrong promises? Tell ChatGPT what to fix. Copy a message: select it, then hold down Ctrl (on a Mac, ⌘ Cmd) and press C. No such message right now? Make one up.'
---
You decide what to answer. AI helps you say it politely and briefly.

The reply goes out in your name, so read it before you send it.
