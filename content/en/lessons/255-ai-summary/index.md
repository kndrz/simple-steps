---
# AI lesson: AI shortens a long text to a few points. Not learner text.
# Why this lesson: a long letter from school or the building manager, a service's terms, an article; AI says what
#   matters most. AI can drop or mix up a date or an amount, so the lesson teaches checking them in the text itself.
# Lessons 11 (a contract), 25 (copy and paste) and 203 (mistakes) are close; 203 is the model.
# The examples are made up: a school letter about a trip and a notice from a building manager (no names or addresses).
# Facts checked 2026-12-28: ChatGPT without an account, OpenAI's help page "The ChatGPT home page" (article
# 9125172): it works in Europe, but "some users may be asked to log in or sign up before sending a message", so
# "You usually don't need an account" and the tip "It asks you to sign in?" stay.
# 2026-12-28, a beginner's walk: ID numbers can be deleted only once the text is pasted, so "before you send",
# not "before you paste"; the tip of the step with the learner's own text says how to copy a text elsewhere (the
# learner may not have done lesson 25 yet) and that the request is pasted first.
id: 255-ai-summary
status: published
unverified: "nobody has sent this request to ChatGPT yet: not seen on a real screen whether AI keeps every date and amount"
order: 524
group: ai
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "b4497aea04be", practice: "84a48245f688"}
title: A long text? AI will tell you what matters
summary: A long letter or notice? AI will cut it down to a few lines, and you check the dates and amounts yourself.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-summary]
uses: [copy-paste, ask-ai]
skills: {ai-summary: Shorten a long text with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Shorten this to 5 points. Keep dates, times and amounts exact.” Paste the text after the request.'
  - Before you send, delete ID numbers and account numbers.
  - Check the dates and amounts in the text itself; AI can make mistakes.
open: https://chatgpt.com
steps:
  - title: 'See it: a long letter, made short'
    kind: read
    text: We made up this chat, and AI may answer differently. From a long school letter, AI kept only what you need to know and do.
    example:
      app: An example we made up
      turns:
        - me: 'Shorten this to 3 points: “Dear parents, on 15 May our class is going on a trip… (20 more lines)”'
        - ai: |
            - The trip is on 15 May; we leave the school at 8:00.
            - The price is 25, to pay by 8 May.
            - Your child will need a packed lunch and comfortable shoes.
  - title: Try it with our notice
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will shorten a notice from the building manager.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Shorten this text to 3 points. Keep dates, times and amounts exact.
      Text: “Dear residents, on 10 June from 9:00 to 15:00 we will repair the pipes, so there will be no hot water. On 20 June at 18:00 there is a meeting in the stairwell about the roof repair. The repair would cost about 120 per flat. Can't come? Send us your opinion by 18 June.”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try it with our notice
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will shorten a notice from the building manager.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: |
      Shorten this text to 3 points. Keep dates, times and amounts exact.
      Text: “Dear residents, on 10 June from 9:00 to 15:00 we will repair the pipes, so there will be no hot water. On 20 June at 18:00 there is a meeting in the stairwell about the roof repair. The repair would cost about 120 per flat. Can't come? Send us your opinion by 18 June.”
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Check the dates and amounts
    kind: do
    only: [android, iphone]
    text: |
      Compare the points with the notice. Look for 10 June from 9:00 to 15:00, 20 June at 18:00, 120 and 18 June. Anything missing? In the box (1), write, for example, “18 June is missing” and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Points too long? Write “Shorter and simpler”.
  - title: Check the dates and amounts
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Compare the points with the notice. Look for 10 June from 9:00 to 15:00, 20 June at 18:00, 120 and 18 June. Anything missing? In the box (1), write, for example, “18 June is missing” and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: Points too long? Write “Shorter and simpler”.
  - title: Now your own text
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Once the text is pasted, delete ID numbers and account numbers before you send.
    there: There, paste the request, then your text under it, and press the arrow.
    prompt: 'Shorten this text to 5 points. Keep dates, times and amounts exact. Text:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you pasted, ringed.'
    tip: Is the text in an email or another app? Paste the request first. Then, there, hold your finger on the text, drag the markers to its start and end, and press **Copy**. Come back to ChatGPT and paste it under the request.
  - title: Now your own text
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Once the text is pasted, delete ID numbers and account numbers before you send.
    there: There, paste the request, then your text under it, and press Enter.
    prompt: 'Shorten this text to 5 points. Keep dates, times and amounts exact. Text:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you pasted, ringed.'
    tip: Is the text in an email or another window? Paste the request first. Then, there, select the text with the mouse, hold down Ctrl (Cmd on a Mac) and press C. Come back to ChatGPT and paste it under the request.
---
Shortening works well for long letters, notices and articles. A contract you're going to sign is worth reading in full. [The lesson on contracts](lesson:11-explain-document) shows how AI helps you understand one.

AI can miss or mix up a date, a time or an amount. Before you act on anything, check them in the text itself.
