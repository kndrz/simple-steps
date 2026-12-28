---
# Facts checked 2026-12-14 on Microsoft's help pages (not learner text). This is the free Copilot for
# a personal Microsoft account, not Microsoft 365 Copilot for work.
# - Free; "Sign in isn't required, but signing in with your personal account gives you access to chat
#   history, image creation, longer conversations, voice interactions":
#   https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365.
# - Address: copilot.microsoft.com answers with a redirect to copilot.com (checked with a plain
#   request); the Open key goes to copilot.com.
# - Cookie strip: copilot.com shows Microsoft's strip "Accept" / "Reject" / "Manage cookies"
#   (2026-12-19; the Open key names **Reject**, meta.cookieWindows).
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, Android, signed out, and a window the
#   size of a computer's): copilot.com shows the page "Sign into Copilot", not the chat, as on 2026-12-19
#   and 2026-12-20; its FAQ says "Microsoft Copilot is free with a signed-in Microsoft account". At the
#   top right on both: a round key (aria-label "Sign in"; it showed "ME"; step 2 there:). On a phone the
#   big black key under the title is "Download the app" (step 2 text: do not press it); on a computer it
#   is "Sign in", and the menu has "Plans and Pricing". The round key opens login.microsoftonline.com
#   ("Sign in", "No account? Create one!", "Next", "Continue with Google" in English). What follows
#   (Google's account chooser, a password or a code, the chat) was not seen: nobody signed in. The wall
#   may come from a data-centre address: on a home phone the chat may open at once (step 2 tip;
#   capture/manual/ai-providers.md).
# - Read again 2026-12-28 (copilot.com itself could not be opened from the machine this was written on):
#   Microsoft's page on the Copilot experiences (support.microsoft.com, topic
#   cfff4791-694a-4d90-9c9c-1eb3fb28e842, updated 2026-11-10) still says the free Copilot needs no sign-in and
#   that a personal account adds chat history, longer chats and voice. Since August 2026 signed-out visitors
#   are reported to get a wall instead of the chat, on the web "Sign in to chat" with Microsoft, Apple and
#   Google (Windows Report, 2026-08-18, https://windowsreport.com/?p=1505402); Microsoft has not said so
#   itself. This lesson's own visits of 2026-12-19 to 2026-12-24 saw the wall under the title "Sign into
#   Copilot", so the lesson keeps that title and keeps its line for a chat that opens at once.
# - 2026-12-28, walked as a newcomer: on a phone the big black key of that page is "Download the app", so
#   "do not press it" now stands in step 2's text, in sight, and "no need to pay, which accounts work" in its
#   tip, with "choose your account" after the Google key. Step 4 no longer says to delete words from AI's
#   answer (a chat's answer cannot be edited): the learner asks AI to take them out.
# - Test question 1: the first page sometimes showed "Upgrade Copilot" (2026-12-19).
# - Test question 2, a work account: prompts and responses are logged, kept and open to the employer's
#   audit and eDiscovery, and a retention policy can keep a copy of deleted chats:
#   https://learn.microsoft.com/copilot/privacy-and-protections and
#   https://learn.microsoft.com/en-us/purview/ai-m365-copilot (via a search, 2026-12-24).
# - Step 1's example: Copilot asks to sign in first, so the question was not asked in Copilot. The answer
#   shown is the real answer of signed-out chatgpt.com (lt-LT, 2026-12-24) to the source language's words
#   (lt), translated, its four emojis, currency and town left out (the template names no country), shown
#   under "AI app", not under Copilot's name. It added "well maintained", a word the question did not give
#   (step 1 text). Not asked live in Copilot: check it there once somebody can.
# - Pictures: step 2 is Microsoft's real sign-in page, reached through copilot.com's own key
#   (capture/19-copilot.ts, 2026-12-20). Step 3 is a drawing of Copilot's layout without its words
#   (public/media/shared/copilot/send.svg): nobody signed in. A person may replace it with a real
#   screenshot: capture/manual/ai-providers.md.
# Translating: the price has no currency and the ad no town; add yours. Write each bold button name as
# Microsoft's sign-in page shows it in your language.
translatedFrom: {lang: lt, source: "881392c61e98", practice: "037b5873f7fc"}
id: 19-copilot
status: published
unverified: "copilot.com's first page and Microsoft's sign-in page were read live, signed out (2026-12-24); what follows Continue with Google or Next, and the chat itself, come from Microsoft's help pages; nobody signed in to write this lesson, and step 1's answer is another AI app's (capture/manual/ai-providers.md)"
order: 19
group: ai
title: Try Copilot
summary: Copilot is Microsoft's AI app. Sign in with a Google or Microsoft account and ask it to write an ad.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account]
uses: [email-address]
reviewed: 2026-12-24
short:
  - Copilot is an AI app from the company Microsoft. Asking is free.
  - A Google or a Microsoft account works to sign in. You do not need a paid plan.
  - AI sometimes adds things of its own. Read what it wrote before you send it to others.
  - 'Try it: press **Open copilot.com** below.'
