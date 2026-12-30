---
id: 11-explain-document
status: published
translatedFrom: {lang: lt, source: "b394e5d0410a", practice: "5efbee6beaaa"}
countryChecked: [step 3 tip]
order: 11
group: work
reviewed: 2026-12-24
title: Before you sign a contract, ask AI
summary: In a minute, AI shows which parts of a contract to look at. Find each one in the contract itself.
minutes: 5
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-explain]
uses: [copy-paste, ask-ai, ai-photo]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field: https://help.openai.com/en/articles/8555545-file-uploads-faq
# - "Output may not always be accurate"; do not rely on it as the only source: https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq (read 2026-12-15).
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - Read live again 2026-12-24 on the source language's page (Chromium set up as a phone, 360 x 640, not a real
#   phone): the + opens three rows, Camera, Photos, Files; its photo input takes several pictures at once
#   (multiple), so step 3 says "choose the photos". Without an account only a few pictures a day pass (step 3 tip).
# - Asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640: step 2's prompt,
#   word for word. Step 1 shows the answer, translated and shortened to its two points and one example each (it
#   went on with what to ask, what to negotiate, a ready clause to propose and a question about the kind of
#   contract).
# - 2026-12-24, rewritten (See, Do, Your own, Test): 7 entries (a step per device), now 3 steps for every device.
#   Step 2 is lesson 12's paste Do block, step 3 lesson 12's photo Do block (the photo is taken first, lesson 24).
#   A computer reader with a paper contract does step 3 with a phone; "Stuck?" helps.
# - 2026-12-28, after a walk as a newcomer: line 3 of step 3 left out choosing the photos; it is now lesson 40's line
#   (paste the question, +, Photos, the photos, the arrow). Step 2's tip is the learner's own device's (it explained
#   both devices on each). The computer's line 3 is under 90 characters; where the file is, is in its tip.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
# Translating: translate the clauses and ChatGPT's answer in step 1 as they are, and the clauses in step 2's prompt
#   the same way. The tip of step 3 is a country fact (country: below): free legal advice.
short:
  - Press **Open chatgpt.com** below. There, paste the contract's text, or add photos of it with **+**, without names and ID numbers.
  - 'Ask: “What should I look out for before I sign? Give the numbers of the clauses.”'
  - Find each clause AI names in the contract, and read it yourself.
  - For a loan or a home contract, ask a lawyer too.
open: https://chatgpt.com
explain:
  image: media/shared/explain/small-print.svg
  alt: A long page of small print stands between a person and a helper. The helper holds a magnifying glass over two lines. The person holds a pen and has not signed yet.
  lines:
    - It is like bringing along someone who reads small print fast and never tires.
    - 'They point it out: a fee here, a deadline there, a late fine.'
    - They can point to the wrong line or miss one. Find each clause yourself.
    - The pen stays yours. For a loan or a home, bring a lawyer.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: where people get free or low-cost legal advice
steps:
  - title: 'See it: two clauses of a contract'
    kind: read
    text: AI named both clauses worth a look, with their numbers. It sees only what you send.
    example:
      app: ChatGPT
      got:
        from: Contract
        text: |
          4.2. The contract is made for 24 months. A customer who ends it early pays the fee for the remaining months.\
          4.3. When the term ends, the contract is extended for 12 months unless the customer gives written notice 30 days before.
      turns:
        - me: What should I look out for before I sign?
        - ai: |
            Before you sign, I would look closely at these two clauses.

            1. **Clause 4.2, a 24-month commitment.** If you want to end the contract after 6 months, you may have to pay for the remaining 18 months.
            2. **Clause 4.3, automatic extension.** If you forget to give notice 30 days before, the commitment goes on for another 12 months.
  - title: Try it yourself
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT names the clauses to look at, and says why.
    prompt: |
      What should I look out for before I sign?
      “4.2. The contract is made for 24 months. A customer who ends it early pays the fee for the remaining months.
      4.3. When the term ends, the contract is extended for 12 months unless the customer gives written notice 30 days before.”
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again.
  - title: Try it yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT names the clauses to look at, and says why.
    prompt: |
      What should I look out for before I sign?
      “4.2. The contract is made for 24 months. A customer who ends it early pays the fee for the remaining months.
      4.3. When the term ends, the contract is extended for 12 months unless the customer gives written notice 30 days before.”
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of notes in the grown text field, which is circled. The microphone sign is at its bottom right, next to the round send button.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again, hold down Ctrl (on a Mac, Cmd) and press V.
  - title: Show your own contract
    kind: do
    sensitive: true
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Take a photo of just the part you want to understand, without names or ID numbers.
    prompt: What should I look out for before I sign? Give the numbers of the clauses.
    there: There, paste the question, press **+** (1), **Photos** (2), the photos, then the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: Find each clause AI names on the paper, and read the other pages yourself. ChatGPT says you have reached a limit? Try again tomorrow, or log in. For a loan or a home contract, ask a lawyer too. Free or low-cost legal advice is often offered by your town or city council and by legal aid offices.
  - title: Show your own contract
    kind: do
    sensitive: true
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Take a photo of just the part you want to understand, without names or ID numbers.
    prompt: What should I look out for before I sign? Give the numbers of the clauses.
    there: There, paste the question, press **+** (1), **Photo Library** (2), the photos, then the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: Find each clause AI names on the paper, and read the other pages yourself. ChatGPT says you have reached a limit? Try again tomorrow, or log in. For a loan or a home contract, ask a lawyer too. Free or low-cost legal advice is often offered by your town or city council and by legal aid offices.
  - title: Show your own contract
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Add the contract file. Does it have your ID number in it? Paste only the clauses instead.
    prompt: What should I look out for before I sign? Give the numbers of the clauses.
    there: There, press the plus, choose the file, paste the question and press Enter.
    image:
      src: media/shared/chatgpt/paste-picture.svg
      alt: 'ChatGPT in a browser window, chatgpt.com at the top. The text box is circled: an added file in it, the plus at the bottom left.'
    tip: A paper contract? Do this step on your phone. The file is usually in the **Downloads** folder. ChatGPT says you have reached a limit? Try again tomorrow, or log in. For a loan or a home contract, ask a lawyer too. Free or low-cost legal advice is often offered by your town or city council and by legal aid offices.
---
Do not sign what you do not understand. AI helps you understand faster, but the decision is yours.
