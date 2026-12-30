---
# Lesson: you don't know what a thing or a part is called – describe it to AI and ask for a few names, so you can find
#   it in a shop or online. Not learner text.
# Why: without a name, neither a search nor a shop assistant can help. From a description, AI suggests a few names, and
#   those you can search for. Next door: lessons 05 (the first question), 97 (find out what something is with the
#   camera), 289 (say what kind of answer you want).
# Facts: this is a way of asking, not an app feature; the lesson teaches no button names. Nobody has sent this prompt
#   to ChatGPT – the answer may differ. The example is a radiator bleed key.
# Pictures: ChatGPT drawings shared with other lessons (media/shared/chatgpt/); for the check, the thing and the AI's
#   answer (media/shared/ainame/).
# Facts checked 2026-12-28: ChatGPT without an account, OpenAI's help page "The ChatGPT home page" (article
#   9125172): it works in Europe, but "some users may be asked to log in or sign up before sending a message", so
#   "you usually don't need an account" and the tip "Asked to sign in?" stay.
# 2026-12-28, a beginner's walk: step 3 is our example and the learner has no thing at hand, so it no longer asks
#   "The name doesn't fit?" and gives one refinement to write.
id: 310-ai-name-thing
status: published
unverified: "nobody has sent this prompt to ChatGPT: which names AI suggests has not been seen on a real screen"
translatedFrom: {lang: lt, source: "933f9468b174", practice: "57f33b536ed7"}
order: 579
group: ai
reviewed: 2026-12-27
title: Find out what a thing is called
summary: Don't know the name of a part or a tool? Describe it to AI – it suggests names you can use to find it.
minutes: 4
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-name-thing]
uses: [copy-paste, ask-ai]
skills: {ai-name-thing: Find out a thing's name from a description}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Below, press **Open chatgpt.com**. You usually don't need an account.
  - 'Describe the thing: its size, shape, what it''s made of and what it''s for.'
  - 'Add: “Suggest 3 possible names.”'
  - Search for a name and compare the pictures.
open: https://chatgpt.com
steps:
  - title: Why describe it
    kind: read
    text: AI can't see your thing. The more you tell it, the better it can guess the name.
    compare:
      - text: “What's that part called?”
        why: AI doesn't know which part you mean. It can only guess.
        good: false
      - text: “What's the small metal key with a square hole called? You use it to let air out of a radiator. Suggest 3 names.”
        why: Good. AI knows the size, the shape and the use, so it can guess well.
        good: true
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT what the radiator key is called.
    there: There, hold your finger on the box and press **Paste**. Then press the arrow.
    prompt: 'What is the small metal key with a square hole at the end called? You use it to let air out of a radiator. Suggest 3 possible names I could use to look for it in a shop.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held on the text box. Zoomed in on the right: in a small dark menu above the finger, the first choice, Paste, is marked.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask ChatGPT what the radiator key is called.
    there: Click the box. Hold down Ctrl (Cmd on a Mac), press V, then Enter.
    prompt: 'What is the small metal key with a square hole at the end called? You use it to let air out of a radiator. Suggest 3 possible names I could use to look for it in a shop.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of text; the box is marked.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Make it more precise
    kind: do
    only: [android, iphone]
    text: |
      Say the name doesn't fit. In the box (1), write how the thing is different: “No, it's longer, with a handle.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Zoomed in on the right: 1 marks a short reply typed in the box, 2 the round button with an arrow.'
    tip: Search for the name and compare the pictures – AI sometimes gets things wrong, even when it sounds sure.
  - title: Make it more precise
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Say the name doesn't fit. In the box (1), write how the thing is different: “No, it's longer, with a handle.” Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 marks a short reply typed in the box, 2 the round button with an arrow.'
    tip: Search for the name and compare the pictures – AI sometimes gets things wrong, even when it sounds sure.
  - title: Now your own thing
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask about a thing whose name you don't know.
    there: There, paste the prompt, describe the thing below it and press the arrow.
    prompt: 'I don''t know what this thing is called. Suggest 3 possible names I could use to look for it in a shop or online. The thing:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is zoomed in on the right: grey prompt lines at the top, and the text you wrote below them is marked.'
    tip: 'Give its size, shape, colour, what it''s made of and where you saw it, for example “under the kitchen sink”.'
  - title: Now your own thing
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Ask about a thing whose name you don't know.
    there: There, paste the prompt, describe the thing below it and press Enter.
    prompt: 'I don''t know what this thing is called. Suggest 3 possible names I could use to look for it in a shop or online. The thing:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey prompt lines at the top, and the text you wrote below them is marked.'
    tip: 'Give its size, shape, colour, what it''s made of and where you saw it, for example “under the kitchen sink”.'
---
Is the thing right in front of you? Taking a photo is quicker – the lesson [“Find out what something is with your phone's camera”](lesson:97-camera-search) shows how. The lesson [“Tell AI what kind of answer you want”](lesson:289-ai-answer-form) shows how to say that up front. Talking to AI for the first time? Start with the lesson [“Your first question to AI”](lesson:05-first-ai-question).
