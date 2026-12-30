---
# AI lesson: AI writes a polite but clear reminder to a client about an unpaid invoice. Not learner text.
# Why this lesson: tradespeople and small firms wait for money and don't know how to ask without upsetting the client;
# a good reminder has the invoice number, the amount and the due date, and no threats. Lessons 10 (a reply to a client)
# and 246 (an ad) are close; 255 (a summary) is the model. The example is made up: invoice no. 15 for a bathroom
# renovation (no names, addresses or bank account numbers).
id: 270-payment-reminder
status: published
unverified: "nobody has sent this request to ChatGPT yet: not seen on a real screen what reminder AI writes"
order: 539
group: work
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "efc7c2705608", practice: "a8f037cb2df5"}
title: A client hasn't paid? AI writes a polite reminder
summary: Waiting to be paid for a job? AI writes a reminder that's clear but doesn't upset the client.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-payment-reminder]
uses: [copy-paste, ask-ai]
skills: {ai-payment-reminder: Write a payment reminder with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Ask: “Write a polite, clear reminder about an unpaid invoice, with no threats.” Add its number, amount and due date.'
  - Add the client's name and your bank account number yourself; AI doesn't need them.
  - Read the reminder, and only then send it.
open: https://chatgpt.com
steps:
  - title: Which reminder works?
    kind: read
    text: A client hasn't paid for a job for two weeks. Which reminder will they understand and pay?
    compare:
      - text: '“Invoice no. 15, for 450, was due on 10 March. Could you pay it this week?”'
        why: It's clear what for, how much and by when, and the tone is polite.
        good: true
      - text: '“When are you finally going to pay?!”'
        why: An angry tone pushes the client away and won't make them pay sooner.
        good: false
      - text: '“This is a reminder about the invoice.”'
        why: The client may not know which invoice it is or how much to pay.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will write a reminder for our made-up invoice.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: Write a polite but clear reminder to a client about an unpaid invoice. Invoice no. 15 for a bathroom renovation, 450, was due on 10 March. No threats, up to 5 sentences.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will write a reminder for our made-up invoice.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: Write a polite but clear reminder to a client about an unpaid invoice. Invoice no. 15 for a bathroom renovation, 450, was due on 10 March. No threats, up to 5 sentences.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Check it and adjust it
    kind: do
    only: [android, iphone]
    text: |
      Check the number, amount and date: no. 15, 450, 10 March. Want it gentler or shorter? Write that in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Too gentle? Write “A little firmer, but polite”.
  - title: Check it and adjust it
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Check the number, amount and date: no. 15, 450, 10 March. Want it gentler or shorter? Write that in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Too gentle? Write “A little firmer, but polite”.
  - title: Now your own client
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI the client's name or your bank account number; you'll add them yourself.
    there: There, paste the request, write the invoice number, amount and due date, press the arrow.
    prompt: 'Write a polite but clear reminder to a client about an unpaid invoice. No threats, up to 5 sentences. Invoice number, job, amount and due date:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Under the answer, press the two sheets and paste the reminder into a message or email to the client. Add the client's name there.
  - title: Now your own client
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI the client's name or your bank account number; you'll add them yourself.
    there: There, paste the request, write the invoice number, amount and due date, press Enter.
    prompt: 'Write a polite but clear reminder to a client about an unpaid invoice. No threats, up to 5 sentences. Invoice number, job, amount and due date:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Under the answer, press the two sheets and paste the reminder into an email to the client. Add the client's name there.
---
Still not paid? Call them; a conversation sometimes works faster than emails. To answer an angry or unclear client, see [the lesson on replying to clients](lesson:10-client-reply).
