---
# Facts checked 2026-12-14 (not learner text):
# - Sending a photo while logged out of ChatGPT is not confirmed by OpenAI
#   (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account), so step 3
#   says the app may ask to log in.
# - Every picture is a wordless drawing (public/media/shared/ai/); real pictures are an option: capture/manual/06-letter-photo.md.
# Translators: the tip of step 6 is a country fact. Replace the sentence in brackets with where people
# in your country report a scam (police, national cyber security centre) and the phone number.
# Country: step 6 tip (the sentence in brackets is a placeholder: say where to report a scam in your country).
id: 06-letter-photo
status: published
order: 6
group: life
title: "Photo of a letter: ask AI"
summary: Take a photo of a letter or a bill and ask AI to explain in plain words what it wants from you.
minutes: 15
level: advanced
ai-stage: ask
teaches: [ai-photo, ai-explain]
uses: [ask-ai]
short:
  - Cover your ID number and your bank account number, then take a sharp photo of the letter.
  - 'Send the photo to AI and ask: "Explain this in simple words. What do I have to do, and by when?"'
  - Keep asking until it is clear. It never gets tired of questions.
  - Check dates and amounts on the paper itself. AI can misread a number.
explain:
  image: media/shared/explain/plain-words.svg
  alt: A person has put a long letter on a counter, with one line covered. A helper in front of shelves full of papers hands back a short note with three clear lines.
  lines:
    - It is like handing a letter to someone at a counter who reads official language all day.
    - 'You get it back in plain words: what they want from you, how much, and by when.'
    - The helper needs no ID number for that, so you cover it first.
    - The helper reads fast and can misread a number. What counts is what the paper itself says.
steps:
  - title: Cover your personal details
    text: |
      Before you take the photo, cover what AI does not need to know. That is your ID number, your bank account number and your card number.

      A slip of paper on top of those lines is enough.
    image:
      src: media/shared/ai/cover-data.svg
      alt: A letter with two lines covered by dark strips.
    warning: Never send your ID number or card number to anyone you do not know, neither a person nor a program.
  - title: Take a photo of the letter
    text: |
      Put the sheet on a table, in a bright place. Hold the phone straight above the sheet.

      The whole sheet must fit in the photo, and the letters must be sharp. Not sharp? Take the photo again.
    image:
      src: media/shared/ai/photo-document.svg
      alt: A phone held flat above a sheet of paper on a table. The whole sheet fits on the phone's screen. A sun shows that the place is bright.
  - title: Add the photo to your question
    text: |
      Open the AI app, as in [the first question lesson](lesson:05-first-ai-question). Next to the text field, press the plus sign (**+**).

      Choose the photo you have just taken.
    image:
      src: media/shared/ai/chat-plus.svg
      alt: The text field of the AI app. The plus sign at its left end is circled.
    tip: To send a photo, the app may ask you to log in. For that you need [an email address](lesson:01-email).
  - title: Ask what it wants from you
    text: |
      In the text field, write:

      **Explain this in simple words. What do I have to do, and by when?**

      Press the button with the arrow and wait for the answer.
    image:
      src: media/shared/ai/chat-photo-question.svg
      alt: The photo is added to the text field. The number 1 marks the question written under it, the number 2 the round button with the arrow.
  - title: Keep asking until it is clear
    text: |
      Something you did not understand? Ask again. For example:

      - What does the word "arrears" mean?
      - What happens if I do nothing?
      - Who do I have to call?
    image:
      src: media/shared/ai/chat-ask-more.svg
      alt: An answer from AI and, at the bottom, the text field for one more question. The field is circled.
    tip: AI never gets tired of questions. Ask as many times as you need.
  - title: Check the dates and amounts
    text: |
      AI can misread a number. Always compare the date, the amount and the account number with the paper itself.

      Not sure? Call the office that sent the letter and ask.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right the letter, where the same line is found with a magnifying glass.
    tip: 'A letter that pushes you to pay fast, or asks for codes, can be a scam. (Adapt for your country: say here where to report a scam and give the phone number.)'
---
Any printed letter works: a bill, a notice from an office, a letter from an insurer or a bank.

AI explains what the letter says. What to do about it is your decision.
