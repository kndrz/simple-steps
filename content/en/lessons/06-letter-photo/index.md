---
# Facts checked 2026-12-14 (not learner text):
# - "On mobile web, you can also attach photos before signing in"
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, read 2026-12-15). The app and
#   a computer may ask to log in; the photo is on the phone, so a computer reader does steps 3 to 6 there
#   (end of step 2, in sight on step 3).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2):
#   a cookie window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 3, rule
#   first-visit). The + next to the text field opens a menu of three rows: "Camera", "Photos", "Files"
#   (no paper clip: the paper clip line is the computer's menu). "Photos" attached a photo without an account.
# - Steps 3 to 5 are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
#   the others wordless drawings (public/media/shared/ai/); real pictures are an option: capture/manual/06-letter-photo.md.
# Translating: the tip of step 6 is a country fact (country: below): say where people in your country
# report a scam (police, national cyber security centre) and the phone number.
id: 06-letter-photo
status: published
translatedFrom: {lang: lt, source: "c1183efb5c27", practice: "4716c3d892c9"}
countryChecked: [step 6 tip]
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
  - Cover your name, address, ID number and any account, contract or reference number. Then take a sharp photo of the letter.
  - 'Send the photo to AI and ask: “Explain this in simple words. What do I have to do, and by when?”'
  - Keep asking until it is clear. It never gets tired of questions.
  - Check dates and amounts on the paper itself. AI can misread a number.
explain:
  image: media/shared/explain/plain-words.svg
  alt: At a counter, a person hands over a long letter with one line covered in blue. A helper hands back a short yellow note with three clear lines.
  lines:
    - It is like a counter clerk who reads official letters all day.
    - 'You get plain words back: what they want, how much, by when.'
    - The clerk need not know who you are, so you cover your name and numbers first.
    - It reads fast and can misread a number. The paper itself counts.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 6 tip: where to report a scam, with the phone number
steps:
  - title: Cover your personal details
    kind: do
    covers: true
    away: none
    text: |
      Before the photo, cover your name, address, ID number and every account, card, contract or reference number. Slips of paper are enough.

      First time? Write this made-up letter on a sheet and use it: “Water bill. Due: 23.40. Pay by 15 April.”
    image:
      src: media/shared/ai/cover-data.svg
      alt: A letter with two lines covered by dark strips.
    tip: 'An advert or a flyer from your letterbox works for practice too: there is nothing about you in it. Never send your ID number or card number to anyone you do not know, neither a person nor a program.'
  - title: Take a photo of the letter
    kind: do
    away: true
    text: |
      Put the sheet on a table, in a bright place. Hold the phone straight above the sheet.

      The whole sheet must fit in the photo, and the letters must be sharp. Not sharp? Take the photo again.

      On a computer? On your phone, open this website, then this lesson and step 3.
    image:
      src: media/shared/ai/photo-document.svg
      alt: A phone held flat above a sheet of paper on a table. The whole sheet fits on the phone's screen. A sun shows that the place is bright.
    tip: 'The photo is on your phone, so do the next steps there. To find your place on the phone, open this website there the way you opened it here. Press **Lessons**, open this lesson and go on to step 3.'
  - title: Add the photo to your question
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Next to the text field, press the plus sign (**+**) (1), then **Photos** (2). Choose the photo you have just taken.

      On a computer? On your phone, open this website, then this lesson and step 3.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'A phone with ChatGPT in its browser, chatgpt.com at the top. On the right, the bottom of the screen enlarged: 1 is the plus sign by the text field, 2 is the second line of its menu, with a picture.'
      marked: [+, Photos]
    tip: |
      In a phone's browser you can add a photo without an account. You have not taken the photo yet? Press **Camera** instead of **Photos**.

      You can also open your own AI app, as in [the first question lesson](lesson:05-first-ai-question). The ChatGPT app may ask you to log in. For that you need [an email address](lesson:01-email).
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
    tip: AI never gets tired of questions. Ask as many times as you need.
  - title: Check the dates and amounts
    kind: do
    text: |
      AI can misread a number. Always compare the date, the amount and the bank account you must pay to with the paper itself.

      Not sure? Call the office on the number from its official website, not from the letter.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right the letter, where the same line is found with a magnifying glass.
    tip: 'A letter that pushes you to pay fast, or asks for codes, can be a scam. Report it to the police, by phone or on the police website.'
---
Practise first on the made-up letter of step 1. Then cover your details on any printed letter: a bill, an office's notice, an insurer's letter.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.

AI explains what the letter says. What to do about it is your decision.
