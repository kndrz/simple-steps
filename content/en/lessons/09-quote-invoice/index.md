---
id: 09-quote-invoice
status: published
translatedFrom: {lang: lt, source: "2c9745806afe", practice: "ca20bd4212c9"}
countryChecked: [step 3 tip]
order: 9
group: work
reviewed: 2026-12-24
title: A price quote from your notes
summary: You know the job and the price. In a minute, AI turns your notes into a clear quote for a client.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked (not learner text):
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - Step 2's prompt asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640
#   (Chromium set up as a phone, not a real phone), word for word. ChatGPT wrote a heading, the five facts as a
#   list, a line saying the price covers the tiling, and "I look forward to your confirmation!": it promised nothing
#   new. So step 1's added sentence (a guarantee) is made up, and that answer stands under "AI app", never under a
#   product's name (builder rule 6). Its words follow ChatGPT's answer and closing line.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 8 entries (the last step written per device), now 3 steps for
#   every device: read, do, do. Step 2 is lesson 12's paste Do block; step 3 goes on in the same chat. Copying and
#   sending are taught in lessons 25 and 07; the invoice step is one line in step 3's tip.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
# Translating: the prices have no currency; add yours. The tip of step 3 is a country fact (country: below).
short:
  - Press **Open chatgpt.com** below. No account needed.
  - 'Write your notes: what you will do, how much, when, and the price. Add: “Write a short, clear price quote for a client.”'
  - Compare every number with your notes. Delete anything you did not promise.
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
  step 3 tip: 'who answers questions about invoices: the tax office and its phone number'
steps:
  - title: 'See it: from notes to a quote'
    kind: read
    text: 'The sentence in bold was not in the notes: AI added it. Delete anything like that.'
    example:
      app: AI app
      turns:
        - me: Bathroom tiles, 12 sq m. Work 960, 4 days. Client buys the tiles. Start on 3 March. Write a short, clear price quote for a client.
        - ai: |
            Price quote: bathroom tiling

            - Area: 12 sq m.
            - Price of the work: 960.
            - Time: 4 days.
            - The client buys the tiles.
            - Start: 3 March.

            **I give a 2-year guarantee on the work.**

            I look forward to your confirmation!
  - title: Try the same
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Compare ChatGPT's answer with the notes: did it add anything?
    prompt: |
      Bathroom tiles, 12 sq m. Work 960, 4 days. Client buys the tiles. Start on 3 March.
      Write a short, clear price quote for a client.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then Ctrl and V (on a Mac, Cmd and V).'
  - title: Now, a quote of yours
    kind: do
    text: |
      In the same chat, write (1) what you will do, how much, when, and the price. Press the arrow (2). Compare every number with your notes.
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: under the first answer, 1 marks a request typed in the box and not sent yet, 2 the round button with the arrow.'
      marked: [arrow]
    tip: What must an invoice contain? Your accountant or the tax office can tell you.
---
You work out the price. AI turns your notes into a clear text.

Check every number: AI can make a mistake, or add something you did not promise.
