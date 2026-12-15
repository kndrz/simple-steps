---
id: 11-explain-document
status: published
order: 11
group: work
title: Ask AI to explain a document, a contract or a bill in simple words
summary: Pages of small print. AI tells you in plain words what it says, what you must do and what to watch for.
minutes: 15
level: advanced
ai-stage: ask
teaches: [ai-explain]
uses: [ask-ai, ai-photo]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field: https://help.openai.com/en/articles/8555545-file-uploads-faq
# - "Output may not always be accurate"; do not rely on it as the only source: https://openai.com/policies/eu-terms-of-use/
# Pictures of the AI app (steps 2-5) are wordless drawings of a generic AI app (public/media/shared/ai/).
# Real screenshots are an option: capture/manual/11-explain-document.md.
# Translating: steps 1 and 7 have an "Adapt for your country" tip (the personal number to cover; free legal advice).
short:
  - Take a photo of the document or copy its text. Cover or delete ID numbers and bank account numbers first.
  - 'Ask: "Explain this in simple words. What do I have to do, by when, and what does it cost me?"'
  - 'Then ask: "What should I watch out for before I sign?"'
  - Check amounts and dates in the document itself.
  - For a contract about a lot of money, AI does not replace a lawyer. Ask a lawyer before you sign.
explain:
  image: media/shared/explain/small-print.svg
  alt: A long page of small print stands between a person and a helper. The helper holds a magnifying glass over two lines. The person holds a pen and has not signed yet.
  lines:
    - It is like taking along someone who reads small print fast and never gets tired of it.
    - 'They go through every page and point: a fee here, a deadline there, a fine if you are late.'
    - They can point at the wrong line, or miss one. Find each clause on the paper yourself.
    - You hold the pen. For a loan or a home, take a lawyer along as well.
steps:
  - title: Cover your personal details
    text: |
      AI does not need to know who you are. It only needs the text of the document.

      Before you take the photo, lay a strip of paper over your ID number. Do the same with your bank account number and your signature.

      You are copying the text instead? Then delete these things.
    image:
      src: media/shared/ai/cover-data.svg
      alt: A document with two lines covered by dark strips.
    tip: 'Adapt for your country: name the personal number people should cover, and say where it usually stands on a document.'
  - title: Take a photo of the document
    text: |
      Open an AI app such as ChatGPT ([how to do that](lesson:05-first-ai-question)). Next to the text field, press the plus sign **+** and choose the camera.

      Photograph one page at a time, directly from above, in a bright place. All the text must fit in the picture.
    image:
      src: media/shared/ai/chat-camera.svg
      alt: The plus sign next to the text field is pressed, and a menu has opened above it. The first line of the menu, with a camera, is circled.
    tip: The document came by email? Then you can copy its text and paste it. No photo is needed.
  - title: Ask for an explanation
    text: |
      Next to the photo, write: **Explain this in simple words. What do I have to do, by when, and what does it cost me?**

      Press the send key, the arrow next to the text field.
    image:
      src: media/shared/ai/chat-photo-question.svg
      alt: The photo is added to the text field. The number 1 marks the question written under it, the number 2 the round send key with the arrow.
  - title: Ask what to watch out for
    text: |
      Then write: **What should I watch out for before I sign?**

      You can also ask more exactly: **Are there fines, extra fees or automatic renewal?**
    image:
      src: media/shared/ai/chat-ask-more.svg
      alt: An answer from AI and, at the bottom, the text field for the next question. The field is circled.
  - title: Ask about the parts you do not understand
    text: |
      You did not understand a word or a clause? Ask until it is clear. For example:

      **What does clause 5.2 mean?**

      **What does "late payment interest" mean?**
    image:
      src: media/shared/ai/chat-answer.svg
      alt: A short question at the top right and, under it, the answer from AI. The answer is circled.
  - title: Check amounts and dates in the document
    text: |
      AI can be wrong, or miss something. Ask: **In which clause does it say that?**

      Then find that clause in the document itself. Every amount and every date there must be the same.
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left an answer from AI with one line highlighted. On the right the document, where the same line is found with a magnifying glass.
  - title: For large sums, talk to a lawyer
    text: |
      AI helps you understand a document and prepare your questions. It does not answer for its mistakes. You are the one who signs.

      Before you sign a loan, a housing contract or a work contract, show it to a lawyer.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: 'Adapt for your country: say where people get free or low-cost legal advice.'
    confirm: false
---
Do not sign what you do not understand. AI helps you understand faster, but the decision is yours.
