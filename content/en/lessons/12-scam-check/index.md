---
id: 12-scam-check
status: published
translatedFrom: {lang: lt, source: "b68d6ab1d198", practice: "3c70f81b9832"}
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
# - 2026-12-28, walked as a newcomer who has only asked AI one question: line 3 is shorter, the computer's own
#   message is one line. The advice (press nothing, call the bank yourself, AI is a second opinion) is unchanged.
# Pictures of the AI app are drawings of ChatGPT in a phone's and a computer's browser (public/media/shared/chatgpt/).
short:
  - Got a strange message? Do not press anything in it.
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
      First try it with the sample message. AI helps you spot what looks off in it.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: |
      I got this message. Is it a scam?
      “Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example”
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. The arrow on the right only shows up once there is text in the box.
  - title: Now ask it yourself
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      First try it with the sample message. AI helps you spot what looks off in it.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press the arrow.
    prompt: |
      I got this message. Is it a scam?
      “Your parcel is waiting. Pay 1.99 today or it goes back: parcels.example”
    image:
      src: media/shared/chatgpt/send.svg
      alt: ChatGPT in a computer's browser, chatgpt.com at the top. Pasted text in the text box; at its right end the round key with an arrow is ringed.
  - title: Now, a message of yours
    kind: do
    sensitive: true
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Take a screenshot of a strange message, with no codes or passwords. No such message? Skip this step.
    prompt: Is this a scam? What looks off, and what should I do?
    there: There, press **+** (1), **Photos** (2) and the screenshot. Paste the question, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: A suspicious call? Just describe it to AI in your own words.
  - title: Now, a message of yours
    kind: do
    sensitive: true
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Take a screenshot of a strange message, with no codes or passwords. No such message? Skip this step.
    prompt: Is this a scam? What looks off, and what should I do?
    there: There, press **+** (1), **Photo Library** (2) and the screenshot. Paste the question, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: A suspicious call? Just describe it to AI in your own words.
  - title: Now, a message of yours
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Take a screenshot of a strange email, with no codes or passwords. None? Skip this step.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V. Type **Is this a scam?** (1), press the arrow (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: 'ChatGPT in a computer''s browser, chatgpt.com at the top. In the text box a pasted picture, under it the question (1), and at the right edge the round send key with an arrow (2).'
    detour: {lesson: 31-take-screenshot, label: 'Not sure how to take a screenshot?'}
    tip: Asked to sign in? A free account will do.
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
