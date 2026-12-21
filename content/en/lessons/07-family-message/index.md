---
# Facts checked 2026-12-14 (not learner text):
# - The AI app and how to open it: see lesson 05-first-ai-question (ChatGPT without an account,
#   https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - Steps 1 to 3 are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
#   steps 4 and 5 of a messaging app (public/media/shared/phone/); real screenshots are an option:
#   capture/manual/07-family-message.md.
# - Step 3: once pressed, ChatGPT's copy button shows a check mark for a moment (clarity review clear-r1; confirm on the real screenshots).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 1, rule first-visit).
#   A written answer comes in a card with its own copy sign at its top right; under the card a row of small
#   signs, the first from the left is copy (two sheets), then thumbs up, thumbs down, share (step 3).
# Translators: "Copy" and "Paste" are the words your phone shows when you hold a finger on text;
# write them as your phone shows them. Use a first name that is common in your country.
id: 07-family-message
status: published
translatedFrom: {lang: lt, source: "91dec0f64aec"}
order: 7
group: talk
reviewed: 2026-12-19
title: A message to family or friends with AI's help
summary: A greeting, a thank-you or a hard message. AI writes the first version, you decide what gets sent.
minutes: 10
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
short:
  - Tell AI who the message is for and what you want to say, in your own words.
  - 'Ask: “Write a short, warm message.”'
  - 'Not your style? Say “shorter”, “less formal” or “funnier”.'
  - Change it in your own words before you send it. Write your name at the end.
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
  - title: Say who the message is for and what it is about
    kind: do
    shares: nothing-private
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      In your own words, write who the message is for and what to say. For example:

      **Write a short, warm greeting for my sister Anna's 50th birthday.**

      Press the arrow.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top, with the request typed in the text field. Enlarged on the right: the round send button with the arrow is circled.'
    tip: |
      Say who it is for, the occasion and what the person likes (“She likes her garden.”). The more you say, the more personal the message. Secrets are things like illness, debts or family trouble: about other people, general words are enough.

      You can also open your own AI app, as in [the first question lesson](lesson:05-first-ai-question).
    warning: Do not tell AI other people's secrets.
  - title: Ask for changes
    kind: do
    text: |
      Read what AI wrote. Not your style? Write what to change (1), for example:

      - **Shorter.**
      - **Less formal.**
      - **Funnier.**

      AI writes a new message (2). You can ask as many times as you like.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first message, 1 marks a short request and 2 the new, shorter message.'
  - title: Copy the message
    kind: do
    text: |
      Under the answer from AI there is a row of small buttons. Press the first one on the left, with two sheets. It copies the whole text.

      The button turns into a check mark (✓) for a moment: the text is copied.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the answer, a row of small signs. The first one, two sheets, is circled.'
  - title: Paste it and change it in your own words
    kind: do
    away: true
    text: |
      Open your chat with that person. Hold a finger in the field and choose **Paste**.

      On a computer? Open the chat on it, not on your phone. Click in the field, press Ctrl and V together (Mac: Cmd and V).

      Change one sentence or more into your own words. Write your name at the end.
    image:
      src: media/shared/phone/paste.svg
      alt: 'A messaging app on a phone. A finger is held in the empty text field at the bottom. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: You do not write messages on this computer? Paste it into an email, or do this lesson on your phone.
  - title: Read it and send it
    kind: do
    away: true
    text: |
      Before you send the message, read it once more. Delete AI's lines before and after it (“Here is…”). Would you say it this way yourself?

      If yes, send it.
    image:
      src: media/shared/phone/send.svg
      alt: 'A messaging app on a phone with your text in the field at the bottom. Enlarged on the right: the round send button next to the field is circled.'
---
A greeting, a thank-you, condolences or an apology. AI writes the first version and you change it.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.

You send the message, not AI. So the last word is always yours.
