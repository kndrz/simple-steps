---
# Facts checked 2026-12-14 on OpenAI's help pages (not learner text):
# - Works before you create an account "in supported countries"; logged out there is one chat and
#   nothing is saved (step 1, test question 3): https://help.openai.com/en/articles/9125172
# - Dictation (step 3), read 2026-12-19 in chatgpt.com's shipped code (the message box's dictation bar,
#   icons stop-fill and xmark): while it records, a wave line with a filled square, "Stop dictation"
#   (the words go into the text field to check), and a cross, "Cancel dictation" (the recording is
#   thrown away). The help page says only "Select the microphone icon (Dictate) to record a message ...
#   You can edit the text before you send it": https://help.openai.com/en/articles/12168547-voice-dictation-faq
# - Read live 2026-12-20 (clarity round 3, signed out, en-GB and lt-LT, phone, iPhone and computer):
#   a phone shows only "Log in" at the top right (it opens "Log in or sign up": Continue with Google, Apple,
#   phone, an email field, Continue; no Microsoft); a computer shows "Log in" and "Sign up for free" (step 2:
#   the drawing's 1 rings "Log in", the dark key at the top right, the phone's only key there and the left
#   one of a computer's two; that a computer's "Log in" opens the same window is not seen: chatgpt.com
#   answered a script with 403 on 2026-12-24, the phone's does). The dictation bar: a cross at the left,
#   the wave line, the square "Stop recording", then a blue arrow "Submit dictation" that sends at once
#   (step 3 tip).
# - Read live again 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, signed out): the cookie window
#   first; at the top left a round key with two lines, "Open sidebar" (step 4); at the top right the dark
#   "Log in", whose window has Continue with Google first (step 2); in the box the plus, the microphone and
#   "Start Voice".
# - The side menu (sidebar) holds the chats once signed in; read 2026-12-24, "Finding your chats, projects,
#   and files in ChatGPT" ("Open Search from the ChatGPT sidebar"; archived chats "do not appear in your
#   regular chat history"): https://help.openai.com/en/articles/10056348. Not seen: the list itself, where
#   step 4 picks the chat (the 2026-12-18 notes: in a phone's browser the side menu is closed and opens
#   with the key with two lines at the top left); what Google's account chooser shows. Nobody signed in.
# - 2026-12-28, walked as a newcomer who comes here after lessons 05 and 13 and knows no other AI app, maybe
#   has no email yet: step 1 no longer names three apps this learner has not met; step 2 says who has a
#   Google account already (Gmail, an Android phone), its tip names "Continue with Apple" (read live
#   2026-12-20, above) and what to do with no email at all; step 3 says what the square does (the words go
#   into the box), and its tip what happened when AI starts to talk aloud (the voice chat key next to the
#   microphone, read live 2026-12-24 above, was pressed). Not re-read that day: chatgpt.com could not be opened from the machine this was written
#   on, and help.openai.com neither. Still not seen by anyone: what a new account is asked after Google's
#   account chooser (a name, a date of birth?), so the lesson does not name it. Free accounts: unlimited text
#   chats since August 2026, training on by default, Settings > Data Controls > "Improve the model for
#   everyone" (Engadget, 2026-08-12, https://engadget.com/2234173/chatgpt-free-features-2026, read 2026-12-28).
# - chatgpt.com answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of ChatGPT's own layout without its words (public/media/shared/chatgpt/). Step 4 shows a
#   computer with the side menu's chat list and a phone's key with two lines (history.svg). A person
#   may replace them with real screenshots: capture/manual/ai-providers.md.
# Translators: write each bold button name as the app shows it in your language (the menus exist in
# many languages: Settings > General > App language). Where you cannot see the screen, say what the
# button does and keep the English name next to it.
translatedFrom: {lang: lt, source: "bb209db1b4eb", practice: "446fca28eebd"}
id: 16-chatgpt
status: published
unverified: the first page, the sign-in window and the dictation keys were read live, signed out (2026-12-20 and 2026-12-24); signing in with Google and the side menu's list of chats (step 4) come from OpenAI's help pages; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 16
group: ai
title: A ChatGPT account and a question by voice
summary: Make a free ChatGPT account with Google, ask by voice and come back to a chat later.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice]
uses: [email-address]
reviewed: 2026-12-24
short:
  - ChatGPT is an AI app from the company OpenAI. Asking is free.
  - With a free account your chats are saved, so you can go on tomorrow. Without one, the chat is gone tomorrow.
  - The easiest way in is your Google account, the same one as for Gmail.
  - Rather not type? Press the microphone in the box and say your question. Fix a wrong word before you send.
  - 'Try it: press **Open chatgpt.com** below.'
open: https://chatgpt.com
explain:
  image: media/shared/explain/counter-first.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The first helper, under the circle, is yellow. The other three are grey. A person looks at them.
  lines:
    - 'There is more than one AI app: think of four counters in one hall. ChatGPT is the best known.'
    - You can often ask here without a name. Then no folder is kept.
    - With a free account it keeps a folder, so you can continue later.
steps:
  - title: Why an account
    kind: read
    text: |
      You can ask without an account too. An account is free, and with it your chats stay.
    compare:
      - text: Without an account
        why: Tomorrow this chat is gone.
        good: false
      - text: With an account
        why: Your chats stay, so you can go on.
        good: true
  - title: Log in with Google
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    sensitive: true
    text: |
      ChatGPT takes a Google account: you have one if you use Gmail or an Android phone.
    there: There, press **Log in** (1), **Continue with Google** (2) and choose your account.
    image:
      src: media/shared/chatgpt/sign-up.svg
      alt: The ChatGPT page. 1 marks the dark button at the top right. 2 marks the first of three ways to log in, in the window that opens.
      marked: [Log in, Continue with Google]
    tip: On an iPhone, **Continue with Apple** works too. No Google account? In the window, type your email, press **Continue** and type the code from the email. No email yet? Go on asking without an account for now. An offer to pay for a plan? You do not need it.
  - title: Ask by voice
    kind: do
    text: |
      In the box, press the microphone (1) and say your question. For example: “How do I bake an apple pie without sugar?”

      Press the square (2): your words appear. Fix a wrong word, then press the send arrow.
    image:
      src: media/shared/chatgpt/voice.svg
      alt: Two ChatGPT text fields. In the top one, 1 marks the microphone. In the bottom one, a wavy line shows as you speak; 2 marks the round button with a square, not the blue arrow beside it.
      marked: [microphone, square]
    tip: The first time, allow the use of the microphone. The blue arrow beside the square sends the words at once, unchecked. The cross throws the recording away. AI starts to talk aloud? You pressed the button next to the microphone. End that voice chat, then press the microphone. No microphone? Type your question.
  - title: Go on with an old chat
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      This chat is now in the list. On a phone, the two lines at the top left open the list (1).
    there: There, open the pie chat (2), write “And without eggs?” (3) and press the arrow (4).
    image:
      src: media/shared/chatgpt/history.svg
      alt: Left, a computer. 2 marks a chat in the list on the left, 3 a follow-up typed in the box, not sent, 4 the round button with the arrow. Right, a phone's corner, enlarged; 1 marks the two lines.
      marked: [two lines, arrow]
    tip: 'On a computer, the list is on the left at once. You don''t need to repeat the question: AI remembers the chat.'
---
Everything here is free. ChatGPT also sells paid plans: you do not need one.

The pictures are drawings of ChatGPT's screen, without its words. A button has a different name on your screen? Look for the one that does the same thing.
