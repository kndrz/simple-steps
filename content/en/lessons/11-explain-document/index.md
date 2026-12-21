---
id: 11-explain-document
status: published
translatedFrom: {lang: lt, source: "e64c98405d91"}
countryChecked: [step 1 tip, step 7 tip]
order: 11
group: work
title: Ask AI to explain a document, a contract or a bill in simple words
summary: Pages of small print. AI tells you in plain words what it says, what you must do and what to watch for.
minutes: 15
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-explain]
uses: [ask-ai, ai-photo]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field: https://help.openai.com/en/articles/8555545-file-uploads-faq
# - "Output may not always be accurate"; do not rely on it as the only source: https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq (read 2026-12-15).
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   "We use cookies", buttons "Reject non-essential" / "Accept all" (step 2, rule first-visit). In a phone's
#   browser the + opens a menu of three rows: "Camera", "Photos", "Files" (step 2). On a computer, signed out,
#   attaching files is greyed out until you log in: a PDF cannot be attached, so a computer reader copies the
#   document's text (step 2, in sight).
# Pictures of the AI app (steps 2-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/11-explain-document.md.
# Translating: the tips of steps 1 and 7 are country facts (country: below): the personal number to cover; free legal advice.
short:
  - First cover your name, address, ID number and any account or contract number on the paper. Copying the text? Delete them in a note first. Then take a photo, or paste the clean text into AI.
  - 'Ask: “Explain this in simple words. What do I have to do, by when, and what does it cost me?”'
  - 'Then ask: “What should I watch out for before I sign?”'
  - Check amounts and dates in the document itself.
  - For a contract about a lot of money, AI does not replace a lawyer. Ask a lawyer before you sign.
explain:
  image: media/shared/explain/small-print.svg
  alt: A long page of small print stands between a person and a helper. The helper holds a magnifying glass over two lines. The person holds a pen and has not signed yet.
  lines:
    - Like bringing along someone who reads small print fast and never tires.
    - 'They point it out: a fee here, a deadline there, a late fine.'
    - They can point wrong or miss a line. Find each point yourself.
    - The pen stays yours. For a loan or a home, bring a lawyer.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: the personal number to cover, and where it stands on a document
  step 7 tip: where people get free or low-cost legal advice
steps:
  - title: Cover your personal details
    kind: do
    covers: true
    away: none
    text: |
      Before the photo, cover your ID number, name, address, signature and every account or contract number. Paper strips are enough.

      First time? Practise on this made-up contract, with nothing to cover. Write it on a sheet: “Gym: 29.00 a month. Renews by itself each year.”
    image:
      src: media/shared/ai/cover-data.svg
      alt: A document with two lines covered by dark strips.
    tip: 'Most important: cover your ID number, for example your national ID or social security number. It usually stands next to your name.'
  - title: Take a photo of the document
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      A paper document? Press **+** (1), then **Camera** (2). At a computer? Continue this lesson on your phone.

      In an email or a file? Paste the text you cleaned in a note into the field.
    image:
      src: media/shared/chatgpt/phone-plus-camera.svg
      alt: 'A phone with ChatGPT in its browser, chatgpt.com at the top. On the right, the bottom of the screen enlarged: 1 is the plus sign by the text field, 2 is the first line of its menu, with a camera.'
      marked: ['+', Camera]
    tip: |
      One photo for each page: press **+** and **Camera** again. Photograph from above, in good light. If your phone asks to use the camera, allow it. For free you can add only a few photos a day.

      On a computer: select the document's text with the mouse and press Ctrl and C. Paste it into Notepad (on a Mac, Notes) with Ctrl and V and delete your name and numbers. Then press Ctrl and A, and Ctrl and C. In the field, press Ctrl and V. Photograph a paper document with your phone and continue this lesson there. The document came by email on your phone? Clean its text in a note the same way, then paste it into the field. You can also use another AI app ([how to open it](lesson:05-first-ai-question)).
  - title: Ask for an explanation
    kind: do
    text: |
      In the text field, under the photo or the pasted text, write your question (1): **Explain this in simple words. What do I have to do, by when, and what does it cost me?**

      On a computer, Shift and Enter make a new line.

      Press the send button (2), the arrow next to the text field.
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: the photo in the text field, the question under it (1) and the round send button with the arrow (2).'
  - title: Ask what to watch out for
    kind: do
    text: |
      When AI has answered, write in the text field and send: **What should I watch out for before I sign?**

      You can also ask more exactly: **Are there fines or extra fees? Does it renew by itself?**
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top: your photo and question, the answer and, at the bottom, the empty text field. On the right the field is enlarged and circled.'
  - title: Ask about the parts you do not understand
    kind: do
    text: |
      Read the answer. You did not understand a word or a point? Ask until it is clear. For example:

      **What does point 5.2 mean?**

      **What does “late payment interest” mean?**
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: ChatGPT on a phone, chatgpt.com at the top. Your question is at the top right and, under it, the answer. On the right the answer is enlarged and circled.
  - title: Check amounts and dates in the document
    kind: do
    text: |
      AI can be wrong, or miss something. Ask: **In which points are these amounts and dates?**

      Then find those points in the document itself. Every amount and date in the document must be the same as in the AI's answer.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right the document, where the same line is found with a magnifying glass.
  - title: For large sums, talk to a lawyer
    kind: read
    text: |
      AI helps you understand a document and prepare your questions. It is not responsible for its mistakes. You are the one who signs.

      Before you sign a loan, a housing contract or a work contract, show it to a lawyer.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: Free or low-cost legal advice is often offered by your town or city council and by legal aid offices. Ask at your town hall.
---
Do not sign what you do not understand. AI helps you understand faster, but the decision is yours.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
