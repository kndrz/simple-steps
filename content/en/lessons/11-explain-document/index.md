---
id: 11-explain-document
status: published
translatedFrom: {lang: lt, source: "23a46d856e52", practice: "61181ef9f78d"}
countryChecked: [step 6 tip]
order: 11
group: work
reviewed: 2026-12-20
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
#   "We use cookies", buttons "Reject non-essential" / "Accept all" (step 1, rule first-visit). In a phone's
#   browser the + opens a menu of three rows: "Camera", "Photos", "Files" (step 1). On a computer, signed out,
#   attaching files is greyed out until you log in: a PDF cannot be attached, so a computer reader copies the
#   document's text (step 1, in sight).
# Pictures of the AI app (steps 1-4) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/11-explain-document.md.
# Translating: the tip of step 6 is a country fact (country: below): free legal advice.
short:
  - Take a photo of the document, or paste its text into AI.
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
  step 6 tip: where people get free or low-cost legal advice
steps:
  - title: Take a photo of the document
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Paper? Press **+** (1), **Camera** (2); iPhone: **Take Photo** (3). At a computer? Open this lesson on your phone.

      Text on a screen? Copy it. Phone: hold a finger in the field, **Paste**. Computer: click in the field, Ctrl and V (Mac: Cmd and V).
    image:
      src: media/shared/chatgpt/phone-plus-camera.svg
      alt: 'Two phones with ChatGPT, chatgpt.com at the top. Left: 1 is the plus sign by the text field, 2 the first line of its menu, a camera. Right, the iPhone menu: 3 is its second line, a camera.'
      marked: ['+', Camera, Take Photo]
      unmarked: {Paste: later}
    tip: |
      One photo for each page: press **+** and **Camera** again. Photograph from above, in good light. If your phone asks to use the camera, allow it. For free you can add only a few photos a day.

      On a computer: select the text with the mouse and press Ctrl and C. On a Mac: Cmd instead of Ctrl.

      A PDF? Open it, select its text and copy it, or take a photo of the screen with your phone.

      There is no need to send AI your passwords or card PINs.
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

      Then find those points in the document itself and compare.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right the document, where the same line is found with a magnifying glass.
  - title: For large sums, talk to a lawyer
    kind: read
    text: |
      AI helps you understand a document and prepare your questions. You are the one who signs.

      Before you sign a loan or a housing contract, show it to a lawyer.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: Free or low-cost legal advice is often offered by your town or city council and by legal aid offices. Ask at your town hall.
---
Do not sign what you do not understand. AI helps you understand faster, but the decision is yours.

The app in the pictures is ChatGPT in a phone's browser, drawn without its words. Other AI apps have the same buttons in much the same places.
