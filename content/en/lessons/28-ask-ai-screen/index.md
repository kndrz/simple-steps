---
# An AI lesson: stuck on any website or in any app, take a screenshot and ask AI. Not learner text.
# Facts checked 2026-12-23:
# - How to take a screenshot is taught in lesson 31 (step 2's detour:); its facts are there.
# - ChatGPT: image inputs are in the free plan too; "On mobile web, you can also attach photos before signing
#   in"; a copied image can be pasted (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq).
#   The words of the plus menu and the cookie window are those of lessons 6 and 12 (read live 2026-12-19,
#   signed out).
# - On a computer the screenshot waits on the clipboard: copying the question would replace it. So a computer's
#   steps 3 and 4 have no Copy key: the screenshot is pasted and a short question typed.
# - Step 1's example: the shop is made up; the AI's answer is written the way ChatGPT answers such questions
#   (chatgpt.com could not be reached from here on 2026-12-24), shortened.
# - Steps 3 and 4 show drawings of ChatGPT without words: phone-plus-android.svg on Android, phone-plus-iphone.svg on iPhone, photo-question.svg on
#   computers (media/shared/chatgpt/).
# Checked again 2026-12-28 (OpenAI's help pages):
# - "ChatGPT Image Inputs FAQ" (article 8400551): image inputs are in the free plan too; "On mobile web, you can
#   also attach photos before signing in"; "Tap the + icon in the prompt area and select Add photos & files"; a
#   copied image can be pasted. So the key is the plus (not a paperclip), and signed in the menu line may have
#   another name than signed out (the tip of the phones' steps). The page says nothing about a computer without
#   an account, so the computer step keeps its tip: asked to sign in, a free account works.
# - "File Uploads FAQ" (article 8555545): "Free users are limited to 3 file uploads per day", hence the tip about
#   the limit in the step with the learner's own screen (as in lessons 6 and 334).
# - "The ChatGPT home page" (article 9125172): ChatGPT works without an account in Europe, but "some users may be
#   asked to log in or sign up before sending a message".
# - On a computer the question is typed by hand, so it is cut to two short sentences.
# - Step 1's answer is written by us, so the step says "how AI answers", not "what AI answered".
# Translating: write the names in bold as your language's phones and chatgpt.com show them.
id: 28-ask-ai-screen
status: published
translatedFrom: {lang: lt, source: "19211c1e7c0c", practice: "1a996049390a"}
order: 28
group: ai
reviewed: 2026-12-24
title: Stuck on a screen? Show it to AI
summary: Not sure what to press on a website or in an app? Take a screenshot and ask AI. It tells you which button to press.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ask-ai-screen]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac]
short:
  - Stuck on a website or in an app? Take a screenshot of that screen.
  - Press **Open chatgpt.com** below. On a phone, press **+** there and choose the screenshot. On a computer, paste it.
  - 'Write what you want to do, and: “What do I press? Tell me one step at a time.”'
  - AI pointed to a button that isn't there? Tell it so and send a new screenshot.
  - Do not send a screen with a password or a card number.
open: https://chatgpt.com
explain:
  diagram: flow
  parts: [you, {show: smartphone, look: amber}, helper]
  alt: 'From left to right: you, a yellow phone, and a helper.'
  lines:
    - It is like showing your screen to someone who knows their way around.
    - They take a look and tell you what to press.
    - They see only what you show them. Now and then they get it wrong.
steps:
  - title: Here is how it works
    kind: read
    text: Here is how AI answers after seeing a screenshot of a shop page.
    example:
      app: ChatGPT
      turns:
        - me: I just want to buy this filter. What do I press? One step at a time.
        - ai: |
            Press **Buy without an account**.

            You won't need an account. A form for the delivery address opens. When you see it, send me a new screenshot and I'll tell you the next step.
  - title: Take a screenshot of this screen
    kind: do
    away: none
    text: Take a screenshot while you can see this card with the shop's buttons.
    example:
      got:
        from: Shop page
        text: 'Water filter, 14.90. Log in · Sign up · Buy without an account'
    detour: {lesson: 31-take-screenshot, label: "Don't know how to take a screenshot?"}
    tip: On a phone, the screenshot goes to your photos. A computer keeps it until you copy something else.
  - title: Show it to AI
    kind: do
    sensitive: false
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Do not send a screen with a password or a card number.
    prompt: I just want to buy this filter. What do I press? One step at a time.
    there: There, press **+** (1), **Photos** (2) and choose the screenshot. Hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: The menu looks different? Press the line that mentions photos. Asked to sign in? A free account works.
  - title: Show it to AI
    kind: do
    sensitive: false
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Do not send a screen with a password or a card number.
    prompt: I just want to buy this filter. What do I press? One step at a time.
    there: There, press **+** (1), **Photo Library** (2) and choose the screenshot. Hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: The menu looks different? Press the line that mentions photos. Asked to sign in? A free account works.
  - title: Show it to AI
    kind: do
    sensitive: false
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Paste the screenshot and type: “I just want to buy this filter. What do I press?” Do not send a screen with a password or a card number.'
    there: 'There, press Ctrl and V (Mac: Cmd and V), type the question (1), then press the arrow (2).'
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text box a pasted picture, under it the question (1), and at the right edge the round send button with an arrow (2).'
    tip: 'The screenshot didn''t appear? Click the box and paste again. Asked to sign in? A free account works. The lesson “A ChatGPT account and a question by voice” shows how to make one.'
  - title: Now, a screen of yours
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find a screen where you're stuck and take a screenshot.
    prompt: This is a screenshot of my screen. What do I press next? Tell me one step at a time.
    there: There, press **+** (1), **Photos** (2) and choose the screenshot. Write what you want to do, paste the question, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: 'The button AI named isn''t there? Write: “I can''t see that button.” ChatGPT says you''ve reached the limit? Continue tomorrow, or sign in.'
  - title: Now, a screen of yours
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find a screen where you're stuck and take a screenshot.
    prompt: This is a screenshot of my screen. What do I press next? Tell me one step at a time.
    there: There, press **+** (1), **Photo Library** (2) and choose the screenshot. Write what you want to do, paste the question, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: 'The button AI named isn''t there? Write: “I can''t see that button.” ChatGPT says you''ve reached the limit? Continue tomorrow, or sign in.'
  - title: Now, a screen of yours
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: 'Take a screenshot of the screen where you''re stuck. Paste it, write what you want to do, and ask: “What do I press?”'
    there: 'There, press Ctrl and V (Mac: Cmd and V), type the question (1), then press the arrow (2).'
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text box a pasted picture, under it the question (1), and at the right edge the round send button with an arrow (2).'
    tip: 'The button AI named isn''t there? Write: “I can''t see that button.” Copy nothing until the screenshot is pasted: otherwise it is lost. ChatGPT says you''ve reached the limit? Continue tomorrow, or sign in.'
---
Any website or app works: tickets, signing up for something, your phone's settings.

AI shows the way. What to press is your decision.
