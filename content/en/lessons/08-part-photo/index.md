---
id: 08-part-photo
status: published
translatedFrom: {lang: lt, source: "e58f49b6e99d"}
order: 8
group: work
reviewed: 2026-12-19
title: "Photo of a broken part or an error code: ask AI what it is"
summary: You do not know what the part is called, or what the code on the display means. Take a photo and ask.
minutes: 10
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo]
uses: [take-photo, ask-ai]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field; free accounts have a daily limit on uploads:
#   OpenAI Help, https://help.openai.com/en/articles/8555545-file-uploads-faq
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in (https://help.openai.com/en/articles/8400551, read 2026-12-15).
# Pictures of the AI app (steps 2-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/08-part-photo.md. Translating: write the button names of steps 2-3 in bold, as your screen shows them.
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 2, rule first-visit).
#   The + next to the text field opens a menu of three rows: "Camera", "Photos", "Files" (step 2). On a computer
#   the + shows a line with a paper clip (step 3 tip). Step 3 is the phone's own camera: its shutter and its
#   confirm button differ per phone ("Use Photo" on an iPhone), so the step names them by their look.
# - The iPhone's confirm button after a website opens its camera: "Use Photo" (iOS 26.7.1, CameraUI.framework,
#   USE_PHOTO, read 2026-12-20 on applelocalization.com; other languages are listed there too).
short:
  - Open an AI app such as ChatGPT on your phone and press the camera or the plus sign.
  - Take a sharp photo of the part, its label or the error code on the display.
  - 'Ask: “What is this? What usually goes wrong with it, and what should I check first?”'
  - Add what you know, such as the brand, the model and the year. The answer gets more exact.
  - AI can be wrong. Check the part number in the catalogue before you order. For gas or electricity, follow the maker's manual.
explain:
  image: media/shared/explain/parts-counter.svg
  alt: A person has put a worn gear wheel on a shop counter and asks what it is. A helper in front of shelves full of parts shows two parts that look alike. One has a green tick, the other a red cross.
  lines:
    - Like putting the part on a parts shop counter.
    - The clerk has seen thousands and usually knows yours at once.
    - Say the brand, model and year, and the answer gets sharper.
    - Look-alike parts still get mixed up. Compare the number before paying.
steps:
  - title: Prepare the part for the photo
    kind: do
    away: none
    text: |
      On the part or the machine, find the label with words and numbers.

      Clean it and put good light on it. Photograph an error code directly from the front, so that the display does not reflect the light.

      Reading this on a computer? Open this lesson on your phone and do it there.
    image:
      src: media/shared/ai/sharp-photo.svg
      alt: On the left a phone shows a blurred photo of a label, which is the wrong way. On the right the photo is sharp, the label is lit and fits in the picture.
    tip: The label tells more than the part itself. To find this lesson on your phone, open this website there the way you opened it here. Then look for it in the list of lessons.
  - title: Press the plus sign in the AI app
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Next to the text field, press the plus sign **+** (1), then **Camera** (2). If your phone asks to use the camera, allow it.

      On a computer? Continue this lesson on your phone.
    image:
      src: media/shared/chatgpt/phone-plus-camera.svg
      alt: 'A phone with ChatGPT in its browser, chatgpt.com at the top. On the right, the bottom of the screen enlarged: 1 is the plus sign by the text field, 2 is the first line of its menu, with a camera.'
      marked: [+, Camera]
    tip: |
      You already have a photo? Press **Photos** instead of **Camera**. In a phone's browser you can add a photo without an account, but only a few a day for free.

      You can also open another AI app. You have not used AI yet? First read [the lesson about your first question](lesson:05-first-ai-question).

      On a computer? To find your place on the phone, open this website there the way you opened it here. Press **Lessons**, open this lesson and go on to step 2.
  - title: Take the photo
    kind: do
    shares: nothing-private
    text: |
      Take a photo of the label, the part or the display: press the big round button (1).

      Then confirm the photo: usually with the check mark (✓) (2). On an iPhone, press **Use Photo** (3) at the bottom right.
    image:
      src: media/shared/chatgpt/phone-camera.svg
      alt: 'Three phones. Left: a camera aimed at a label, 1 marks the big round button. Middle: the photo taken, 2 marks the check mark. Right, set apart: an iPhone, 3 marks the button at the bottom right.'
      marked: [Use Photo]
    tip: |
      The photo is not sharp? Take it again until the letters are clear.

      On a computer? Take the photo with your phone and do these steps on the phone. The photo is already on the computer? Press the plus sign, then the line with a paper clip: a file window opens, choose it there.
  - title: Write your question
    kind: do
    text: |
      Under the photo, in the same field, write your question (1): **What is this? What usually goes wrong with it, and what should I check first?**

      Add what you know: the brand, the model, the year. For example: **Washing machine from 2018, the display shows E21.**

      Press the send button with the arrow (2).
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: the photo in the text field, the question under it (1) and the round send button with the arrow (2), the microphone sign on its left.'
    tip: Typing is hard? Press the microphone sign and say your question aloud.
  - title: Ask more
    kind: do
    text: |
      AI will write what the part is and what to check. Ask more, the way you would ask a colleague:

      **How can I test if it is really broken?**

      **Which part number should I look for?**

      The answer is too complicated? Write: **Explain it more simply.**
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top: your photo and question, the answer and, at the bottom, the empty text field. On the right the field is enlarged and circled.'
  - title: Check before you order
    kind: do
    away: none
    text: |
      AI can be wrong: it can confuse similar parts or write a number that does not exist.

      Before you order a part, check its number in the maker's catalogue or ask the seller.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right a catalogue page where the same line is found with a magnifying glass.
    warning: For work with gas, electricity or brakes, follow the maker's manual. An answer from AI does not replace it.
---
A photo says more than a description. AI looks at it and answers in plain words.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
