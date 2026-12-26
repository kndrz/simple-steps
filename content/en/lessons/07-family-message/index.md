---
# Facts checked (not learner text):
# - ChatGPT works without an account; chats are not saved while logged out:
#   https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account
# - "Copy" and "Paste" are the words phones show when you hold a finger on text.
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - Asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640 (Chromium set up as a
#   phone, not a real phone): step 2's prompt, word for word. Step 1 shows the answer translated, whole, emojis
#   dropped.
# - Read off the same page that day: the greeting came in a card with two keys at its top right, edit (a pencil) and
#   copy (two sheets); under the card a row of four small signs, the first from the left copy (two sheets), then
#   thumbs up, thumbs down, share (step 4 and its tip).
# - 2026-12-24, trimmed (See, Do, Your own, Test): 5 do steps, now 4 steps: read, do, do, do. Step 2 is lesson 12's
#   paste Do block. Step 3 goes on in the same chat (no Open key), step 4 copies and sends.
# - 2026-12-24, after the pre-merge walk: step 1 says who Maria is first; step 2 draws pasting on a phone and on a
#   computer side by side (paste-devices.svg), as lesson 16 does for the plus; step 4 also offers an email, which a
#   computer has.
# Pictures: drawings of ChatGPT in a phone's browser, and on step 2 beside a computer's (public/media/shared/chatgpt/),
#   shared by every language.
# Translating: translate ChatGPT's greeting in step 1 as it is, or ask step 2's prompt once in your language, signed
#   out, and use that answer. Anna and Maria are made-up names: use names common in your language.
id: 07-family-message
status: published
translatedFrom: {lang: lt, source: "609482de9dbf", practice: "e9e117697d12"}
order: 357
group: talk
reviewed: 2026-12-24
title: A message to family, with AI's help
summary: A greeting or a thank-you in a minute. AI writes the first version; you add your name and send it.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
short:
  - Press **Open chatgpt.com** below. No account needed.
  - Write who the message is for, the occasion, and what that person likes.
  - Too formal? Write **Simpler**.
  - Under the answer, press the two sheets. Paste the message in your chat with that person, add your name and send it.
open: https://chatgpt.com
explain:
  diagram: flow
  parts:
    - helper
    - {show: file-text, look: amber}
    - {show: file-pen-line, look: blue}
    - send
  alt: 'From left to right: the helper, a yellow page it wrote, the same page in blue with your pen on it, and a paper plane: sent.'
  lines:
    - AI is like a friend who is good with words.
    - You say who and what. The friend writes the first version.
    - Too stiff? Say so, and you get another version at once.
    - You cross out, add your own line, sign. It goes out as yours.
steps:
  - title: 'See it: a greeting for a sister'
    kind: read
    text: Maria asked ChatGPT for a greeting for her sister. She said who it is for, the occasion and what her sister likes. Before sending it, she will add “See you on Saturday!” and her name at the end.
    example:
      app: ChatGPT
      turns:
        - me: Write a short, warm greeting for my sister Anna's 50th birthday. She loves her garden.
        - ai: |
            Dear Anna!

            Happy 50th birthday! May the garden of your life always bloom with the brightest flowers. May you never lack sunshine, joy, health and love. May every day bring beautiful moments, and may it always be spring in your heart!

            Hugs, and many more beautiful, happy years to you!
  - title: Try the same
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes the greeting in a few seconds.
    prompt: Write a short, warm greeting for my sister Anna's 50th birthday. She loves her garden.
    there: There, paste the text into the box, then press the arrow.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: 'ChatGPT on a phone and a computer. Phone: a finger held in the box, the first choice of the menu, paste, ringed. Computer: the pointer in the box, the keys Ctrl and V ringed.'
      marked: [Paste, Ctrl, V]
    tip: 'On a phone, hold your finger on the box: a small menu appears; press **Paste** there. On a computer, click the box, then press Ctrl and V (on a Mac, Cmd and V).'
  - title: Now, a message of yours
    kind: do
    text: |
      In the same chat, in the box (1), write who it is for, the occasion, and what that person likes. Then press the arrow (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first answer, 1 marks a request typed in the box and not sent yet, 2 the round button with the arrow.'
      marked: [arrow]
    tip: 'Too formal? Write **Simpler**. No need to repeat anything: AI remembers the chat.'
  - title: Copy it and send it
    kind: do
    away: true
    text: |
      Under the answer, press the two sheets. Then open an email or a chat with that person, such as Messenger. Paste, add your name and send.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: a row of small signs under the answer. The first one, two sheets, is ringed.'
    tip: 'If the answer is in a frame, the frame has two sheets at its top too: either works. To paste on a phone, hold your finger on the message box and press **Paste**. On a computer, click the box, then press Ctrl and V.'
---
A greeting, a thank-you or a message of sympathy. AI writes the first version, and you add your own words.

You send the message, not AI. So the last word is always yours.
