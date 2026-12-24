---
id: 12-scam-check
status: published
translatedFrom: {lang: lt, source: "912a6f64623b", practice: "220c76b97ffd"}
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
  - 'Press **Open chatgpt.com** below. Paste the message or a screenshot of it and ask: “Is this a scam?”'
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
    text: Here is what AI said about a strange message.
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
      At the start, AI says if it is a scam, and why.
    there:
      android: There, hold your finger on the box, press **Paste**, then the arrow.
      iphone: There, hold your finger on the box, press **Paste**, then the arrow.
      computer: There, click the box, press Ctrl and V, then Enter.
    prompt: |
      I got this message. Is it a scam?
      “Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then Ctrl and V (on a Mac, Cmd and V).'
  - title: Now, a message of yours
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find a strange message and take a screenshot of it. Do not send codes or passwords.
    prompt: Is this a scam? What looks suspicious here, and what should I do?
    there:
      android: There, press **+** and **Photos**, choose the screenshot, paste the question, then the arrow.
      iphone: There, press **+**, then **Photo Library** and the screenshot. Paste the question, then the arrow.
      computer: There, paste the screenshot first (Ctrl and V). Then copy the question, paste it, Enter.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. At the bottom the plus sign is ringed; in the menu open above it, the second line, with a picture, is ringed.'
      marked: [+, Photos]
    tip: Never taken a screenshot? The lesson “Stuck on a screen? Show it to AI” shows how. A suspicious call? Just describe it to AI in your own words.
  - title: Does it ask for money? Call them yourself
    kind: read
    text: |
      AI is sometimes wrong. Before you pay, call the bank or the company. Find the number on your card or on the official website, not in the message.

      Already paid or told someone a code? Call your bank right away.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a bank card with the bank's phone number ringed. An arrow points to a phone that dials that number.
    tip: Report a fake message or website to your national cyber security centre, if your country has one. Lost money? Call the police or report it on the police website.
---
AI is a second opinion in a minute. The decision is still yours.
