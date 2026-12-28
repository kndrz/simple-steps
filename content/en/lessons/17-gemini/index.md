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
#   signed out from this address. After the answer the page offers to sign in again.
# - Step 1's example: Gemini's real answer the same day (en-GB, signed out, phone size) to this English
#   question, which names no country: shortened to the start of its first line and its two planting
#   times (its sources, harvest times and tips left out). The lt lesson asks about its own country, and its dates are
#   checked there. Test question 2 holds either way: October and March both come up.
# - Translating: ask the question once in your language, signed out, and show that answer shortened; a
#   fork may ask about its own country and season.
# - Read again 2026-12-28 on Google's help pages (gemini.google.com itself could not be opened from the
#   machine this was written on): "Sign in"; "You can use some features in the Gemini web
#   app" without signing in, saving the history needs a Google Account; "The Gemini mobile app on an Android
#   device" needs an account (support.google.com/gemini/answer/13278668 and /13275745).
#   A subset of chats is read by human reviewers and kept up to three years, so "don't enter confidential
#   information" (the explain line; support.google.com/gemini/answer/13594961). The switch for training on
#   your chats is now under Settings > "Gemini History" (/13278892). Age: 13 "or the
#   applicable age in your country" for a personal account (/13278668).
# - 2026-12-28, walked as a newcomer: step 2's text names the Android phone too (its owner has a Google
#   account), and its tip says what a learner sees who is signed in already (no Sign in key).
# - Pictures: the real page of gemini.google.com before signing in, made by capture/17-gemini.ts in each
#   language. Step 3's picture still shows the capture's older example question (potatoes, eggs and an
#   onion) typed in the box: the ring is on the send key.
translatedFrom: {lang: lt, source: "eb4ca587a00e", practice: "88ed0c726c50"}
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
teaches: [ai-account]
uses: [email-address]
reviewed: 2026-12-24
short:
  - Gemini is an AI app from the company Google, and it is free.
  - Have Gmail or an Android phone? Then you already have a Google account, and it works for Gemini too.
  - Ask in plain words, as you would ask a person. Check an important date or number elsewhere.
  - 'Try it: press **Open gemini.google.com** below.'
open: https://gemini.google.com
explain:
  image: media/shared/explain/counter-second.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The second helper, under the square, is yellow. The other three are grey. A person looks at them.
  lines:
    - Gemini is one of the four counters. This one is Google's.
    - Gmail or an Android phone? Then you are already a customer here.
    - Staff read some of the chats. Say nothing a stranger should not hear.
steps:
  - title: See what Gemini answers
    kind: read
    text: Here is Gemini's answer to a simple question.
    example:
      app: Gemini
      turns:
        - me: When should I plant garlic?
        - ai: |
            Garlic can be planted in either autumn or spring, depending on your climate.

            - **Autumn planting:** mid-October to mid-November, roughly 3 to 4 weeks before the ground freezes solid.
            - **Spring planting:** early spring, as soon as the soil can be worked, usually late February to March or April.
  - title: Sign in to Gemini
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    sensitive: true
    text: |
      Have Gmail or an Android phone? The same Google account works.
    there: There, press **Sign in** and choose your Google account.
    image:
      src: third-party/en/17-gemini/2.webp
      alt: The Gemini page. An arrow points at the Sign in button at the top right, which is circled.
      credit: Gemini is a trademark of Google LLC.
      marked: [Sign in]
    tip: No “Sign in” button? Then you are signed in already. You can ask without signing in too, but then your chats are not saved. Asked for a password? Type the same one as for Gmail. An offer to pay for a plan? You do not need it.
  - title: Ask Gemini
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    text: |
      Ask the same question.
    there: There, paste the text into the box, then press the arrow.
    prompt: When should I plant garlic?
    image:
      src: third-party/en/17-gemini/3.webp
      alt: The Gemini page with a question typed in the field at the bottom. An arrow points at the round button with an arrow at the right end of the field, which is circled.
      credit: Gemini is a trademark of Google LLC.
      marked: [arrow]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then press Ctrl and V (on a Mac, Cmd and V). The answer is too long? Write “Shorter”. Check an important date elsewhere too.'
  - title: Now your question
    kind: do
    text: |
      In the same chat, ask what is on your mind. For example: **How do I clean an oven without chemicals?**
    image:
      src: third-party/en/17-gemini/4.webp
      alt: The Gemini page with a question typed in the field at the bottom. An arrow points at the round button with an arrow at the right end of the field, which is circled.
      credit: Gemini is a trademark of Google LLC.
    tip: Typing is awkward? In the box, press the microphone and say your question.
---
Everything here is free. Google also sells paid plans: you do not need one.

The pictures show the real Gemini page before signing in. Once you are signed in, your account picture is where Sign in was.
