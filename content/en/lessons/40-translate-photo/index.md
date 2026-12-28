---
# Facts checked 2026-12-24:
# - "On mobile web, you can also attach photos before signing in"; the model reads text in non-Latin alphabets
#   less well ("such as Japanese or Korean") and may misread rotated or upside-down text
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, read 2026-12-24): step 3's tip.
# - Step 3's Do block is lesson 6's (the photo is taken first, then **+** and **Photos**), step 4 is its "Ask more".
# - Step 1's chat is an example written in advance, and the step says so ("An example: AI may answer"). Step 2 is
#   lesson 12's paste Do block with the same label. The label
#   is made up and names no brand. Translating: keep the label in a language your learners do not read (German
#   here), and translate the question and the answer into yours.
# - 2026-12-28, after a walk as a newcomer: step 3's tip says what to do at the daily limit (as lesson 6 does: without
#   an account only a few pictures a day pass). help.openai.com does not load from here, so ChatGPT's button names
#   stay as read on 2026-12-24.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
id: 40-translate-photo
status: published
translatedFrom: {lang: lt, source: "d19269c9a605", practice: "fcd1312433ad"}
order: 275
group: life
reviewed: 2026-12-24
title: Words in another language? Take a photo and ask AI
summary: A letter, a label or a menu in another language? AI translates what the photo says and explains it.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-translate]
uses: [take-photo, ask-ai]
platforms: [android, iphone]
short:
  - Take a photo of the words in another language, all of them in the picture.
  - Press **Open chatgpt.com** below. There, press **+**, **Photos** (on an iPhone, **Photo Library**) and choose the photo.
  - 'Ask: “Translate this into English and explain in plain words what it means.”'
  - Ask about anything unclear in the same chat.
  - Check dates, sums and amounts against the original. AI can make mistakes.
open: https://chatgpt.com
steps:
  - title: 'See it: a label and its translation'
    kind: read
    text: 'An example: a German label and how AI may translate it.'
    example:
      app: ChatGPT
      got:
        from: Label
        text: Nach dem Öffnen im Kühlschrank aufbewahren und innerhalb von 3 Tagen verbrauchen. Mindestens haltbar bis 30.04.2027.
      turns:
        - me: Translate this into English and explain in plain words what it means.
        - ai: |
            **Translation:** “After opening, keep in the fridge and use within 3 days. Best before 30.04.2027.”

            In plain words:

            - Unopened, it keeps until **30 April 2027**.
            - Once opened, keep it **in the fridge** and finish it within **3 days**.
  - title: Try the same
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Send the label's text to ChatGPT. Compare the answer with step 1.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Translate this into English and explain in plain words what it means.
      “Nach dem Öffnen im Kühlschrank aufbewahren und innerhalb von 3 Tagen verbrauchen. Mindestens haltbar bis 30.04.2027.”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again.
  - title: Add your photo
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Photograph the text (cover ID numbers with a finger) and send it to ChatGPT.
    there: There, paste the question, press **+** (1), **Photos** (2), the photo, then the arrow.
    prompt: Translate this into English and explain in plain words what it means.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: AI may misread text photographed at an angle. ChatGPT says you have reached a limit? Try again tomorrow, or log in.
  - title: Add your photo
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Photograph the text (cover ID numbers with a finger) and send it to ChatGPT.
    there: There, paste the question, press **+** (1), **Photo Library** (2), the photo, then the arrow.
    prompt: Translate this into English and explain in plain words what it means.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: AI may misread text photographed at an angle. ChatGPT says you have reached a limit? Try again tomorrow, or log in.
  - title: Ask more
    kind: do
    text: |
      In the same chat, ask about what you don't understand. For example: **What does this word mean?** or **Do I need to do anything?**

      Check dates and sums against the original.
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top: your photo and question, the answer, and an empty text box at the bottom. On the right, the box enlarged and circled.'
    tip: 'No need to send the photo again: AI remembers the chat. Need to reply in that language? Write what you want to say and ask AI to translate it.'
---
Any language works: a letter from abroad, the manual of a device, a menu on holiday.

AI translates and explains. What to do is your decision.
