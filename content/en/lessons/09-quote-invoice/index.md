---
id: 09-quote-invoice
status: published
translatedFrom: {lang: lt, source: "a702bf65ff31"}
countryChecked: [short 5, step 7 tip]
order: 9
group: work
reviewed: 2026-12-19
title: Write a price quote or invoice text for a client with AI
summary: You know the job and the price. AI turns your notes into a clear text a client can read.
minutes: 15
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft, copy-paste]
uses: [ask-ai]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   "We use cookies", buttons "Reject non-essential" / "Accept all" (step 2, rule first-visit). On a computer
#   Enter sends at once, Shift and Enter make a new line (step 2, in sight: the notes are typed line by line).
# Pictures of the AI app (steps 2, 3, 5, 6) are drawings of ChatGPT on a computer (public/media/shared/chatgpt/).
# Real screenshots are an option: capture/manual/09-quote-invoice.md.
# Translating: the example in step 2 has no currency; add yours. The step 7 tip is a country fact (country: below).
short:
  - 'Tell AI the job in your own words: what you will do, the materials, the hours, the price.'
  - 'Ask: “Write a short, clear price quote for a client.”'
  - Check every number yourself. AI does not know your prices, and it can make mistakes in sums.
  - Copy the text into an email or a message and send it in your own name.
  - Invoices have rules in every country. AI writes the words; ask your accountant or the tax office what an invoice must contain.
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
  step 7 tip: 'who answers questions about invoices: the tax office and its phone number'
steps:
  - title: Note down what you know
    kind: do
    away: none
    text: |
      AI does not know your work or your prices. You have to tell it everything.

      First, note down: the work, the materials, how long it takes, the price, and when you can start. Use paper or your phone.
    image:
      src: media/shared/ai/notes.svg
      alt: 'A notepad with five lines: the work, the materials, the time, the price and the date. The lines are circled.'
  - title: Tell it to AI in your own words
    kind: do
    shares: nothing-private
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**. A window about cookies? Press **Reject non-essential**.

      Write your notes, for example: **Bathroom tiles, 12 square metres, for 960, 4 days.**

      Do not send it yet. On a computer, Shift and Enter together make a new line.
    image:
      src: media/shared/chatgpt/type.svg
      alt: The ChatGPT page, chatgpt.com in the address bar. Several lines of notes in the grown text field, which is circled. The microphone sign is at its bottom right, next to the round send button.
    tip: |
      It does not have to be well written. A longer example: “Bathroom repair: remove the old tiles, lay 12 square metres of new ones. Work: 960, 4 days. The client buys the tiles. I can start on 3 March.” You add the client's details yourself when the text is ready. On a computer, Enter alone sends at once.

      Typing is hard? Press the microphone sign and say it all aloud. You can also use another AI app ([how to open it](lesson:05-first-ai-question)).
    warning: Do not write the client's name, address or phone number.
  - title: Ask for a price quote
    kind: do
    text: |
      In the same field, under your notes, add: **Write a short, clear price quote for a client.**

      Press the send button, the arrow next to the text field. After a few seconds AI writes the text.
    image:
      src: media/shared/chatgpt/send.svg
      alt: The ChatGPT page with text typed in the text field. At the right end of the field, the round send button with the arrow is circled.
    tip: On a computer, the Enter key sends at once. For a new line, press Shift and Enter together.
  - title: Check every number
    kind: do
    text: |
      Compare the text with your notes. Are the amounts, quantities and dates the same?

      AI can make mistakes in sums. It can also add things you did not say: a guarantee, a discount or a deadline.

      Found a mistake? Write what to fix, for example: **I did not promise a guarantee, remove it.**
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

      AI writes a new, changed text (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: The ChatGPT page with the text written by ChatGPT. Under it the number 1 marks a short request, and the number 2 marks the new, shorter text.
  - title: Copy it and send it in your own name
    kind: do
    away: true
    text: |
      Under the answer, press the two sheets. Go to your email or message. Hold a finger in the field and choose **Paste**. Computer: Ctrl and V (Mac: Cmd and V). Delete AI's lines before and after the text.

      Fill in the client's name and anything in [square brackets]. Read it once more and send it.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: The ChatGPT page, chatgpt.com in the address bar. Under the text written by ChatGPT, a row of small signs. The first one, two sheets, is circled.
      marked: [two sheets]
    tip: 'AI''s lines: “Here is the quote” at the top, “If you like, I can…” at the bottom. The client does not need them.'
  - title: An invoice needs more than good text
    kind: read
    text: |
      You can also ask AI to write the text of an invoice. But an invoice has things it must contain, and they depend on how your work is registered.

      Ask your accountant or the tax office what your invoice must contain. AI can be wrong about this.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: A document with a question mark. An arrow points to a person at a desk who answers the question.
    tip: Questions about invoices and taxes? Ask an accountant or the tax office. The tax office's phone number is on its official website.
---
You calculate the price. AI only turns your notes into a clear text.

The app in the pictures is ChatGPT on a computer, drawn without its words. On a phone the buttons are the same. Other AI apps have the same buttons too, in much the same places.
