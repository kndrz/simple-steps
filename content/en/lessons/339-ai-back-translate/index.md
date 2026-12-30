---
# AI lesson: check an AI translation by translating it back in a new chat and comparing. Not learner text.
# Why: a message to a landlord, a client or a neighbour abroad can come out with another meaning, and someone who
#   doesn't speak the language won't notice. Translating it back in a new chat shows whether the meaning held
#   (ai-stage check, like 319 and 329).
# Facts:
# - A new chat: the "Open chatgpt.com" key opens the start page in a new tab – a new chat, with nothing of the earlier
#   one in it.
# - AI makes mistakes: "Sometimes, it might sound confident—even when it's wrong" (OpenAI help 8313428, as in lesson 261).
# - The translations back in step 1 are made up; the step says so.
# Pictures: ChatGPT drawings from lessons 203, 145 and 329 (media/shared/chatgpt/); the practice drawing is
#   media/shared/backtr/.
# Checked 2026-12-28, OpenAI's help page "The ChatGPT home page" (article 9125172): ChatGPT works without an account
#   in Europe, but "some users may be asked to log in or sign up before sending a message"; "While logged out, you
#   can only have one conversation at a time. If you have an existing chat, your current chat will no longer be
#   accessible once you start a new chat." So the test no longer says the old chat stays.
#   Not checked on a real screen: whether, signed out, the "Open chatgpt.com" key always shows an empty new chat in
#   the new tab (see the first point above).
# 2026-12-28, a beginner's walk: the copy sign is called "the sign with two sheets"; the step with the learner's
#   own message says in one sentence to keep the account number out (the example asks for a deposit to an account).
id: 339-ai-back-translate
status: published
unverified: "nobody sent these requests to ChatGPT: not seen on a real screen how AI translates the example, and how it translates it back"
translatedFrom: {lang: lt, source: "a802bc999e3a", practice: "105e133ff636"}
order: 608
group: ai
reviewed: 2026-12-28
title: Check an AI translation – translate it back
summary: You don't speak the language and AI translated your message? In a new chat, ask for it to be translated back into English and compare.
minutes: 4
recipe: how-to
level: confident
ai-stage: check
teaches: [ai-back-translate]
uses: [copy-paste, ask-ai]
skills: {ai-back-translate: Check an AI translation by translating it back}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Below, press **Open chatgpt.com** and ask for your message to be translated.
  - Copy the translation.
  - Press **Open chatgpt.com** again – a new chat opens. Type “Translate into English:” and paste the translation.
  - Same meaning? Send it. Changed? Ask AI to fix the translation.
open: https://chatgpt.com
steps:
  - title: What's left after translating?
    kind: read
    text: 'You''re writing to a landlord abroad: “Please return my deposit for the flat.” AI translated it into Spanish. In a new chat, it was translated back. Here are two results we made up.'
    compare:
      - text: 'Back: “Please return my deposit for the flat.”'
        why: Same meaning – you can send the translation.
        good: true
      - text: 'Back: “Please return my pledged flat.”'
        why: The meaning changed – the landlord won't understand what you want. Ask AI to fix it.
        good: false
  - title: Translate our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is a message to a landlord. AI translates it into Spanish.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: 'Translate into Spanish, reply with the translation only: Hello, I am moving out on 30 June. Please return my deposit for the flat to my account.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Translate our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Our example is a message to a landlord. AI translates it into Spanish.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: 'Translate into Spanish, reply with the translation only: Hello, I am moving out on 30 June. Please return my deposit for the flat to my account.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Copy the translation
    kind: do
    away: true
    only: [android, iphone]
    text: Under the answer, press the sign with two sheets – the translation is copied.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: a row of small signs under the answer. The first one, two sheets, is ringed.'
  - title: Copy the translation
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Under the answer, click the sign with two sheets – the translation is copied.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. A row of small signs under the answer. The first one, two sheets, is ringed.'
  - title: Translate it back in a new chat
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      In a new chat, AI sees only the translation, so it translates what it actually says.
    there: There, type “Translate into English:”, paste the translation and press the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
    tip: The words differ a little? That's fine. What matters is that the meaning, the dates and the numbers match.
  - title: Translate it back in a new chat
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      In a new chat, AI sees only the translation, so it translates what it actually says.
    there: There, type “Translate into English:”, paste the translation and press Enter.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: The words differ a little? That's fine. What matters is that the meaning, the dates and the numbers match.
  - title: Now your own message
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Think of a message to send in another language. You add an account number later, yourself.
    there: There, paste the request, write your message under it and press the arrow.
    prompt: 'Translate into Spanish. Keep it simple and polite, reply with the translation only:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them your own text, ringed.'
    tip: Then check it as in the example – translate it back in a new chat. Need another language? Instead of “Spanish”, write “German”, for example.
  - title: Now your own message
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Think of a message to send in another language. You add an account number later, yourself.
    there: There, paste the request, write your message under it and press Enter.
    prompt: 'Translate into Spanish. Keep it simple and polite, reply with the translation only:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them your own text, ringed.'
    tip: Then check it as in the example – translate it back in a new chat. Need another language? Instead of “Spanish”, write “German”, for example.
---
Translating back isn't a guarantee. But it quickly catches a big mistake: a changed day, number or word. A really important text – a contract, a complaint, a letter to a doctor? Show it to someone who speaks the language.
