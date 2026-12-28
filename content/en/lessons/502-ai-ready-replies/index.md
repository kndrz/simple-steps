---
# Translated from the Lithuanian lesson. AI lesson: AI writes answers to clients' common questions once; the person
#   checks them and keeps them in a note. Not learner text.
# Why: prices, opening hours, how to get there and what to bring are asked every day; typing each answer on a phone is
#   slow, and the answers come out different every time. Ready, checked answers in a note are copied in seconds.
#   Next door: 10 (reply to a client), 246 (an ad for your services), 115 (a note on the phone, the notes app);
#   270 is the model.
# The example is made up: a car repair shop, an oil change, opening hours, booking (no names, addresses or numbers).
id: 502-ai-ready-replies
status: published
translatedFrom: {lang: lt, source: "645f3bacffb9", practice: "5f15c8d4bc78"}
unverified: "nobody has sent this request to ChatGPT: the answers AI writes have not been seen on a real screen"
order: 771
group: work
reviewed: 2026-12-28
title: Clients keep asking the same things? AI writes ready answers
summary: How much is it? When are you open? Do I need to book? The same questions come every day. AI writes the answers once; you check them and keep them in a note.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-ready-replies]
uses: [copy-paste, ask-ai]
skills: {ai-ready-replies: Prepare answers to clients' common questions with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Write short, polite answers to clients'' common questions.” Then add the questions and your short answers.'
  - Check the prices and the hours. Delete anything you don't offer.
  - Save the answers in a note. When a client asks, copy the answer from there.
open: https://chatgpt.com
steps:
  - title: Which answer is worth having?
    kind: read
    text: A client sends a message asking how much an oil change costs. Which answer is worth having ready?
    compare:
      - text: '“An oil change is from 40, with oil and filter. Book by phone or message; we''re open Mon to Fri, 8 am to 5 pm.”'
        why: This works. It has the price and how to book; the client won't need to ask again.
        good: true
      - text: '“It depends.”'
        why: The client has to ask again, or may go somewhere else.
        good: false
      - text: '“Give us a call.”'
        why: Not everyone can call during working hours, and writing the price is quicker.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes answers to our made-up questions.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    prompt: |
      Write short, polite answers to clients' common questions. One or two sentences each; add nothing. Questions and answers: 1. How much is an oil change? From 40, with oil and filter. 2. When are you open? Mon to Fri, 8 am to 5 pm. 3. Do I need to book? Yes, by phone or message.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes answers to our made-up questions.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: |
      Write short, polite answers to clients' common questions. One or two sentences each; add nothing. Questions and answers: 1. How much is an oil change? From 40, with oil and filter. 2. When are you open? Mon to Fri, 8 am to 5 pm. 3. Do I need to book? Yes, by phone or message.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First click **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Check and correct
    kind: do
    only: [android, iphone]
    text: |
      Check the price and the hours: from 40, Mon to Fri, 8 am to 5 pm. Did AI add something you don't offer? Write “Delete anything I didn't write” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Sounds too formal? Write “Simpler, the way I'd talk to a client”.
  - title: Check and correct
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Check the price and the hours: from 40, Mon to Fri, 8 am to 5 pm. Did AI add something you don't offer? Write “Delete anything I didn't write” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Sounds too formal? Write “Simpler, the way I'd talk to a client”.
  - title: Now your own questions
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Note down the 3 to 5 questions you hear most often, with your answers in a few words.
    there: There, paste the request, write your questions and answers under it and press the arrow.
    prompt: 'Write short, polite answers to clients'' common questions. One or two sentences each; add nothing. Questions and answers:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Hold your finger on the answers, copy them and paste them into a new note in your notes app.
  - title: Now your own questions
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Note down the 3 to 5 questions you hear most often, with your answers in a few words.
    there: There, paste the request, write your questions and answers under it and press Enter.
    prompt: 'Write short, polite answers to clients'' common questions. One or two sentences each; add nothing. Questions and answers:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Copy the answers and save them in a document or an email to yourself.
---
To make a note on your phone, see the lesson [“A shopping list on your phone”](lesson:115-shopping-list). When a client asks, open the note, copy the answer and paste it into your message.

A client wrote an angry or unusual message? The lesson [“Reply to a client politely and fast”](lesson:10-client-reply) helps you answer it.
