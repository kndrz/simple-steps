---
# An AI lesson: stuck on any website or in any app, take a picture of the screen and ask AI. Not learner text.
# Facts checked 2026-12-23:
# - Android: "Press the Power and Volume down buttons at the same time"; if that does not work, hold the Power
#   button for a few seconds, then tap "Screenshot" (https://support.google.com/android/answer/9075928). The word
#   is the system's own: frameworks/base, values/strings.xml, global_action_screenshot
#   (android.googlesource.com, main).
# - iPhone: the side button and the volume up button at the same time, quickly release; with a Home button, the
#   Home button and the side button (https://support.apple.com/102616, page dated 2026-10-15). iOS 26 shows the
#   screenshot full screen: the tick at the top, then "Save to Photos" (iPhone User Guide, "Take a screenshot";
#   the words are those of iOS 26.7.1, ScreenshotServicesService, applelocalization.com). A small picture in
#   the corner of the screen saves itself.
# - Windows: "Windows logo key + Shift + S", the part you select goes to the clipboard, Windows 10 and 11
#   (https://support.microsoft.com/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec).
# - Mac: Shift-Command-3 saves a file; with Control added, the picture goes to the Clipboard
#   (https://support.apple.com/102646, page dated 2026-09-14).
# - ChatGPT: image inputs are in the free plan too; "On mobile web, you can also attach photos before signing
#   in"; a copied image can be pasted (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq).
#   A computer may ask to log in: step 2 says so. The words of the plus menu and the cookie window are those of
#   lesson 6 (read live 2026-12-19, signed out).
# - The practice is this very page: its picture shows the key "I did it, next" (step 4). There is no Try it
#   screen: no picture of a screen shows pressing real buttons or AI's real answer (practice.yaml).
# - Steps 2 to 5 show drawings of ChatGPT without words (media/shared/chatgpt/), step 1 drawings of the
#   devices (media/shared/basics/screenshot-*.svg). Steps 2 and 3 have a phone's and a computer's own version.
# Translating: write the names in bold as your language's phones and chatgpt.com show them (the sources above
# have them); the key "I did it, next" is player.didItNext of your locales file.
id: 28-ask-ai-screen
status: published
translatedFrom: {lang: lt, source: "1494774dbe3f", practice: "06a06563d56f"}
order: 28
group: ai
reviewed: 2026-12-23
title: Stuck on a screen? Show it to AI
summary: Stuck on a website or in an app? Take a picture of the screen, give it to AI and ask what to press next. You practise on this very page.
minutes: 8
recipe: how-to
level: confident
ai-stage: ask
teaches: [screenshot, ask-ai-screen]
uses: [ask-ai]
platforms: [android, iphone, windows, mac]
short:
  - Stuck on a website or in an app? Take a screenshot, a picture of the screen.
  - Press **Open chatgpt.com** below. A window about cookies? Press **Reject non-essential**. Add the picture to your question.
  - 'Write what you want to do, then: “Tell me one step at a time: what do I press?”'
  - Press the one button it names. Stuck again? Send a new picture of the screen.
  - Do not send a screen with a password or a card number.
open: https://chatgpt.com
explain:
  diagram: flow
  parts: [you, {show: smartphone, look: amber}, helper]
  alt: 'From left to right: you, a yellow phone, and a helper.'
  lines:
    - It is like showing your phone's screen to someone who knows their way around.
    - They take a look and tell you what to press.
    - They see only what you show them. Now and then they get it wrong.
