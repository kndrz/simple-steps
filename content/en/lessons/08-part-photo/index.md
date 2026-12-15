---
id: 08-part-photo
status: published
order: 8
group: work
title: "Photo of a broken part or an error code: ask AI what it is"
summary: You do not know what the part is called, or what the code on the display means. Take a photo and ask.
minutes: 10
level: advanced
ai-stage: ask
teaches: [ai-photo]
uses: [ask-ai]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field; free accounts have a daily limit on uploads:
#   OpenAI Help, https://help.openai.com/en/articles/8555545-file-uploads-faq
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# Pictures of the AI app (steps 2-5) are wordless drawings of a generic AI app (public/media/shared/ai/).
# Real screenshots are an option: capture/manual/08-part-photo.md. Translating: write the button names of steps 2-3 in bold, as your screen shows them.
short:
  - Open an AI app such as ChatGPT on your phone and press the camera or the plus sign.
  - Take a sharp photo of the part, its label or the error code on the display.
  - 'Ask: "What is this? What usually goes wrong with it, and what should I check first?"'
  - Add what you know, such as the make, the model and the year. The answer gets more exact.
  - AI can be wrong. Check the part number in the catalogue before you order. For gas or electricity, follow the maker's manual.
explain:
  image: media/shared/explain/parts-counter.svg
  alt: A person has put a worn gear wheel on a shop counter and asks what it is. A helper in front of shelves full of parts shows two parts that look alike. One has a green tick, the other a red cross.
  lines:
    - It is like putting the part on the counter of a parts shop.
    - The person behind the counter has seen thousands of parts and usually knows at once what yours is.
    - Say the make, the model and the year, and the answer gets more exact.
    - Two parts that look alike can still get mixed up. Compare the number before you pay.
steps:
  - title: Prepare the part for the photo
    text: |
      On the part or the machine, find the label with words and numbers. It tells more than the part itself.

      Clean it and light it well. Photograph an error code directly from the front, so that the display does not reflect the light.
    image:
      src: media/shared/ai/sharp-photo.svg
      alt: On the left a phone shows a blurred photo of a label, which is the wrong way. On the right the photo is sharp, the label is lit and fits in the picture.
  - title: Press the plus sign in the AI app
    text: |
      Open an AI app such as ChatGPT. You have not used it yet? First read [the lesson about your first question](lesson:05-first-ai-question).

      Next to the text field, press the plus sign **+**.
    image:
      src: media/shared/ai/chat-plus.svg
      alt: The text field of the AI app. The plus sign at its left end is circled.
    tip: To add a photo you usually need a free account. With a free account you can add only a few photos a day.
  - title: Take the photo
    text: |
      In the menu that opens, choose the camera. Your phone may ask if the app is allowed to use the camera. Allow it.

      Take a photo of the label, the part or the display, and confirm the photo.

      You already have a photo? Then choose the photo gallery in the menu instead of the camera.
    image:
      src: media/shared/ai/chat-camera.svg
      alt: The menu that opened above the plus sign. Its first line, with a camera, is circled. The second line, with a small picture, is the photo gallery.
  - title: Write your question
    text: |
      Next to the photo, write: **What is this? What usually goes wrong with it, and what should I check first?**

      Add what you know: the make, the model, the year. For example: **Washing machine from 2018, the display shows E21.**

      Press the send key, the arrow next to the text field.
    image:
      src: media/shared/ai/chat-photo-question.svg
      alt: The photo is added to the text field. The number 1 marks the question written under it, the number 2 the round send key. The microphone sign is on its left.
    tip: Typing is awkward? Press the microphone sign and say your question aloud.
  - title: Ask more
    text: |
      AI will write what the part is and what to check. Ask more, the way you would ask a colleague:

      **How can I test if it is really broken?**

      **Which part number should I look for?**

      The answer is too complicated? Write: **Explain it more simply.**
    image:
      src: media/shared/ai/chat-ask-more.svg
      alt: An answer from AI and, at the bottom, the text field for one more question. The field is circled.
  - title: Check before you order
    text: |
      AI can be wrong. It can confuse two similar parts, or write a part number that does not exist.

      Before you order a part, check its number in the maker's catalogue or ask the seller.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right a catalogue page where the same line is found with a magnifying glass.
    warning: For work with gas, electricity or brakes, follow the maker's manual. An answer from AI does not replace it.
---
A photo says more than a description. AI looks at it and answers in plain words.
