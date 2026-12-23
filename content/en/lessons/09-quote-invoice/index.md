---
id: 09-quote-invoice
status: published
translatedFrom: {lang: lt, source: "3dc304434dc3", practice: "df21fa564264"}
countryChecked: [short 5, step 8 tip]
order: 9
group: work
reviewed: 2026-12-19
title: Write a price quote or invoice text for a client with AI
summary: You know the job and the price. AI turns your notes into a clear text a client can read.
minutes: 15
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   "We use cookies", buttons "Reject non-essential" / "Accept all" (step 1, rule first-visit). On a computer
#   Enter sends at once, Shift and Enter make a new line (step 1, in sight: the notes are typed line by line).
# Pictures of the AI app (steps 1, 2, 4, 5) are drawings of ChatGPT on a computer (public/media/shared/chatgpt/).
# Real screenshots are an option: capture/manual/09-quote-invoice.md.
# Translating: the example in step 1 has no currency; add yours. The tip of the last step is a country fact (country: below).
short:
  - 'Press **Open chatgpt.com** below. Cookie window? **Reject non-essential**. Then tell AI the job in your own words: what you will do, the materials, the hours, the price.'
  - 'Ask: “Write a short, clear price quote for a client.”'
  - Check every number yourself. AI does not know your prices, and it can make mistakes in sums.
  - Copy the text into an email or a message and send it in your own name.
  - Invoices have rules in every country. AI writes the words; ask your accountant or the tax office what an invoice must contain.
open: https://chatgpt.com
explain:
  image: media/shared/explain/clean-copy.svg
  alt: In a workshop, a person has put a scrap of paper with scribbled notes on the bench. A helper hands back a clean page. Three of its lines have a green tick, one has a red cross.
  lines:
    - 'You bring your scribbled notes: job, materials, days, price.'
    - AI is the office help who turns them into a clean page.
    - It does not know your prices. A wrong number looks just as clear.
    - So you check every number before the page leaves the workshop.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 8 tip: 'who answers questions about invoices: the tax office and its phone number'
steps:
  - title: Tell AI about the job
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Write your notes: the work, materials, time, price and when you can start. For example: **Bathroom tiles, 12 square metres, for 960, 4 days.**

      Do not send it yet. On a computer, Shift and Enter together make a new line.
    image:
      src: media/shared/chatgpt/type.svg
      alt: The ChatGPT page, chatgpt.com in the address bar. Several lines of notes in the grown text field, which is circled. The microphone sign is at its bottom right, next to the round send button.
    tip: |
      It does not have to be well written. A longer example: “Bathroom repair: remove the old tiles, lay 12 square metres of new ones. Work: 960, 4 days. The client buys the tiles. I can start on 3 March.”

      Typing is hard? Press the microphone sign and say it all aloud.
  - title: Ask for a price quote
    kind: do
    text: |
      In the same field, under your notes, add: **Write a short, clear price quote for a client.**

      Press the send button, the arrow next to the text field. After a few seconds AI writes the text.
    image:
      src: media/shared/chatgpt/send.svg
      alt: The ChatGPT page with text typed in the text field. At the right end of the field, the round send button with the arrow is circled.
  - title: Check every number
    kind: do
    text: |
      Compare the text with your notes. Are the amounts and dates the same?

      AI can make mistakes in sums. It can also add things you did not say: a guarantee, a discount or a deadline.

      Found a mistake? Write the fix and send it, for example: **I did not promise a guarantee, remove it.**
    image:
      src: media/shared/ai/check-source.svg
      alt: On the left the text written by AI with one line highlighted. On the right your notes, where the same line is checked with a magnifying glass.
  - title: Ask for changes
    kind: do
    text: |
      You can change the text as many times as you need. Write a short request (1):

      **Shorter.**

      **Add that the price is valid for 14 days.**

      **Write it more simply, without official words.**

      Press the arrow (2). AI writes a new, changed text.
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: The ChatGPT page with the text written by ChatGPT. In the text field under it, 1 marks a short request typed in, not sent yet, and 2 the round button with the arrow.
  - title: Copy the text
    kind: do
    text: |
      Happy with the text? Under AI's answer, press the two sheets. The text is now copied.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: ChatGPT at chatgpt.com. Under ChatGPT's answer, the first of the small signs, two sheets, is circled.
  - title: Paste it and send it in your own name
    kind: do
    away: true
    only: [android, iphone]
    text: |
      In your email or message, hold a finger in the text box, then **Paste**. Delete AI's lines around it, like “Here is…”.

      Fill in the client's name and anything in [square brackets]. Then send it. No client yet? Press **I did it, next**.
    image:
      src: media/shared/phone/paste.svg
      alt: 'A messaging app on a phone. A finger is held in the empty text field at the bottom. Enlarged on the right: in the small dark menu above the finger, the first choice, to paste, is circled.'
      marked: [Paste]
    tip: 'AI''s lines: “Here is the quote” at the top, “If you like, I can…” at the bottom. The client does not need them.'
  - title: Paste it and send it in your own name
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: |
      You copied it with the two sheets (1). In your email or message, click in the text box (2), then Ctrl and V (Mac: Cmd and V). Delete AI's lines around it, like “Here is…”.

      Fill in the client's name and anything in [square brackets]. Then send it. No client yet? Press **I did it, next**.
    image:
      src: media/shared/chatgpt/copy-paste.svg
      alt: Left, chatgpt.com. Under ChatGPT's answer the two sheets are ringed (1). An arrow leads right, to a new email at mail.google.com. Its text box is ringed (2).
    tip: 'AI''s lines: “Here is the quote” at the top, “If you like, I can…” at the bottom. The client does not need them.'
  - title: An invoice needs more than good text
    kind: read
    text: |
      You can also ask AI to write the text of an invoice. But an invoice has things it must contain, and they depend on how your work is registered.

      Ask your accountant or the tax office what your invoice must contain.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: Questions about invoices and taxes? Ask an accountant or the tax office. The tax office's phone number is on its official website.
---
You calculate the price. AI only turns your notes into a clear text.

The app in the pictures is ChatGPT on a computer, drawn without its words. On a phone the buttons are the same. Other AI apps have the same buttons too, in much the same places.
