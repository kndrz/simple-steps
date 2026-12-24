---
# Facts checked 2026-12-14 on Google's help pages (not learner text):
# - Signing in; "You can use some features in Gemini Apps without signing in. To use additional features
#   or save your Gemini history, you'll need to sign in with a Google Account" (step 2 tip); signed out
#   only simple text questions work, on some devices; the Android app needs an account (re-read
#   2026-12-24): https://support.google.com/gemini/answer/13275745
# - Cookie window: gemini.google.com opened signed out from the EU shows Google's cookie window: on a
#   phone first only "Read more", then "Accept all" / "Reject all" / "More options" (read live 2026-12-20;
#   the Open key names it, meta.cookieWindows).
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, signed out, from the EU): the sign-in key
#   at the top right (step 2), the box with the plus, the microphone and the send key. A question works
#   signed out from this address: step 1's example is Gemini's real answer that day to the Lithuanian
#   question, shortened and translated. After the answer the page offers to sign in again.
# - Planting time (step 1, test question 2), vle.lt: garlic is planted in spring (second half of April) and
#   in autumn (early October): https://www.vle.lt/straipsnis/cesnakai/ (via a search, 2026-12-24). Gemini
#   said mid to late October and end of March to mid April: close, not the same, so the test teaches to
#   check a date that matters. Translating: a fork may ask about its own country and season.
# - Pictures: the real page of gemini.google.com before signing in, made by capture/17-gemini.ts in each
#   language. Step 3's picture still shows the capture's older example question (potatoes, eggs and an
#   onion) typed in the box: the ring is on the send key.
translatedFrom: {lang: lt, source: "34638daca9fc", practice: "3d8e68611d56"}
id: 17-gemini
status: published
unverified: "the first page, the sign-in key and a question signed out were read live (2026-12-24); what Google's account chooser shows after Sign in comes from Google's help pages; nobody signed in to write this lesson"
order: 17
group: ai
title: Try Gemini
summary: Gemini is Google's AI app. Sign in with your Google account and ask your first question.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-24
short:
  - Gemini is an AI app from the company Google, and it is free.
  - Have Gmail or an Android phone? Then you already have a Google account, and it works for Gemini too.
  - Ask in plain words, as you would ask a person. Check an important date or number elsewhere.
open: https://gemini.google.com
explain:
  image: media/shared/explain/counter-second.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The second helper, under the square, is yellow. The other three are grey. A person looks at them.
  lines:
    - Gemini is one of the four counters. This one is Google's.
    - Gmail or an Android phone? Then you are already a customer here.
    - Staff read some of the talks. Say nothing a stranger should not hear.
steps:
  - title: See what Gemini answers
    kind: read
    text: Here is what Gemini answered to a simple question.
    example:
      app: Gemini
      turns:
        - me: When should I plant garlic in Lithuania?
        - ai: |
            The time to plant garlic in Lithuania depends on which kind you choose to grow:

            - **Winter garlic** (planted in autumn): October, mostly from mid to late October. Plant it about 4–6 weeks before the lasting frosts.
            - **Spring garlic** (planted in spring): usually from the end of March to mid April.
  - title: Sign in to Gemini
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    text: |
      Have Gmail? The same Google account works.
    there: There, press **Sign in** and choose your Google account.
    image:
      src: third-party/en/17-gemini/2.webp
      alt: The Gemini page. An arrow points at the Sign in button at the top right, which is circled.
      credit: Gemini is a trademark of Google LLC.
      marked: [Sign in]
    tip: You can ask without signing in too, but then your chats are not saved. Asked for a password? Type the same one as for Gmail. An offer to pay for a plan? You do not need it.
  - title: Ask it yourself
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    text: |
      Check an important date elsewhere too.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    prompt: When should I plant garlic in Lithuania?
    image:
      src: third-party/en/17-gemini/3.webp
      alt: The Gemini page with a question typed in the field at the bottom. An arrow points at the round button with an arrow at the right end of the field, which is circled.
      credit: Gemini is a trademark of Google LLC.
      marked: [arrow]
    tip: 'Paste on a computer: click the box, then Ctrl and V (on a Mac, Cmd and V). The answer is too long? Write “Shorter”.'
---
Everything here is free. Google also sells paid plans: you do not need one.

The pictures show the real Gemini page before signing in. Once you are signed in, your account picture is where Sign in was.
