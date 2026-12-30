---
# Facts checked 2026-12-14 (not learner text):
# - "On mobile web, you can also attach photos before signing in"
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq, read 2026-12-15). The app and
#   a computer may ask to log in.
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2):
#   a cookie window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - Read live again 2026-12-24 on the source language's page (Chromium set up as a phone, 360 x 640, not a real
#   phone): the + opens three rows, Camera, Photos, Files; a photo attached without an account. The page still
#   says to log in to upload files: hence "you need no account" in step 2. Without an account only a few
#   pictures a day pass (step 2 tip).
# - The iPhone's own chooser: "Photo Library", "Take Photo"; its confirm button "Use Photo" (iOS 26,
#   applelocalization.com, read 2026-12-20 for lesson 08); on Android a tick.
# - Asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640: a made-up
#   notice (the step 1 letter, drawn as a printed sheet with a made-up sender, sent as a photo) and the step 1
#   question, then the late fees question in the same chat. Step 1 shows both answers, translated and
#   shortened: the first cut after its point 3, the second without its middle and its last line. Read off the
#   page's screenshots; 0.02% of 18.40 for 10 days = 0.04, right.
# - 2026-12-24, rewritten (See, Do, Your own, Test). A do step cannot carry an example, so the late fees turn of
#   step 3 is shown in step 1 (as lesson 05 does). Step 2 is lesson 12's photo Do block: the photo is taken
#   first (lesson 24), then + and Photos.
# - 2026-12-28, after a walk as a newcomer: step 2 and the short version name what stays out of the photo (the ID
#   number, the bank account number, the signature). Line 3 of step 2 is lesson 40's (paste the question, +, Photos,
#   the photo, the arrow): under 90 characters. The Lithuanian answers of step 1 now address the learner formally.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
# Translating: translate ChatGPT's answers in step 1 as they are, or ask once in your language, signed out.
id: 06-letter-photo
status: published
translatedFrom: {lang: lt, source: "2b10acbfee57", practice: "e1faec429a98"}
order: 6
group: life
reviewed: 2026-12-24
title: "Photo of a letter: ask AI"
summary: A letter or a bill you do not understand? Take a photo and ask AI what to do, and by when.
minutes: 5
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo, ai-explain]
platforms: [android, iphone]
uses: [take-photo, ask-ai]
short:
  - Take a photo of just the unclear part, without your ID number, bank account number or signature.
  - Press **Open chatgpt.com** below. There, press **+**, **Photos** (on an iPhone, **Photo Library**) and choose the photo.
  - 'Ask: “Explain this in simple words. What do I have to do, and by when?”'
  - Ask about a word you do not know in the same chat.
  - Compare the date and the amount with the sheet. AI can be wrong.
open: https://chatgpt.com
explain:
  image: media/shared/explain/plain-words.svg
  alt: At a counter, a person hands over a long letter. A helper hands back a short yellow note with three clear lines.
  lines:
    - It is like a counter clerk who reads official letters all day.
    - 'You get plain words back: what they want, how much, by when.'
    - It reads fast and can misread a number. What the paper says counts.
steps:
  - title: 'See it: a letter and an explanation'
    kind: read
    text: Here is what AI said about a photo of a letter. You can ask about a word you do not know in the same chat.
    example:
      app: ChatGPT
      got:
        from: Letter
        text: We inform you that arrears of 18.40 have built up for services in November. Please pay them by 15 January 2027. If they are not paid on time, late fees of 0.02% are charged for each day.
      turns:
        - me: Explain this in simple words. What do I have to do, and by when?
        - ai: |
            Put simply, this notice tells you that you owe **18.40** for services in November.

            What you need to do:

            1. **Pay 18.40.**
            2. You need to pay **by 15 January 2027 (inclusive)**.
            3. If you do not pay by that date, **late fees of 0.02%** are charged for each day of delay.
        - me: What are late fees?
        - ai: |
            **Late fees are extra money you have to pay if you pay a debt late.**

            For example, if you were 10 days late, the late fees would come to about **0.04**.
  - title: Show it to ChatGPT
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Photograph only the unclear part, without your ID number, bank details or signature.
    prompt: Explain this in simple words. What do I have to do, and by when?
    there: There, paste the question, press **+** (1), **Photos** (2), the photo, then the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: ChatGPT says you have reached a limit? Try again tomorrow, or log in. No photo yet? Press **Camera** instead of **Photos**.
  - title: Show it to ChatGPT
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Photograph only the unclear part, without your ID number, bank details or signature.
    prompt: Explain this in simple words. What do I have to do, and by when?
    there: There, paste the question, press **+** (1), **Photo Library** (2), the photo, then the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: ChatGPT says you have reached a limit? Try again tomorrow, or log in. No photo yet? Press **Take Photo** instead of **Photo Library**.
  - title: Ask more
    kind: do
    text: |
      In the same chat, ask about a word you do not know. For example: **What are late fees?**
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top: your photo and question, the answer and, at the bottom, the empty text field. On the right the field is enlarged and circled.'
    tip: No need to send the sheet again. AI remembers the chat. Answer too hard to follow? Write “Explain it more simply”.
    warning: Compare the date and the amount with the sheet. AI can be wrong.
---
Any printed sheet works: a bill, a notice from an office, a manual.

AI explains what it says. What to do about it is your decision.
