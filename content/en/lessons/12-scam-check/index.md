---
id: 12-scam-check
status: published
translatedFrom: {lang: lt, source: "9617ca2ead8b", practice: "1f404e380aa3"}
countryChecked: [step 4 tip]
order: 12
group: safe
reviewed: 2026-12-23
title: 'Is it a scam? Ask AI'
summary: A strange message, email or call? AI tells you in a minute what looks suspicious.
minutes: 5
recipe: stay-safe
level: confident
ai-stage: check
teaches: [ai-second-opinion]
uses: [copy-paste, ask-ai, spot-scam]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 3, rule first-visit).
# Pictures of the AI app are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/).
short:
  - Got a strange message? Press nothing in it.
  - 'Open ChatGPT, paste the message or a screenshot of it and ask: “Is this a scam?”'
  - 'Does it ask for money? Call your bank or the company yourself before you pay.'
open: https://chatgpt.com
explain:
  image: media/shared/explain/second-opinion.svg
  alt: A stranger in a cap waits outside a door and is seen through its window. Inside, a person with a question shows a note to a helper before opening.
  lines:
    - A money story at the door? First show the note to a neighbour.
    - 'The neighbour knows the signs: hurry, a strange link, a request to pay.'
    - The neighbour cannot see who is really outside, and is sometimes wrong.
    - So when it is about money, you still call the bank yourself.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 4 tip: where to report a fake message or website, and the police
steps:
  - title: See how AI spots a scam
    kind: read
    text: |
      A strange message came. Press nothing in it. Show it to AI and ask whether it is a scam.
    example:
      app: ChatGPT
      got:
        from: Parcel service
        text: 'Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example'
      turns:
        - me: I got this message. Is it a scam?
        - ai: |
            **It looks very much like a scam.**

            - It rushes you to pay today.
            - It asks you to pay through a link.
            - The address does not look like a real parcel service.

            Do not press the link.
  - title: Now ask it yourself
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Copy the question, open ChatGPT, paste it and send it.
    prompt: |
      I got this message. Is it a scam?
      “Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then Ctrl and V (on a Mac, Cmd and V).'
  - title: Check a message of your own
    kind: do
    text: |
      Do the same with your own message: take a screenshot and send it to AI with this question. A call you just describe.

      Nothing suspicious so far? Press **I did it, next**.
    prompt: Is this a scam? What looks suspicious here, and what should I do?
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: ChatGPT on a phone, chatgpt.com at the top. Your question at the top right, the answer under it. The answer is enlarged and ringed on the right.
    tip: Never taken a screenshot? The lesson “Stuck on a screen? Show it to AI” shows how.
  - title: Does it ask for money? Call them yourself
    kind: read
    text: |
      AI is sometimes wrong. Before you pay, call the bank or the company. Take the number from your card or the official website, not from the message.

      Already paid or told someone a code? Call your bank right away.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a bank card with the bank's phone number ringed. An arrow points to a phone that dials that number.
    tip: Report a fake message or website to your national cyber security centre, if your country has one. Lost money? Call the police or report it on the police website.
---
AI is a second opinion in a minute. The decision is still yours.
