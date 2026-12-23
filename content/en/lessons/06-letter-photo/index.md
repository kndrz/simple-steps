---
# Facts checked 2026-12-14 (not learner text):
# - "On mobile web, you can also attach photos before signing in"
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, read 2026-12-15). The app and
#   a computer may ask to log in; the photo is on the phone, so a computer reader does the lesson there from
#   its start, step 1 ticked on the phone too (end of step 1, in sight on step 2).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2):
#   a cookie window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 2, rule
#   first-visit). The + next to the text field opens a menu of three rows: "Camera", "Photos", "Files"
#   (no paper clip: the paper clip line is the computer's menu). "Photos" attached a photo without an account.
# - Steps 2 to 4 are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
#   the others wordless drawings (public/media/shared/ai/); real pictures are an option: capture/manual/06-letter-photo.md.
# Translating: the tip of step 6 is a country fact (country: below): say where people in your country
# report a scam (police, national cyber security centre) and the phone number.
id: 06-letter-photo
status: published
translatedFrom: {lang: lt, source: "6528ab48ac6f", practice: "acc2b8f4b8a6"}
order: 6
group: life
reviewed: 2026-12-19
title: "Photo of a letter: ask AI"
summary: Take a photo of a letter or a bill and ask AI to explain in plain words what it wants from you.
minutes: 15
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo, ai-explain]
uses: [take-photo, ask-ai]
short:
  - Take a sharp photo of the letter.
  - Press **Open chatgpt.com** below. A window about cookies? Press **Reject non-essential**. Then press the plus sign and add the photo. Reading on a computer and the photo is on your phone? Open this lesson on the phone.
  - 'Ask: “Explain this in simple words. What do I have to do, and by when?”'
  - Keep asking until it is clear. It never gets tired of questions.
  - Check dates and amounts on the paper itself. AI can misread a number.
open: https://chatgpt.com
explain:
  image: media/shared/explain/plain-words.svg
  alt: At a counter, a person hands over a long letter. A helper hands back a short yellow note with three clear lines.
  lines:
    - It is like a counter clerk who reads official letters all day.
    - 'You get plain words back: what they want, how much, by when.'
    - It reads fast and can misread a number. The paper itself counts.
steps:
  - title: Take a photo of the letter
    kind: do
    away: true
    text: |
      Put the sheet on a table, in a bright place. Hold the phone straight above the sheet.

      Photograph only the lines you need, without your name, address or ID number. Blurry? Take the photo again.

      On a computer? Open {{site.name}} on your phone as you did here, then this lesson from step 1.
    image:
      src: media/shared/ai/photo-document.svg
      alt: A phone held flat above a sheet of paper on a table. The phone's screen shows the text of the sheet. A sun shows that the place is bright.
    tip: 'To find your place on the phone, open this website there the way you opened it here. Press **Lessons** and open this lesson.'
  - title: Add the photo to your question
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Next to the text field, press the plus sign (**+**) (1), then **Photos** (2). On an iPhone: **Photo Library** (3). Choose the photo you have just taken.

      On a computer? On your phone, open this website, then this lesson.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Two phones with ChatGPT. Android, left: 1 the plus sign, 2 the second menu line, a picture. iPhone, right: 1 its plus sign, 3 the first line of its own menu, a picture.'
      marked: [+, Photos, Photo Library]
    tip: |
      In a phone's browser you can add a photo without an account. You have not taken the photo yet? Press **Camera** instead of **Photos** (iPhone: **Take Photo**), take the photo and confirm it: ✓ (iPhone: **Use Photo**).

      There is no need to send AI your passwords or card PINs.
  - title: Ask what the letter wants
    kind: do
    text: |
      In the text field, write your question (1):

      **Explain this in simple words. What do I have to do, and by when?**

      Press the button with the arrow (2) and wait for the answer.
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: the photo in the text field, the question under it (1) and the round send button with the arrow (2).'
  - title: Keep asking until it is clear
    kind: do
    text: |
      Something you did not understand? Ask again. For example:

      - What does the word “arrears” mean?
      - What happens if I do nothing?
      - Who do I have to call?
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top: your photo and question, the answer and, at the bottom, the empty text field. On the right the field is enlarged and circled.'
  - title: Check the dates and amounts
    kind: do
    text: |
      AI can misread a number. Check the date, the amount and the account number on the paper itself.

      Not sure? Call the office.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right the letter, where the same line is found with a magnifying glass.
---
Any printed letter works: a bill, an office's notice, an insurer's letter.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.

AI explains what the letter says. What to do about it is your decision.
