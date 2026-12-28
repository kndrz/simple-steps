---
# AI lesson: AI explains a word or an abbreviation you don't know from the whole sentence. Not learner text.
# Why this lesson: a letter, a bill, a notice or a contract has a word or an abbreviation you don't know ("quorum",
#   "bus. days"), and asking someone feels awkward. A search gives many meanings; from the whole sentence AI picks the
#   one that fits and explains it simply. Lessons 11 (a contract), 25 (copy and paste) and 255 (a summary) are close;
#   255 is the model.
# The examples are made up: a shop's sentence about shipping and a sentence from a notice about a residents' meeting
#   (no names or addresses).
id: 492-ai-word-meaning
status: published
unverified: "nobody has sent these requests to ChatGPT: nobody has seen on a real screen how AI explains the abbreviations"
order: 761
group: ai
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "3edbd3403109", practice: "c4e35524fc3a"}
title: A word or an abbreviation you don't understand? Ask AI what it means
summary: Found a word or an abbreviation you don't know in a letter or a bill? Ask AI and paste the whole sentence; from it, AI can tell which meaning fits and explain it simply.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-word-meaning]
uses: [copy-paste, ask-ai]
skills: {ai-word-meaning: Find out what a word or an abbreviation means with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Explain this sentence and all its abbreviations in plain words:” Paste the whole sentence after the request.'
  - From the sentence, AI can tell which meaning fits here.
  - Delete names, ID numbers and account numbers first.
open: https://chatgpt.com
steps:
  - title: 'See it: an abbreviation in a sentence'
    kind: read
    text: We made up this chat, and AI may answer differently. Given the whole sentence, AI explained the abbreviation and also what it means for you.
    example:
      app: An example we made up
      turns:
        - me: 'Explain this sentence and all its abbreviations in plain words: “Your order will ship within 2 bus. days of payment.”'
        - ai: |
            “Bus. days” means business days, so working days. Your order will be sent within two working days after you pay. Weekends and public holidays don't count: pay on a Friday, and it ships by Tuesday.
  - title: Try it with our sentence
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will explain a sentence from a notice about a residents' meeting.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Explain this sentence and all its abbreviations in plain words: “If there is no quorum, the meeting will be held again in 2 wks.”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try it with our sentence
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will explain a sentence from a notice about a residents' meeting.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: |
      Explain this sentence and all its abbreviations in plain words: “If there is no quorum, the meeting will be held again in 2 wks.”
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Is it clear now?
    kind: do
    only: [android, iphone]
    text: |
      The answer should say a quorum is the fewest people needed for the meeting to count, and “wks” means weeks. Still not clear? Write “Explain it more simply” (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Want an example? Write “Explain it with an example”.
  - title: Is it clear now?
    kind: do
    only: [windows, mac, chromebook]
    text: |
      The answer should say a quorum is the fewest people needed for the meeting to count, and “wks” means weeks. Still not clear? Write “Explain it more simply” (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Want an example? Write “Explain it with an example”.
  - title: Now your own sentence
    kind: do
    sensitive: true
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Before you paste, delete names, ID numbers and account numbers.
    there: There, paste the request, then your whole sentence under it, and press the arrow.
    prompt: 'Explain this sentence and all its abbreviations in plain words:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you pasted, ringed.'
    tip: Is the sentence in another app? Copy it there, come back to ChatGPT and paste it under the request.
  - title: Now your own sentence
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Before you paste, delete names, ID numbers and account numbers.
    there: There, paste the request, then your whole sentence under it, and press Enter.
    prompt: 'Explain this sentence and all its abbreviations in plain words:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you pasted, ringed.'
    tip: Is the sentence in an email or another window? Copy it there, come back to ChatGPT and paste it under the request.
---
Is the whole long letter unclear? AI can shorten it to a few points; the lesson [“A long text? AI will tell you what matters”](lesson:255-ai-summary) shows how.

A letter about your health, money or a contract? Check AI's explanation with whoever sent the letter too.
