---
# Facts checked 2026-12-14 on Anthropic's help pages (not learner text):
# - A phone number is required for every new account: a six-digit code by text message, "Verify code",
#   the number cannot be changed later (step 2, its tip): https://support.claude.com/en/articles/8287232
# - Sign-in: "Continue with Google", or type the address and "Continue with email" (an email with a login
#   link; step 2 tip): https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account
# - Cookie window: claude.ai sets a consent cookie, so an EU visitor is asked first:
#   https://privacy.claude.com/en/articles/10023541-what-cookies-does-anthropic-use. Its keys, read live
#   signed out (2026-12-20 and 2026-12-24, phone): "Customize" / "Reject" / "Accept" (the Open key names
#   **Reject**, meta.cookieWindows).
# - 18 or older (short line 2): https://support.claude.com/en/articles/15171100-age-assurance-on-claude
# - Claude's menus exist in English, French, German, Hindi, Indonesian, Italian, Japanese, Korean,
#   Portuguese and Spanish: https://support.claude.com/en/articles/10769299-what-languages-does-claude-support
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, Android, signed out): claude.ai opens /login: the
#   cookie window, a card "Get the app" with a "Download" key above the form (step 2 tip: do not press it),
#   then "Continue with Google", "Continue with Apple", an email field and "Continue with email". What
#   follows Continue with Google (the account chooser, the phone number, Verify code) was not seen: nobody
#   signed up.
# - Read again 2026-12-28 on Anthropic's help pages (claude.ai itself could not be opened from the machine
#   this was written on): "We require phone verification for all new users", a six-digit code by text
#   message, "Verify code", the number cannot be changed once verified (articles/8287232, dated 2026-11-24);
#   "Continue with Google", "Continue with Apple" (web and iPhone), "Continue with email" (a login link;
#   articles/13189465); "only available to people over 18" (articles/15171100, dated 2026-11-20); the menus'
#   languages are the same eleven, no Lithuanian (articles/10769299, dated 2026-10-23); the free plan's limit
#   "will reset every five hours" (articles/8602283).
# - 2026-12-28, walked as a newcomer: step 3 had "do not press links in the message" beside a sentence with
#   no link in it; the line now stands in step 4's tip, where the learner pastes a real message. Step 2's tip
#   says to choose the Google account and what "Verify code" means.
# - Step 1's example: Claude needs an account, so the question was not asked in Claude. The answer shown is
#   the real answer of signed-out chatgpt.com (lt-LT, 2026-12-24) to the source language's question (lt:
#   "translate and explain simply"), shortened and translated, shown under "AI app", not under Claude's
#   name. Not asked live in Claude: check it there once somebody can.
# - Translating: the lt lesson asks AI to translate an English message and explain it; in English the
#   example only asks to explain it. In your language, ask for a translation of the English message.
#   Step 2's text gives Continue with Google's meaning in your language first, then the English key in
#   bold; its tip does the same for Verify code.
# - claude.ai answers a script with a check for robots, and nobody signed up: the pictures are drawings
#   of Claude's own layout without its words (public/media/shared/claude/). Step 2's drawing (sign-in.svg)
#   rings the key "Continue with Google". A person may replace
#   them with real screenshots: capture/manual/ai-providers.md.
translatedFrom: {lang: lt, source: "b73542c89ad0", practice: "5f0df71fdcb7"}
id: 18-claude
status: published
unverified: "the sign-in page and its cookie window were read live, signed out (2026-12-24); everything after Continue with Google (the phone number, the SMS code, Verify code) comes from Anthropic's help pages; nobody signed up to write this lesson, and step 1's answer is another AI app's (capture/manual/ai-providers.md)"
order: 18
group: ai
title: Try Claude
summary: Claude is an AI app from the company Anthropic. Sign in with your Google account and ask it to explain a message in plain words.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account]
uses: [email-address]
reviewed: 2026-12-24
short:
  - Claude is an AI app from the company Anthropic, free with an account.
  - To sign up you need a Google account or an email address, and a mobile phone for a code. You must be 18 or older.
  - Its buttons are in English, but you can write in your own language. AI explains a hard message in plain words.
  - 'Try it: press **Open claude.ai** below.'
open: https://claude.ai
explain:
  image: media/shared/explain/counter-third.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The third helper, under the triangle, is yellow. The other three are grey. A person looks at them.
  lines:
    - Claude is one of the four counters. This one is Anthropic's.
    - It serves only people signed up with an email and a mobile number.
    - It keeps a folder of your chats, so you can continue later.
steps:
  - title: See how AI explains
    kind: read
    text: Here is how AI explains a message in plain words.
    example:
      app: AI app
      turns:
        - me: 'Explain simply: “Your parcel is held at customs. Please provide an invoice within 5 days.”'
        - ai: |
            In plain words: your parcel is stopped at customs until a document is sent that shows what the item cost.

            What to do:
            - Find the purchase receipt or the order confirmation.
            - Within 5 days, send it to customs or to the delivery company.
  - title: Sign in to Claude
    kind: do
    open: {url: https://claude.ai, name: Claude}
    sensitive: true
    text: |
      The buttons are in English. You need a mobile phone for the code. On a phone, do not press the card “Get the app”.
    there: There, press **Continue with Google**, add your number and the SMS code, then press **Verify code**.
    image:
      src: media/shared/claude/sign-in.svg
      alt: A browser window with claude.ai in the address bar. On the Claude sign-in page, the top button, for a Google account, is circled. Under it are a field for an email address and a dark button.
      marked: [Continue with Google]
    tip: 'After **Continue with Google**, choose your Google account. The phone number cannot be changed later. Read the code in the notification, without opening the message. No Google account? Type your email and press **Continue with email**.'
  - title: Ask Claude
    kind: do
    open: {url: https://claude.ai, name: Claude}
    text: |
      Ask it to explain the same message.
    there: There, paste the text into the box, then press the arrow.
    prompt: 'Explain simply: “Your parcel is held at customs. Please provide an invoice within 5 days.”'
    image:
      src: media/shared/claude/send.svg
      alt: The Claude page with a question typed in the text field. In the lower right corner of the field, the button with an arrow is circled.
      marked: [arrow]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then press Ctrl and V (on a Mac, Cmd and V).'
  - title: Now your message
    kind: do
    text: |
      Have a message you do not understand? Paste it into the same chat and ask AI to explain it. Share only the lines you need, without names, addresses or account numbers.
    image:
      src: media/shared/claude/send.svg
      alt: The Claude page with a question typed in the text field. In the lower right corner of the field, the button with an arrow is circled.
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then press Ctrl and V (on a Mac, Cmd and V). A link in the message? Do not press it until you know who sent the message.'
---
Everything here is free. Anthropic also sells paid plans: you do not need one.

The pictures are drawings of Claude's screen without its words. You can write to Claude in any language.
