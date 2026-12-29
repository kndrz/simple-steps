---
# AI lesson: AI quizzes you from your own text while you study for an exam. Not learner text.
# Translated from the Lithuanian lesson; built like lesson 255, with the same ChatGPT drawings.
# Asking for "only from this text" and the sentence from the text helps AI not make rules up, and teaches
# checking its answer. Lessons 213 and 244 are role plays; this one is a quiz from your own text.
# The example text is how to use a fire extinguisher: a general rule, not one country's.
# Facts checked 2026-12-28: ChatGPT without an account, see the header of lesson 05 (asked live 2026-12-23, signed out).
# 2026-12-28, after walking the lesson in order: the tip of step 4 gives the order (paste the request first, then copy
#   your own text; otherwise the text replaces the request on the clipboard); the text after the steps says what to do
#   with a text on paper.
id: 295-ai-quiz
status: published
unverified: "Nobody has sent ChatGPT this request: the questions it asks haven't been seen on a real screen"
order: 564
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "d3cc54a5e421", practice: "3dfc81bca963"}
title: Studying for an exam? AI quizzes you from your notes
summary: A driving theory test or a work exam coming up? AI asks questions only from your own text and, when you get one wrong, shows what it says.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-quiz]
uses: [copy-paste, ask-ai]
skills: {ai-quiz: Study with AI from your own text}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - Write “Quiz me one question at a time, only from this text”, then paste your text under it.
  - Answer each question. The AI says whether you're right and shows the sentence from the text.
  - At the end, ask it to repeat the questions you got wrong.
open: https://chatgpt.com
steps:
  - title: 'See it: questions from your text'
    kind: read
    text: The AI asks only from your text, and when you get one wrong, it shows what the text says.
    example:
      app: Our made-up example
      turns:
        - me: 'Quiz me one question at a time from this text. Text: pull out the extinguisher''s pin, aim at the base of the fire, squeeze the handle, sweep side to side.'
        - ai: Where do you aim the extinguisher?
        - me: At the top of the flames.
        - ai: 'That''s not right. The text says: “aim at the base of the fire”. Next question: what do you do first?'
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will ask you a question from the example text and wait for your answer.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: 'Quiz me one question at a time, only from this text. Wait for my answer, then tell me if I''m right and show me the sentence from the text. Text: How to use a fire extinguisher. Pull out the safety pin. Aim the hose at the base of the fire. Squeeze the handle. Sweep the hose from side to side until the fire is out.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held on the text box. Zoomed in on the right: in a small dark menu above the finger, the first choice, paste, is outlined.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will ask you a question from the example text and wait for your answer.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: 'Quiz me one question at a time, only from this text. Wait for my answer, then tell me if I''m right and show me the sentence from the text. Text: How to use a fire extinguisher. Pull out the safety pin. Aim the hose at the base of the fire. Squeeze the handle. Sweep the hose from side to side until the fire is out.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown to hold a few lines of text and is outlined.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Answer
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), type a short answer to the AI's question. Press the arrow (2), and the AI will say whether you're right and ask the next question.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Zoomed in on the right: 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Don't know the answer? Type “I don't know”, and the AI will show you where the answer is in the text.
  - title: Answer
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), type a short answer to the AI's question. Press the arrow (2), and the AI will say whether you're right and ask the next question.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1, a short answer typed in the box; 2, a round button with an arrow.'
    tip: Don't know the answer? Type “I don't know”, and the AI will show you where the answer is in the text.
  - title: Now, your text
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, paste or type the text you're studying.
    there: There, paste the request, then your text under it, and press the arrow.
    prompt: 'Quiz me one question at a time, only from this text. Wait for my answer, then tell me if I''m right and show me the sentence from the text. Keep going until I write “Enough”. Text:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is zoomed in on the right: grey lines of the request at the top, and below them the line you typed, outlined.'
    tip: Is the text in another app? Paste the request first, but don't send it yet. Then copy the text there, come back to ChatGPT and paste it under the request.
  - title: Now, your text
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Under the request, paste or type the text you're studying.
    there: There, paste the request, then your text under it, and press Enter.
    prompt: 'Quiz me one question at a time, only from this text. Wait for my answer, then tell me if I''m right and show me the sentence from the text. Keep going until I write “Enough”. Text:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the line you typed, outlined.'
    tip: Is the text in an email or another window? Paste the request first, but don't press Enter yet. Then copy the text there, come back to ChatGPT and paste it under the request.
---
The words “only from this text” and the sentence from the text help keep the AI from making things up. Still, if an answer looks strange, find that sentence in your text. Why AI sometimes gets things wrong is in [“How far you can trust AI”](lesson:13-what-is-ai).

A long text works better in parts, one chapter at a time. Is the text on paper? Type only the paragraph you are learning. When you finish, write: “Ask me again the ones I got wrong.”

Real exam questions may be different, so also do the official practice tests if there are any.
