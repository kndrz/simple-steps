---
# AI lesson: take a photo of a handwritten recipe or list, and AI types it up. Not learner text.
# Translated from the Lithuanian lesson. Why: an old recipe card, meeting notes or a list on paper are worth sending,
# printing or keeping; retyping takes long, and AI reads handwriting too.
# Facts (read 2026-12-27): photos are added with the plus next to the box (OpenAI help 8555545, 8400551); AI can be
# wrong (OpenAI terms of use). The phone words "+", "Photos" and "Photo Library" as in lesson 08 (read live). Nobody
# sent this request with a real photo to ChatGPT, so the example answer is made up. The recipe is made up.
# Next door: 08 (a photo to AI), 202 (copy a number from paper with the camera).
# Pictures: lesson 08's ChatGPT drawings (media/shared/chatgpt/).
# Checked again 2026-12-28 (OpenAI's help pages): "ChatGPT Image Inputs FAQ" (article 8400551), "On mobile web, you
# can also attach photos before signing in", "Tap the + icon in the prompt area and select Add photos & files"
# (signed in, the menu line may have another name: the tip); "File Uploads FAQ" (article 8555545), "Free users are
# limited to 3 file uploads per day" (the tip about the limit, now in the Android step too).
# 2026-12-28, a beginner's walk: the short version named the "Open chatgpt.com" key, but the lesson had no open:
# line, so no key stood under the short version. The line is added. The short version now gives the request itself.
id: 334-ai-handwriting
status: published
order: 603
group: ai
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "1bd6e97daae5", practice: "07a003c3eae9"}
unverified: "nobody sent this request with a photo to ChatGPT: how AI types up the text hasn't been seen on a real screen"
title: A handwritten recipe or list? AI types it up neatly
summary: An old recipe, meeting notes or a list on paper? Take a photo, and AI types it up as text you can send or print.
minutes: 3
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-transcribe]
uses: [take-photo, ai-photo]
skills: {ai-transcribe: Type up handwriting with AI}
platforms: [android, iphone]
short:
  - Take a close photo of the page, in good light, with all the writing in it.
  - Press **Open chatgpt.com** below. There, press **+** and choose the photo.
  - 'Write: “Type up this handwritten text and change nothing.” AI types up the text.'
  - Check the numbers, amounts and names; AI can get them wrong.
  - Don't send ID documents or bank papers.
open: https://chatgpt.com
steps:
  - title: 'Look: a recipe on a card'
    kind: read
    text: A photo and one request, and you have text you can send or print. We made up this example.
    example:
      app: ChatGPT
      got:
        from: In the photo
        text: A handwritten card, **Apple cake**, with a list of ingredients and a few lines on baking.
      turns:
        - me: Type up this handwritten text neatly. Don't change or add anything. If you can't read a word, mark it with a question mark.
        - ai: |
            **Apple cake**

            - 3 eggs
            - 1 cup of sugar
            - 1 cup of flour
            - 4 apples

            Beat the eggs with the sugar, stir in the flour. Add the apples and bake for 40 min. in an oven heated to ? degrees.
  - title: Type up your own page
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Take a close photo of the page, in good light. Don't send ID documents.
    prompt: Type up this handwritten text neatly. Don't change or add anything. If you can't read a word, mark it with a question mark.
    there: There, press **+** (1), **Photos** (2), choose the photo, paste the request and send it.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1: the plus on the left of the text box; 2: the second line, with a picture, of the menu that opens above it.'
      marked: [+, Photos]
    tip: ChatGPT says you have reached a limit? Try again tomorrow, or log in. The menu looks different? Press the line that mentions photos.
  - title: Type up your own page
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Take a close photo of the page, in good light. Don't send ID documents.
    prompt: Type up this handwritten text neatly. Don't change or add anything. If you can't read a word, mark it with a question mark.
    there: There, press **+** (1), **Photo Library** (2), choose the photo, paste the request and send it.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1: the plus on the left of the text box; 2: the first line, with a picture, of the menu that opens above it.'
      marked: [+, Photo Library]
    tip: ChatGPT says you have reached a limit? Try again tomorrow, or log in. The menu looks different? Press the line that mentions photos.
---
AI can usually read handwriting, but it may mix up numbers or rarer words. Compare amounts, dates and names with the page.

To copy the text you get, press the sign with two sheets under the answer. Then paste it into a message or an email. To copy one number from paper without AI, see [“Copy a number from paper with your phone's camera”](lesson:202-copy-from-photo).
