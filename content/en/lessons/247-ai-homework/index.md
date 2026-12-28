---
# AI lesson (ask): a child's homework. The AI explains one step at a time and asks; the child finds the answer. Not learner text.
# Why this lesson: parents often no longer remember how to solve it, and an AI that is simply asked
#   writes the answer. "Don't give the answer, explain one step at a time and ask" works in any chat AI. Neighbours: 05
#   (first question to AI), 28 (AI about what's on the screen), 244 (the AI asks one question at a time).
# The key point: the AI can get sums wrong, so the textbook or the teacher checks the answer. The AI doesn't need the
#   child's name or school.
# The example: 25% off, percentages in year 6; the answer is 60 (the AI must not say it).
# School facts checked 2026-12-28 for the Lithuanian lesson (its national mathematics programme): fractions with
#   different denominators in year 5, discount tasks in year 6 (so the example is a year 6 task, not year 7), the area
#   of a rectangle in year 4; the sources are in the Lithuanian file. A fork writes the years of its own schools.
# - ChatGPT is for people of 13 and over, under 18 with a parent's permission
#   (https://openai.com/policies/eu-terms-of-use/, updated 2026-01-16): in the lesson an adult types and sends, the
#   child only answers.
# - ChatGPT has a study mode ("Study and learn"), for signed-in users only
#   (https://openai.com/index/chatgpt-study-mode/); the lesson leaves it out, as its request works without an account.
# Pictures: the existing ChatGPT drawings (media/shared/chatgpt/), as in lessons 244 and 245.
id: 247-ai-homework
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen whether the AI really keeps the answer back and asks one step at a time"
order: 516
group: life
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "61a15d852296", practice: "778322ee2fc4"}
title: AI helps a child understand their homework
summary: A child is stuck on a task, and you don't remember how to solve it? Ask the AI to explain it step by step, and let the child find the answer.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-homework]
uses: [copy-paste, ask-ai]
skills: {ai-homework: Ask AI to explain homework}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “Don''t give the answer. Explain one step at a time and ask the child what comes next.” Add the school year and the task.'
  - Read it together. The child answers, and you type in their answer.
  - Compare the answer with the textbook; the AI can be wrong.
  - Don't write the child's name or school.
open: https://chatgpt.com
steps:
  - title: 'See it: fractions in year 5'
    kind: read
    text: We made up this chat; the AI may answer differently. The AI doesn't give the answer; it asks, so the child thinks it through.
    example:
      app: An example we made up
      turns:
        - me: My child is in year 5. What is 1/2 + 1/4? Don't give the answer, explain.
        - ai: Fractions are easier to add when the bottom numbers are the same. How many quarters fit into a half?
        - me: Two.
        - ai: Yes. So 1/2 = 2/4. What is 2/4 + 1/4?
  - title: Try it with our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will explain a year 6 task about a discount.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: Help my child understand a task. My child is in year 6. The task is “A jacket cost 80. Now it's 25% cheaper. What does it cost now?” Don't give the answer. Explain one step at a time, and after each step ask the child what comes next.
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
      ChatGPT will explain a year 6 task about a discount.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: Help my child understand a task. My child is in year 6. The task is “A jacket cost 80. Now it's 25% cheaper. What does it cost now?” Don't give the answer. Explain one step at a time, and after each step ask the child what comes next.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of text in the grown text box, which is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Let the child answer
    kind: do
    only: [android, iphone]
    text: |
      Read the AI's question with the child. Type the child's answer in the box (1) and press the arrow (2). The AI says whether it's right and asks the next question.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1: a short answer typed in the box, 2: the round button with an arrow.'
    tip: The AI gave the answer anyway? Write “Don't give the answer, just a hint”. The child doesn't follow? Write “Explain it more simply”.
  - title: Let the child answer
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Read the AI's question with the child. Type the child's answer in the box (1) and press the arrow (2). The AI says whether it's right and asks the next question.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1: a short answer typed in the box, 2: the round button with an arrow.'
    tip: The AI gave the answer anyway? Write “Don't give the answer, just a hint”. The child doesn't follow? Write “Explain it more simply”.
  - title: Now the child's own task
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write the school year and the task from the textbook. Don't write the child's name or school.
    there: There, paste the request, write the year and the task under it and press the arrow.
    prompt: 'Help my child understand a task. Don''t give the answer. Explain one step at a time, and after each step ask the child what comes next. School year and task:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. On the right, the box enlarged: grey lines of the request at the top, and below them the line you wrote, ringed.'
    tip: 'For example: “Year 4. How do you work out the area of a rectangle?” A long task? Copy out only the part the child doesn''t understand.'
  - title: Now the child's own task
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write the school year and the task from the textbook. Don't write the child's name or school.
    there: There, paste the request, write the year and the task under it and press Enter.
    prompt: 'Help my child understand a task. Don''t give the answer. Explain one step at a time, and after each step ask the child what comes next. School year and task:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the line you wrote, ringed.'
    tip: 'For example: “Year 4. How do you work out the area of a rectangle?” A long task? Copy out only the part the child doesn''t understand.'
---
The AI can be wrong, especially with sums. Compare its answer with the answers at the back of the textbook. They don't match? Ask the teacher.

Let the child write the answers in their exercise book. That's how they learn, and the teacher sees their own work. Talking to AI for the first time? Start with [Your first question to AI](lesson:05-first-ai-question).
