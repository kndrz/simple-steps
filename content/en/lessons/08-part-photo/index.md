---
id: 08-part-photo
status: published
translatedFrom: {lang: lt, source: "21196fe8ea29", practice: "d1e520248f30"}
order: 8
group: work
reviewed: 2026-12-24
title: Broken? Show AI a photo
summary: An error code on a display, or a part you do not know? Take a photo and ask AI what it means and what you can check yourself.
minutes: 4
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo]
platforms: [android, iphone]
uses: [take-photo, ask-ai]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field; free accounts have a daily limit on uploads:
#   OpenAI Help, https://help.openai.com/en/articles/8555545-file-uploads-faq
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in (https://help.openai.com/en/articles/8400551, read 2026-12-15).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, "We use cookies", buttons "Reject non-essential" / "Accept all" (the Open key names it).
# - The iPhone's own chooser: "Photo Library", "Take Photo"; its confirm button after a website opens its camera:
#   "Use Photo" (iOS 26.7.1, CameraUI.framework, USE_PHOTO, read 2026-12-20 on applelocalization.com).
# - Read live again 2026-12-24 on the source language's page (Chromium set up as a phone, 360 x 640, not a real
#   phone): the + opens three rows, Camera, Photos, Files; a photo attached without an account.
# - Asked live 2026-12-24 on chatgpt.com, signed out, in the source language (lt), at 360 x 640: a made-up photo
#   of a washer's panel (Electrolux, the display shows E20) with the step 1 question. Step 1 shows the answer,
#   translated and shortened: it went on with the filter's steps in detail, a test run, signs to stop, the likely
#   broken parts and a question about the model.
# - E20 on the maker's own page, read 2026-12-24: "unable to drain water within the expected time"; clean the
#   drain filter, check the hose for kinks; still not draining: book a repair
#   (https://support.electrolux.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes).
# - 2026-12-24, trimmed (See, Do, Your own, Test): 5 steps, now 2. Step 2 is lesson 12's photo Do block (the photo
#   is taken first, lesson 24). "Add the maker" does not fit in there: (140 letters): it is in the text.
# - 2026-12-28, walked as a newcomer: line 3 is shorter. The maker's E20 page was read again that day.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
# Translating: translate ChatGPT's answer in step 1 as it is, or ask once in your language, signed out.
short:
  - Take a close photo of the error code on the display, or of the label with numbers.
  - Press **Open chatgpt.com** below. There, press **+**, **Photos** (on an iPhone, **Photo Library**) and choose the photo.
  - 'Ask: “What is this and what does it mean? What can I check myself?” Add the brand.'
  - Before you order a part, compare its number with the number on the old one.
  - Do not repair gas or electrics yourself. Call a technician.
open: https://chatgpt.com
explain:
  image: media/shared/explain/parts-counter.svg
  alt: A person has put a worn gear wheel on a shop counter and asks what it is. A helper in front of shelves full of parts shows two parts that look alike. One has a green tick, the other a red cross.
  lines:
    - It is like putting the part on the counter of a parts shop.
    - The clerk has seen thousands and usually knows yours at once.
    - Say the brand, model and year, and the answer gets sharper.
    - Look-alike parts still get mixed up. Compare the number before paying.
steps:
  - title: 'See it: the washing machine shows E20'
    kind: read
    text: One photo and one question, and you know what you can check yourself.
    example:
      app: ChatGPT
      got:
        from: In the photo
        text: The display of an Electrolux washing machine shows **E20**.
      turns:
        - me: Electrolux washing machine, it shows E20. What does it mean, and what can I check myself?
        - ai: |
            On an Electrolux washing machine, error **E20** usually means a draining problem. The machine cannot pump the water out of the drum properly.

            What can you check yourself?

            1. Unplug the machine from the socket.
            2. Clean the pump filter: it is usually at the bottom, at the front, behind a small cover.
            3. Check that the drain hose is not kinked.

            If E20 stays, you need a technician.
  - title: Ask about your machine or part
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Take a close photo of the error code or the label. Never repair gas or electrics yourself.
    prompt: What is this and what does it mean? What can I check myself?
    there: There, press **+** (1), **Photos** (2) and the photo. Paste the question, add the brand, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: 'ChatGPT on an Android phone, chatgpt.com at the top. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the second line of the menu above it, a picture.'
      marked: [+, Photos]
    tip: ChatGPT says you have reached a limit? Try again tomorrow, or log in. No photo yet? Press **Camera** instead of **Photos**.
  - title: Ask about your machine or part
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Take a close photo of the error code or the label. Never repair gas or electrics yourself.
    prompt: What is this and what does it mean? What can I check myself?
    there: There, press **+** (1), **Photo Library** (2) and the photo. Paste the question, add the brand, press the arrow.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: 'ChatGPT on an iPhone, chatgpt.com at the bottom. Enlarged on the right: 1 the plus sign at the left of the text box, 2 the first line of the menu above it, a picture.'
      marked: [+, Photo Library]
    tip: ChatGPT says you have reached a limit? Try again tomorrow, or log in. No photo yet? Press **Take Photo** instead of **Photo Library**.
---
A photo says more than a description. AI looks at it and answers in plain words.
