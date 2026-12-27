---
# Lesson: the learner compares two offers with AI, checks the numbers and asks the seller what is missing. Not learner text.
# Why: phone plans, repairs and insurance are written differently by every seller. AI sorts them; the person checks the
#   numbers and decides. In lesson 11 AI explains one contract; here two offers are compared.
# Sources (opened and read 2026-12-26):
# - Compare more than the price: New Zealand's Consumer Protection on phone plans says to compare plans from different
#   providers, "Find out about other charges and fees" and "Check for early termination fees"
#   (https://www.consumerprotection.govt.nz/help-product-service/phone-mobile-and-internet/choosing-a-provider-and-plan).
# - An answer in writing, the price of parts: "ask for a detailed quote or estimate in writing so you have evidence if
#   anything goes wrong"; a quote should show "any other costs, eg materials"
#   (https://www.consumerprotection.govt.nz/general-help/guide-to-buying-smart/quotes-and-estimates).
# - What to ask (step 5's tip): the Lithuanian communications regulator names the price with and without the discount, the
#   minimum term and what happens if you leave earlier
#   (https://rrt.lt/naujienos/rrt-ka-butina-zinoti-sudarant-sutarti-telefonu).
# - AI makes mistakes: "it can produce incorrect or misleading outputs", "The model may express high confidence even in
#   incorrect answers" (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth); its answer is no sole
#   source (https://openai.com/policies/eu-terms-of-use/).
# - No names or numbers: "Please don't share any sensitive information in your conversations", "we may use your content to
#   train our models" (https://help.openai.com/en/articles/6783457-what-is-chatgpt).
# - No account: "ChatGPT can be used without an account in supported countries, including in Europe and the UK"; some users
#   may be asked to sign in (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# The offers and the chat in step 1 are made up by us, not an AI answer; the steps say so. Nobody asked ChatGPT.
# Numbers: A is 3 × 8 + 9 × 18 = 24 + 162 = 186; B is 12 × 13 + 10 = 156 + 10 = 166. A is cheaper for the first 3 months, B
#   over a year. Missing on purpose: A's contract length, B's amount of data. Change the offers, and change step 3 too.
# A list, not a table: a wide table reads badly on a phone.
# Pictures: wordless drawings shared by every language, media/shared/chatgpt/: offers-ask-*.svg (AI's list, a question in
#   the box), offers-own-*.svg (the request in grey, two offers under it ringed), offers-missing-*.svg (a list: 1 the numbers,
#   2 a grey space with no number; the numbers are made up). Step 2's drawings are lesson 5's.
# Translating: add your currency to the prices. Keep the numbers, or work out the totals again in step 3, its tip and
#   practice.yaml.
id: 225-compare-offers-ai
status: published
unverified: "nobody sent these requests to ChatGPT: not seen on a real screen: whether AI writes a list and no table, writes “not stated”, recommends nothing and works out the 12-month cost correctly"
translatedFrom: {lang: lt, source: "d7c2561b6184", practice: "90cc51329f72"}
order: 494
group: talk
reviewed: 2026-12-26
title: Compare two offers with AI
summary: Two phone plans or repair quotes, each written differently? AI shows how they differ and what is missing. You decide.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-compare]
uses: [copy-paste, ask-ai]
skills: {ai-compare: Compare two offers with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Compare two offers. Use only their text. Where something is missing, write ‘not stated’. Do not recommend one.”'
  - Under the request, write both offers, without names, addresses, contract or account numbers.
  - Ask what each would cost over 12 months. Check the numbers yourself, AI can be wrong.
  - Ask the seller about anything missing. The choice is yours.
open: https://chatgpt.com
steps:
  - title: 'See it: which repair is cheaper?'
    kind: read
    text: We made up this chat, and AI may answer differently. Which one is cheaper is not clear yet. A does not say what the parts cost, so ask the repairer.
    example:
      app: An example we made up
      turns:
        - me: 'Compare. A: washing machine repair 60, parts extra. B: washing machine repair 90 with parts, 6-month guarantee.'
        - ai: |
            - Price: A 60, B 90.
            - Parts: A **price not stated**, B included.
            - Guarantee: A **not stated**, B 6 months.
  - title: Try it with our offers
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will compare two phone plans we made up. A is cheaper at first. And over a year?
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      Compare two offers. Use only their text. Where something is missing, write “not stated”. Do not recommend one. Write a short list, not a table: price, length, what is included, how they differ.
      Plan A: 8 a month for the first 3 months, then 18 a month. Connection is free. 20 GB of data.
      Plan B: 13 a month. Connection costs 10, paid once. Data is included. The contract is for 12 months.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. It asks you to sign in? A free account is enough.
  - title: Try it with our offers
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will compare two phone plans we made up. A is cheaper at first. And over a year?
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: |
      Compare two offers. Use only their text. Where something is missing, write “not stated”. Do not recommend one. Write a short list, not a table: price, length, what is included, how they differ.
      Plan A: 8 a month for the first 3 months, then 18 a month. Connection is free. 20 GB of data.
      Plan B: 13 a month. Connection costs 10, paid once. Data is included. The contract is for 12 months.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. It asks you to sign in? A free account is enough.
  - title: Ask what a year would cost
    kind: do
    only: [android, iphone]
    text: |
      In the box (1), write: “What would each cost over 12 months? Show the calculation.” Press the arrow (2).

      It should be 186 for A and 166 for B. Compare the other numbers with the offers in your message.
    image:
      src: media/shared/chatgpt/offers-ask-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right: the answer as a list, and under it 1 is a question typed in the box, 2 the round button with the arrow.'
    tip: 'A: 3 × 8 + 9 × 18 = 186. B: 12 × 13 + 10 = 166. AI got something else? Point out the mistake to it. “Not stated” belongs beside the length of A and the amount of data in B.'
  - title: Ask what a year would cost
    kind: do
    only: [windows, mac, chromebook]
    text: |
      In the box (1), write: “What would each cost over 12 months? Show the calculation.” Press the arrow (2).

      It should be 186 for A and 166 for B. Compare the other numbers with the offers in your message.
    image:
      src: media/shared/chatgpt/offers-ask-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The answer is a list. Under it, 1 is a question typed in the box, 2 the round button with the arrow.'
    tip: 'A: 3 × 8 + 9 × 18 = 186. B: 12 × 13 + 10 = 166. AI got something else? Point out the mistake to it. “Not stated” belongs beside the length of A and the amount of data in B.'
  - title: Now, your own offers
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give ChatGPT names, addresses, contract numbers or account numbers.
    there: There, paste the request, write both offers under it, then press the arrow.
    prompt: 'Compare two offers. Use only their text. Where something is missing, write “not stated”. Do not recommend one. Write a short list, not a table: price, length, what is included, how they differ. The offers:'
    image:
      src: media/shared/chatgpt/offers-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the two offers you wrote, ringed.'
    tip: A long offer? The prices, the length and what is included are enough. No two offers? Copy out two plans from adverts or websites. Paying every month? Ask again what each would cost over 12 months.
  - title: Now, your own offers
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give ChatGPT names, addresses, contract numbers or account numbers.
    there: There, paste the request, write both offers under it, then press Enter.
    prompt: 'Compare two offers. Use only their text. Where something is missing, write “not stated”. Do not recommend one. Write a short list, not a table: price, length, what is included, how they differ. The offers:'
    image:
      src: media/shared/chatgpt/offers-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the two offers you wrote, ringed.'
    tip: A long offer? The prices, the length and what is included are enough. No two offers? Copy out two plans from adverts or websites. Paying every month? Ask again what each would cost over 12 months.
  - title: Check, then ask the seller
    kind: do
    only: [android, iphone]
    text: |
      Find every number (1) in your own offers. Where it says “not stated” (2), ask the seller, and ask for the answer in writing.

      AI only sorts. You decide which one to take.
    image:
      src: media/shared/chatgpt/offers-missing-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. Enlarged on the right, the answer as a list: 1 rings the numbers of both offers, 2 a grey space where the second offer has no number.'
    tip: 'More to ask: What will it cost when the discount ends? How long am I tied in? What happens if I leave early?'
  - title: Check, then ask the seller
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Find every number (1) in your own offers. Where it says “not stated” (2), ask the seller, and ask for the answer in writing.

      AI only sorts. You decide which one to take.
    image:
      src: media/shared/chatgpt/offers-missing-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The answer is a list: 1 rings the numbers of both offers, 2 a grey space where the second offer has no number.'
    tip: 'More to ask: What will it cost when the discount ends? How long am I tied in? What happens if I leave early?'
---
Two offers are easier to compare when they are written the same way. AI does that part.

A lower price in the first month does not mean you pay less over a year. Check the numbers, ask about what is missing, and choose for yourself.
