---
# Lesson: a picture for a birthday card, made with AI. Not learner text.
# Why: a first happy use of AI: one sentence gives a picture to send.
# Which app (the makers' pages, opened 2026-12-26):
# - ChatGPT (chosen): "All ChatGPT plans include image creation in supported countries and territories"; "If you're
#   signed out when you send your prompt, ChatGPT may ask you to log in or create a free account"; "Image generation may
#   take a few minutes"; "To save an image to your device, open it and select Download on the web or Save (the down arrow)
#   on mobile" (https://help.openai.com/en/articles/11084440-images-in-chatgpt).
#   The limit: "Tools such as image creation have separate limits", "ChatGPT shows that you've reached your image
#   creation limit and when you can try again" (https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq); the
#   free plan has "Limited image creation" (https://chatgpt.com/pricing/). OpenAI gives no number, so neither do we.
#   Checked again 2026-12-28: https://chatgpt.com/pricing/ still says "Limited image creation" for the free plan, with
#   no number. No page we opened says whether a picture is made while signed out: the lesson keeps "may ask you to
#   sign in".
# - Gemini: "you must be signed in to Gemini Apps" (https://support.google.com/gemini/answer/14286560): never without an
#   account. Free use has "Standard limits", no number (https://support.google.com/gemini/answer/16275805).
# - Copilot: signing in with a personal account is what opens image creation; the page names no limit for the free
#   version (https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365).
#   Signed out, copilot.com shows only its sign-in page (lesson 19).
#   ChatGPT asks least: perhaps no account at all, and if one is needed, a free one (lesson 16).
# Saving (opened 2026-12-26, https://support.google.com/chrome/answer/95759, each device's version):
# - Android: "Touch and hold what you want to download, then tap Download link or Download image"; an iPhone with
#   Chrome: touch and hold the image, then "Save Image"; a computer: "Right-click on the image and choose Save Image As",
#   and the file goes to the Downloads folder.
# - A Mac with Safari: "Control-click the image", "Choose Save Image to “Downloads,” Save Image As, or Add Image to
#   Photos" (https://support.apple.com/guide/safari/save-part-or-all-of-a-webpage-ibrw1089/mac).
# - An iPhone with Safari: no Apple page about saving an image was found, so the step gives only the line's first word.
# Words in the picture: OpenAI says "results remain imperfect" and shows an example "Multilingual (Limitation)"
#   (https://openai.com/index/new-chatgpt-images-is-here/). So the learner types the greeting.
# Pictures: wordless drawings shared by every language: media/shared/chatgpt/image-save-*.svg (a picture in a chat and
#   the menu with its save line), media/shared/phone/card-send.svg (the picture and a greeting in a message). The flowers in
#   them are drawn by us, not by AI. Nobody asked ChatGPT, so the lesson shows no answer of its.
# Translating: take the menu's words from the same Google page (?hl=<code>).
id: 178-ai-card
status: published
unverified: "nobody signed in or asked for a picture: the steps come from OpenAI's, Google's and Apple's help pages; not seen on a real screen: whether ChatGPT asks for an account, whether the text stays in the box after signing in, where the save line sits in the menu, and its words in Safari on a phone"
translatedFrom: {lang: lt, source: "909bf0e3b456", practice: "ab735e8bb83e"}
order: 418
group: talk
reviewed: 2026-12-26
title: Make a picture for a birthday card with AI
summary: You write one sentence and AI makes a picture. Add your own greeting and send it.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-picture]
uses: [copy-paste, ask-ai]
skills: {ai-picture: Make a picture with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. It may ask you to sign in; a free account is enough.
  - Write what the picture is for and what is in it. Add “no words”.
  - On a phone, hold your finger on the picture; on a computer, right-click it. Save it.
  - Send it with your own greeting.
  - Free pictures are limited. Reached the limit? Try again later. You don't need to pay.
open: https://chatgpt.com
steps:
  - title: 'See it: a request that works'
    kind: read
    text: ChatGPT may ask you to sign in. A free account is enough, and [lesson 16](lesson:16-chatgpt) helps you make one. AI sometimes misspells the words in a picture, so you will write the greeting yourself.
    compare:
      - text: Draw a card.
        why: AI knows neither the occasion nor what to draw. It has to guess.
        good: false
      - text: 'Create a picture for a birthday card: a bunch of wild flowers in a white jug, watercolour, no words.'
        why: The occasion, what is in the picture and the style are all clear.
        good: true
      - text: Make a card from my neighbour's photo.
        why: Don't send AI another person's photo. Flowers or a cake look lovely too.
        good: false
  - title: Ask for the picture
    kind: do
    only: [android, iphone]
    sensitive: true
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Had to sign in to ChatGPT? Paste again.
    there: Hold your finger on the box, press **Paste**, then the arrow.
    prompt: 'Create a picture for a birthday card: a bunch of wild flowers in a white jug, watercolour, no words.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger is held in the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: The picture can take a few minutes. It says you reached the limit? Free pictures are limited. Try again later; ChatGPT often shows when. You don't need to pay.
  - title: Ask for the picture
    kind: do
    only: [windows, mac, chromebook]
    sensitive: true
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Had to sign in to ChatGPT? Paste again.
    there: Click the box, press Ctrl and V (on a Mac, Cmd and V), then Enter.
    prompt: 'Create a picture for a birthday card: a bunch of wild flowers in a white jug, watercolour, no words.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: The picture can take a few minutes. It says you reached the limit? Free pictures are limited. Try again later; ChatGPT often shows when. You don't need to pay.
  - title: Save the picture
    kind: do
    only: [android]
    text: Hold your finger on the picture (1) until a menu appears. In it, press **Download image** (2).
    image:
      src: media/shared/chatgpt/image-save-android.svg
      alt: 'ChatGPT on an Android phone, with drawn flowers in the chat. Enlarged on the right: 1, a finger held on the picture; 2, in the menu that appeared under it, the line with a down arrow, ringed.'
      marked: [Download image]
    tip: No menu? Press the picture to open it and look for a down arrow. Want a different picture? In the same chat, write what to change.
  - title: Save the picture
    kind: do
    only: [iphone]
    text: Hold your finger on the picture (1) until a menu appears. In it, press the line that starts with the word “Save” (2).
    image:
      src: media/shared/chatgpt/image-save-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom, with drawn flowers in the chat. Enlarged on the right: 1, a finger held on the picture; 2, in the menu under it, the line with a down arrow, ringed.'
    tip: No menu? Press the picture to open it and look for a down arrow. Want a different picture? In the same chat, write what to change.
  - title: Save the picture
    kind: do
    only: [windows, chromebook]
    text: Click the picture with the right mouse button (1). In the menu, choose **Save Image As** (2), then **Save** in the window that opens.
    image:
      src: media/shared/chatgpt/image-save-computer.svg
      alt: 'The ChatGPT page on a computer, with drawn flowers in the chat. 1: the mouse pointer on the picture. 2: in the menu that appeared beside it, one line, ringed.'
      marked: [Save Image As]
      unmarked: {Save: later}
    tip: No mouse? Click the touchpad with two fingers. Want a different picture? In the same chat, write what to change.
  - title: Save the picture
    kind: do
    only: [mac]
    text: Hold down the Control key (1) and click the picture (2). In the menu, choose **Save Image As** (3), then **Save** in the window that opens.
    image:
      src: media/shared/chatgpt/image-save-mac.svg
      alt: 'The ChatGPT page on a Mac, with drawn flowers in the chat. 1: a key with a small peak on it. 2: the mouse pointer on the picture. 3: in the menu that appeared beside it, one line, ringed.'
      marked: [Save Image As]
      unmarked: {Save: later}
    tip: Want a different picture? In the same chat, write what to change.
  - title: Send it with your own greeting
    kind: do
    only: [android, iphone]
    away: true
    text: In your messaging app, open your chat with that person. Press the picture sign (1) and choose the new picture. Write your own greeting (2) and send (3).
    image:
      src: media/shared/phone/card-send.svg
      alt: 'Two phones with the same chat. 1: the picture sign at the end of the box, ringed. 2: the text written under the added picture of flowers, ringed. 3: the send arrow.'
    tip: No picture sign? Press the plus sign or the paperclip. Can't see the new picture? Look among your downloads. It went off at once? Write the greeting in the next message.
  - title: Send it with your own greeting
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: In your email, start a message to that person and write your own greeting. Click the paper clip (1), choose the saved picture and send.
    image:
      src: media/shared/email/email-attach-computer.svg
      alt: 'A new email window on a computer. 1: the paper clip at the bottom of the window, ringed.'
    tip: Can't find the picture? On the left of the window, click “Downloads”.
---
Flowers, a cake, a cat in a hat: anything you can describe in one sentence will do.

We drew the flowers in this lesson's pictures ourselves. AI will make different ones for you.