steps:
  - title: Take a picture of the screen
    kind: do
    only: [android]
    away: none
    text: |
      Practise right here: this page is the screen you are stuck on.

      Press the power button and the volume down button at the same time, then let go. The screen blinks: the picture is in your photos.
    image:
      src: media/shared/basics/screenshot-android.svg
      alt: The top of an Android phone, seen from the front. Two buttons on its right edge are circled, the lower end of the long volume button and the short power button under it.
    tip: Nothing happens? Hold the power button for a few seconds, then press **Screenshot**.
  - title: Take a picture of the screen
    kind: do
    only: [iphone]
    away: none
    text: |
      Practise right here: this page is the screen you are stuck on.

      Press the side button and the volume up button at the same time, and let go at once. The picture fills the screen? Press the tick at the top, then **Save to Photos**.
    image:
      src: media/shared/basics/screenshot-iphone.svg
      alt: The top of an iPhone, seen from the front. Two buttons are circled, the volume up button on its left edge and the side button on its right edge.
      marked: [side button, volume up button]
      unmarked: {Save to Photos: later}
    tip: A small picture in the corner of the screen saves itself. On an iPhone with a round Home button, press the Home button and the side button at the same time.
  - title: Take a picture of the screen
    kind: do
    only: [windows]
    away: none
    text: |
      Practise right here: this page is the screen you are stuck on.

      Hold the Windows key and Shift, and press S (1). The screen goes darker. Hold the mouse button, drag across the page (2) and let go. The computer keeps the picture.
    image:
      src: media/shared/basics/screenshot-windows.svg
      alt: 'A keyboard and a screen. 1: the keys S, Shift and the Windows key with four squares, circled. 2: on the darker screen, an area dragged with the mouse, the pointer at its corner circled.'
  - title: Take a picture of the screen
    kind: do
    only: [mac]
    away: none
    text: |
      Practise right here: this page is the screen you are stuck on.

      Hold Control, Shift and Cmd, and press 3. Nothing changes on the screen, but the Mac keeps a picture of the whole screen. You paste it in the next step.
    image:
      src: media/shared/basics/screenshot-mac.svg
      alt: A part of a Mac's keyboard. Four keys are circled, the number 3 at the top and Shift, Control and Cmd at the bottom.
  - title: Add the picture to your question
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Press the plus sign (**+**) (1), then **Photos** (2). On an iPhone: **Photo Library** (3). Choose the picture you have just taken.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Two phones with ChatGPT. Android, left: 1 the plus sign, 2 the second menu line, a picture. iPhone, right: 1 its plus sign, 3 the first line of its own menu, a picture.'
      marked: [+, Photos, Photo Library]
    warning: Do not send a screen with a password or a card number.
    tip: In a phone's browser you can add a picture without an account.
  - title: Add the picture to your question
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Click the text field. Hold Ctrl and press V (Mac: Cmd and V): the picture is in the field. Asked to log in? A free account will do.
    image:
      src: media/shared/chatgpt/paste-picture.svg
      alt: ChatGPT in a computer's browser, chatgpt.com at the top. A pasted picture and the cursor are in the text field. The field is circled.
    warning: Do not send a screen with a password or a card number.
    tip: The lesson “Start with ChatGPT” shows how to create a free account.
  - title: Ask what to press
    kind: do
    only: [android, iphone]
    text: |
      In the text field, write what you want to do and ask for one step at a time (1):

      **I want to go to the next step of this lesson. Tell me one step at a time: what do I press?**

      Press the button with the arrow (2) and wait for the answer.
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: the picture in the text field, the question under it (1) and the round send button with the arrow (2).'
    tip: 'For a real task, change the first sentence to your own. For example: “I want to buy a train ticket.”'
  - title: Ask what to press
    kind: do
    only: [windows, mac]
    text: |
      In the text field, write what you want to do and ask for one step at a time (1):

      **I want to go to the next step of this lesson. Tell me one step at a time: what do I press?**

      Press the button with the arrow (2) and wait for the answer.
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text field: the pasted picture, the question under it (1) and, at the right end, the round send button with the arrow (2).'
    tip: 'For a real task, change the first sentence to your own. For example: “I want to buy a train ticket.”'
  - title: Press what it names
    kind: do
    text: |
      In the ChatGPT tab, read the answer. It should name one button. In this lesson that is **I did it, next**: come back to this lesson's tab and press it.

      AI named a button you cannot see? Write to it: **I cannot see that button.** Then send a new picture.
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: ChatGPT on a phone, chatgpt.com at the top. Your question is at the top right and, under it, the answer. On the right the answer is enlarged and circled.
  - title: Stuck again? Send a new picture
    kind: do
    text: |
      The screen changed and you are stuck again? Take a new picture of the screen, as in step 1. Add it in the same chat and write: **What do I press now?**

      Go on like this, screen by screen, until you have done what you wanted.
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top: your picture and question, the answer and, at the bottom, the empty text field. On the right the field is enlarged and circled.'
    tip: AI sees only what is in the picture. The place you need is further down? Scroll the page and take one more picture.
---
Any website or app works: buying a ticket, signing up for something, your phone's settings.

The pictures show ChatGPT, drawn without its words. Other AI apps have the same buttons in much the same places.

AI shows the way. What to press is your decision.