open: https://copilot.com
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The fourth helper, under the diamond, is yellow. The other three are grey. A person looks at them.
  lines:
    - Copilot is one of the four counters. This one is Microsoft's.
    - It usually asks first who you are. A Google or a Microsoft account works.
    - At work, it is your employer's counter. The company can look at what you ask there.
steps:
  - title: See how AI writes an ad
    kind: read
    text: 'Here is how AI wrote an ad. You never said “well maintained”: AI added it by itself.'
    example:
      app: AI app
      turns:
        - me: 'Write an ad: selling a bike, used for 2 years, price 120.'
        - ai: |
            **BIKE FOR SALE!**

            Selling a used bike. The bike has been used for 2 years, well maintained.

            Price: 120

            If interested, send a private message!
  - title: Sign in to Copilot
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    sensitive: true
    text: |
      A page “Sign into Copilot” opens. On a phone, do not press the big “Download the app” button.
    there: There, press the round button at the top right, then **Continue with Google**.
    image:
      src: third-party/en/19-copilot/2.webp
      alt: Microsoft's page Sign in, with a field for an email address. An arrow points at the button Continue with Google at the bottom, which is circled.
      marked: [Continue with Google]
      credit: Microsoft is a trademark of the Microsoft group of companies.
    tip: 'No need to pay: a Google or a Microsoft account works, and you do not need the app. After **Continue with Google**, choose your account. No Google account? Type your email and press **Next**. No account at all? Press **Create one!** and follow the steps Microsoft shows. It is free. The chat opens at once? You can ask without signing in too, but nothing is saved.'
  - title: Ask Copilot
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    text: |
      Ask for an ad.
    there: There, paste the text into the box, then press the arrow.
    prompt: 'Write an ad: selling a bike, used for 2 years, price 120.'
    image:
      src: media/shared/copilot/send.svg
      alt: The Copilot page with a question typed in the text field. At the right end of the field, the round button with an arrow is circled.
      marked: [arrow]
    tip: 'Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then press Ctrl and V (on a Mac, Cmd and V). What AI added by itself, keep only if it is true.'
  - title: Now your ad
    kind: do
    text: |
      In the same chat, write what you are selling: the item, its condition, the price and the town. AI added something you did not say? Write: “Take out what I did not say.”
    image:
      src: media/shared/copilot/send.svg
      alt: The Copilot page with a question typed in the text field. At the right end of the field, the round button with an arrow is circled.
    tip: Nothing to sell? Ask for a birthday invitation or a notice about a lost cat.
---
Everything here is free. Microsoft also sells paid plans: you do not need one.

The picture of step 2 shows Microsoft's real sign-in page. Step 3 shows a drawing of Copilot's screen without its words.
