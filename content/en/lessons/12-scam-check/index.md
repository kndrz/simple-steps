---
id: 12-scam-check
status: published
translatedFrom: {lang: lt, source: "a1392f3d17b2", practice: "4c977fd4a8d4"}
countryChecked: [step 7 warning, step 7 tip]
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
uses: [copy-paste, ask-ai, spot-scam, screenshot]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (step 3, rule first-visit).
# - Steps 2 and 3 are written per device (beginner walk, 2026-12-24). On a computer the screenshot is on the
#   clipboard, so the question is typed, not copied: copying it would replace the screenshot.
# Pictures of the AI app are drawings of ChatGPT in a phone's and a computer's browser (public/media/shared/chatgpt/).
short:
  - Got a strange message? Press nothing in it.
  - 'Press **Open chatgpt.com** below. Paste the message or a screenshot of it and ask: “Is this a scam?”'
  - 'Does it ask for money? Call your bank or the company yourself before you pay.'
open: https://chatgpt.com
explain:
  image: media/shared/explain/second-opinion.svg
  alt: A stranger in a cap waits outside a door and is seen through its window. Inside, a person with a question shows a note to a neighbour before opening.
  lines:
    - Someone at the door asks for money with a sad story. Before you open, you ask a neighbour.
    - 'The neighbour knows the signs: hurry, a strange link, a request to pay.'
    - The neighbour cannot see who is really outside, and is sometimes wrong.
    - So when it is about money, you still call the bank yourself.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 7 warning: the police
  step 7 tip: where to report a fake message or website, and the police
steps:
  - title: See how AI spots a scam
    kind: read
    text: Someone pasted a strange message and asked AI. Here is what AI said.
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
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      First try it with the sample message. AI tells you if it is a scam, and why.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    prompt: |
      I got this message. Is it a scam?
      “Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Tap the box once, then hold your finger on it again. The arrow on the right only shows up once there is text in the box.
  - title: Now ask it yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      First try it with the sample message. AI tells you if it is a scam, and why.
    there: There, click the box, press Ctrl and V (on a Mac, Cmd and V), then the arrow.
    prompt: |
      I got this message. Is it a scam?
      “Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example”
    image:
      src: media/shared/chatgpt/send.svg
      alt: ChatGPT in a computer's browser, chatgpt.com at the top. Pasted text in the text box; at its right end the round key with an arrow is ringed.
  - title: Now, a message of yours
    kind: do
    sensitive: false
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find a strange message and take a screenshot. Do not send codes or passwords.

      No such message right now? Skip this step.
    prompt: Is this a scam? What looks suspicious here, and what should I do?
    there: There, press **+** (1), **Photos** (2) and the screenshot. Paste the question, then the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: A suspicious call? Just describe it to AI in your own words.
  - title: Now, a message of yours
    kind: do
    sensitive: false
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find a strange message and take a screenshot. Do not send codes or passwords.

      No such message right now? Skip this step.
    prompt: Is this a scam? What looks suspicious here, and what should I do?
    there: There, press **+** (1), **Photo Library** (2), the screenshot. Paste the question, then the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: A suspicious call? Just describe it to AI in your own words.
  - title: Now, a message of yours
    kind: do
    sensitive: false
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Find a strange email or message and take a screenshot. Do not send codes or passwords.

      No such message right now? Skip this step.
    there: There, paste the screenshot, type **Is this a scam?** (1), then the arrow (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text box a pasted picture, under it the question (1), and at the right edge the round send key with an arrow (2).'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: On a Mac, press Cmd instead of Ctrl. Asked to sign in? A free account will do.
  - title: Does it ask for money? Call them yourself
    kind: read
    text: |
      AI is sometimes wrong. Before you pay, call the bank or the company. Find the number on your card or on the official website, not in the message.
    warning: Already paid or told someone a code? Call your bank right away, then the police.
    image:
      src: media/shared/safety/call-back.svg
      alt: The back of a bank card with the bank's phone number ringed. An arrow points to a phone that dials that number.
    tip: Report a fake message or website to your national cyber security centre, if your country has one. Lost money? You can also report it on the police website.
---
AI is a second opinion in a minute. The decision is still yours.
