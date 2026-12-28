---
# Translated from the Lithuanian lesson. AI lesson: after a job, AI turns a tradesperson's notes into a short report for
#   the client. Not learner text.
# Why: tradespeople finish a job and tell the client everything in a hurry at the door, and half of it is forgotten. A
#   short written report (what was done, which parts were replaced, what to watch, when to call) looks professional and
#   saves calls. Next door: 09 (a price quote from notes) and 270 (a payment reminder); 270 is the model.
# The example is made up: a circuit breaker in the fuse box and two kitchen sockets replaced (no names, addresses or
#   prices).
id: 501-ai-job-report
status: published
translatedFrom: {lang: lt, source: "4a3676bbfc75", practice: "e17a40795e44"}
unverified: "nobody has sent this request to ChatGPT: the report AI writes has not been seen on a real screen"
order: 770
group: work
reviewed: 2026-12-28
title: Job done? AI writes a short report for the client
summary: Finished a job and told the client everything in a hurry? Jot down a few words, and AI turns them into a clear report of what was done and what to watch.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-job-report]
uses: [copy-paste, ask-ai]
skills: {ai-job-report: Write a report for a client with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Turn my notes into a short report for the client.” Then add what you did and what to watch.'
  - Compare it with your notes. Delete anything you didn't do.
  - Add the client's name and address yourself; AI doesn't need them.
open: https://chatgpt.com
steps:
  - title: Which report helps the client?
    kind: read
    text: You've replaced a circuit breaker in the fuse box and two kitchen sockets. Which message tells the client what was done and what to watch?
    compare:
      - text: '“Circuit breaker in the fuse box and two kitchen sockets replaced. If the breaker trips again, call me.”'
        why: This works. It's clear what was done, what to watch and when to call.
        good: true
      - text: '“All fixed.”'
        why: The client won't know what was done or what to watch.
        good: false
      - text: '“C16 breaker replaced, two new earthed sockets fitted, insulation resistance measured.”'
        why: Too much trade talk, and nothing on what to watch.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes a report from our made-up notes.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    prompt: |
      Turn my notes into a short report for the client: what was done, what to watch and when to call me. Plain words, up to 6 sentences, add nothing. Notes: circuit breaker in the fuse box replaced; two kitchen sockets replaced; the wire in the hallway is old, worth replacing within a year; if the breaker trips again, call me.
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
      ChatGPT writes a report from our made-up notes.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: |
      Turn my notes into a short report for the client: what was done, what to watch and when to call me. Plain words, up to 6 sentences, add nothing. Notes: circuit breaker in the fuse box replaced; two kitchen sockets replaced; the wire in the hallway is old, worth replacing within a year; if the breaker trips again, call me.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First click **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Check and correct
    kind: do
    only: [android, iphone]
    text: |
      Compare it with the notes: breaker, two sockets, old wire. Did AI add something you didn't do? Write “Delete anything that isn't in my notes” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Too long? Write “Shorter, up to 4 sentences”.
  - title: Check and correct
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Compare it with the notes: breaker, two sockets, old wire. Did AI add something you didn't do? Write “Delete anything that isn't in my notes” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Too long? Write “Shorter, up to 4 sentences”.
  - title: Now your own job
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI the client's name or address; you'll add them yourself.
    there: There, paste the request, write your notes under it and press the arrow.
    prompt: 'Turn my notes into a short report for the client: what was done, what to watch and when to call me. Plain words, up to 6 sentences, add nothing. Notes:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Hold your finger on the report, copy it and paste it into a message or an email to the client.
  - title: Now your own job
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI the client's name or address; you'll add them yourself.
    there: There, paste the request, write your notes under it and press Enter.
    prompt: 'Turn my notes into a short report for the client: what was done, what to watch and when to call me. Plain words, up to 6 sentences, add nothing. Notes:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Copy the report and paste it into an email to the client.
---
For a price quote before the job, see the lesson [“A price quote from your notes”](lesson:09-quote-invoice).

The client still hasn't paid? AI writes the reminder too; see the lesson [“A client hasn't paid? AI writes a polite reminder”](lesson:270-payment-reminder).
