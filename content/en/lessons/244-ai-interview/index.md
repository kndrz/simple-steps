---
# Lesson: the AI plays the employer, asks one question at a time and gives a short tip after each answer. Not learner
#   text.
# Why this lesson: many people are nervous before a job interview and have nobody to rehearse with. Next door: 213 (a
#   conversation with AI in a foreign language; its steps are the model), 145 (a CV with AI).
# Sources (opened and read 2026-12-27):
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; some
#   may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - AI makes mistakes: "it can produce incorrect or misleading outputs"
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth). Hence question 3: advice from the AI to
#   say something untrue doesn't count.
# - What you write to the AI is kept by the company (lesson 13), so no name, ID number or phone, as in lesson 145.
# The chat in step 1 is ours, not an AI answer; the step says so. We asked ChatGPT nothing.
# The examples come from the audience in AGENTS.md: a mechanic (the example) and a sales assistant at a hardware shop
#   (the try-out).
# Pictures: from lessons 213 and 239 (media/shared/chatgpt/): phone-paste.svg, type.svg, lang-reply-*.svg,
#   lang-own-*.svg.
id: 244-ai-interview
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen whether the AI asks one question at a time and gives a tip after each answer"
order: 513
group: work
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "0d8f377448f4", practice: "a14495807008"}
title: Rehearse a job interview with AI
summary: A job interview coming up? AI plays the employer, asks the usual questions and tells you how to answer better.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-interview]
uses: [copy-paste, ask-ai]
skills: {ai-interview: Rehearse a job interview with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “You''re the employer, I''m the candidate. Ask one question at a time and give me a short tip after each answer.” Add what the job is.'
  - Answer as you would in a real interview. Don't know what to say? Ask for an example.
  - Don't give the AI your name, ID number or phone number.
open: https://chatgpt.com
steps:
  - title: 'See it: a job interview'
    kind: read
    text: We made up this chat; the AI may answer differently. The AI asks like an employer and, after each answer, says what to add.
    example:
      app: An example we made up
      turns:
        - me: Be the employer. I want to work as a mechanic at a garage. Ask one question at a time.
        - ai: Why do you want to work for us?
        - me: I can fix cars.
        - ai: |
            Good, but add an example: “For ten years I've looked after all the family's cars.”

            Next question: what would you do if a customer were unhappy?
  - title: Try it with our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will be the employer at a hardware shop, and you the candidate for a sales assistant's job.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: Help me prepare for a job interview. You're the employer at a hardware shop, and I'm a candidate for a sales assistant's job. Ask one question at a time and wait for my answer. After each answer, say briefly what was good and what to improve. Start.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try it with our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will be the employer at a hardware shop, and you the candidate for a sales assistant's job.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: Help me prepare for a job interview. You're the employer at a hardware shop, and I'm a candidate for a sales assistant's job. Ask one question at a time and wait for my answer. After each answer, say briefly what was good and what to improve. Start.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of text in the grown text box, which is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Answer the question
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), write your answer the way you'd say it in a real interview. Press the arrow (2). The AI says what to improve and asks the next question.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1: a short answer typed in the box, 2: the round button with an arrow.'
    tip: Don't know what to answer? Write “Show me an example of a good answer”. Questions too hard? Write “Easier”.
  - title: Answer the question
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), write your answer the way you'd say it in a real interview. Press the arrow (2). The AI says what to improve and asks the next question.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1: a short answer typed in the box, 2: the round button with an arrow.'
    tip: Don't know what to answer? Write “Show me an example of a good answer”. Questions too hard? Write “Easier”.
  - title: Now your own job
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write the job title and what the work involves. Don't write your name, ID number or phone number.
    there: There, paste the request, write your job under it and press the arrow.
    prompt: 'Help me prepare for a job interview. You''re the employer, and I''m the candidate. Ask one question at a time and wait for my answer. After each answer, say briefly what was good and what to improve. The job I''m applying for:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. On the right, the box enlarged: grey lines of the request at the top, and below them the line you wrote, ringed.'
    tip: 'For example: “Warehouse work, receiving goods, in shifts.” Have the job advert? Paste its text, but without names and phone numbers.'
  - title: Now your own job
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write the job title and what the work involves. Don't write your name, ID number or phone number.
    there: There, paste the request, write your job under it and press Enter.
    prompt: 'Help me prepare for a job interview. You''re the employer, and I''m the candidate. Ask one question at a time and wait for my answer. After each answer, say briefly what was good and what to improve. The job I''m applying for:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the line you wrote, ringed.'
    tip: 'For example: “Warehouse work, receiving goods, in shifts.” Have the job advert? Paste its text, but without names and phone numbers.'
---
In the real interview the questions will be different, but after a rehearsal you'll speak more confidently. Say your answers out loud too; it makes the words easier to find.

The AI's tips aren't rules, and the AI can be wrong too. Say only what's true. [Your CV, with AI's help](lesson:145-cv-with-ai) helps you write a CV.
