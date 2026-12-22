---
# Facts checked 2026-12-14 on OpenAI's help pages (not learner text):
# - Works before you create an account "in supported countries"; logged out there is one chat and
#   nothing is saved: https://help.openai.com/en/articles/9125172
# - Voice: "Dictate" and "Start Voice" in the message box on the web, the Voice icon (sound waves) in
#   the phone app, the exit control ends it; limited on the free plan, counted over 24 hours:
#   https://help.openai.com/en/articles/9617425-chatgpt-voice-mode-faq
# - Photos: the + icon, then "Add photos & files"; free plans included:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq
# - Training: profile menu > Settings > Data controls > "Improve the model for everyone" (on by default
#   on personal plans; signed out, the choice is saved in that browser only; a thumbs up or down may
#   still send the whole chat): https://help.openai.com/en/articles/7730893-data-controls-faq
# - Temporary chat ("Temporary" or "Temporary chat"): not in the history, not used for training, a
#   copy may be kept up to 30 days: https://help.openai.com/en/articles/8914046-temporary-chat-faq
# - Delete: ••• > Delete > "Delete chat" (web); press and hold > Delete (phone app). All chats: Settings >
#   Data controls > "Delete all" (web), "Delete all chats" (iOS app), "Clear chat history" (Android app).
#   Erased from OpenAI's systems within 30 days. Archive only hides:
#   https://help.openai.com/en/articles/8809935-how-to-delete-and-archive-chats-in-chatgpt
# - Re-read 2026-12-18 (data controls, temporary chat, delete): on the web the profile menu opens
#   Settings; in the phone apps "Open the sidebar" first; signed out, "open Settings"; for Temporary
#   "On mobile, select the message box if you don't see the option", and check the label before typing.
#   Not on a help page: in a phone's browser the side menu is closed and opens with the button with
#   two lines at the top left; the new chat key is a pencil.
# - Read live 2026-12-20 (clarity round 3, signed out, en-GB and lt-LT, phone, iPhone and computer):
#   a phone shows only "Log in" at the top right (it opens "Log in or sign up": Continue with Google, Apple,
#   phone, an email field, Continue; no Microsoft); a computer shows "Log in" and "Sign up for free" (step 2).
#   The dictation bar: a cross at the left, the wave line, the square "Stop recording", then a blue arrow
#   "Submit dictation" that sends at once (step 4). The + menu: Android "Camera" / "Photos" / "Files"; on an
#   iPhone the + opens the phone's own photo chooser at once; on a computer "Add photos" (paper clip, first
#   line), "Web search", then greyed lines (step 5; signed in, the help page says "Add photos & files").
#   Settings signed out: a phone's side menu has a gear without a word at its foot > Data controls > "Improve
#   the model for everyone"; a computer's side menu has the line "Settings", whose page shows the switch under
#   "Data controls". Signed out the switch was already off (aria-checked false), so step 6 says "already off?
#   leave it". Signed out there is no temporary-chat button and no chat list (steps 7, 8 say: skip).
# - Step 2, the key under the email field: "Continue" (read live 2026-12-20); message id
#   browser.auth.login.continue in the page catalog (read 2026-12-22), beside browser.auth.login.title
#   "Log in or sign up". The emailed code: browserAuth.verificationCodeHeading.
# - Step 5, a computer: drawing plus-devices.svg = phone-plus.svg + plus.svg side by side (outside review 2026-12-22).
# - Cookie window (short line 1, step 1): chatgpt.com on a phone, signed out, from the EU, checked
#   2026-12-19: "We use cookies", buttons "Reject non-essential" / "Accept all".
# - Dictation (step 4), read 2026-12-19 in chatgpt.com's shipped code (the message box's dictation bar,
#   icons stop-fill and xmark): while it records, a wave line with a filled square, "Stop dictation"
#   (the words go into the text field to check), and a cross, "Cancel dictation" (the recording is
#   thrown away). The help page says only "Select the microphone
#   icon (Dictate) to record a message ... You can edit the text before you send it":
#   https://help.openai.com/en/articles/12168547-voice-dictation-faq. The voice page above now opens
#   https://help.openai.com/en/articles/20001274-chatgpt-voice ("Select the exit control to end").
# - Temporary chat (step 7): the button is a dotted speech bubble without words; once it is on, the
#   screen says "Temporary chat" (message id chatgptConversations.home.temporaryHero).
# - A thumbs up or down: "the entire conversation associated with that feedback may be used to train
#   OpenAI models" (https://help.openai.com/en/articles/7730893, re-read 2026-12-19).
# - Not read off a real screen (nobody signed up to write this lesson): the words on the sign-up
#   buttons, what the sign-up asks for (an email code?), the place of "Temporary", the side-menu button
#   of a phone's browser (two lines?), the three dots there and the shape of the voice exit button
#   (a cross?). Check them: capture/manual/ai-providers.md.
# - chatgpt.com answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of ChatGPT's own layout without its words (public/media/shared/chatgpt/). A person may
#   replace them with real screenshots: capture/manual/ai-providers.md.
# Translators: write each bold button name as the app shows it in your language (the menus exist in
# many languages: Settings > General > App language). Where you cannot see the screen, say what the
# button does and keep the English name next to it.
id: 16-chatgpt
status: published
translatedFrom: {lang: lt, source: "6f95df3209a5", practice: "23a9534d26c3"}
unverified: the first page, the sign-up window, the photo menu and the settings were read live, signed out (2026-12-20); what the sign-up asks for, your name and the profile menu, the switch's name when signed in, the place of Temporary and the delete words come from OpenAI's help pages and its message catalog; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 16
group: ai
title: Start with ChatGPT
summary: Open ChatGPT, ask by typing, by voice or with a photo. Then switch off AI training on your chats and learn to delete them.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-20
short:
  - ChatGPT is an AI app from the company OpenAI. Asking by typing is free. Press **Open chatgpt.com** below. A window about cookies? Press **Reject non-essential**.
  - A free account saves your chats. Without one you can still ask, but nothing is kept.
  - Ask in plain words. Type, speak (the microphone) or add a photo (the plus sign).
  - 'Switch off AI training on your chats: **Settings**, **Data controls**, **Improve the model for everyone**.'
  - There is no need to send AI your passwords or card PINs. For a private question, use a temporary chat.
open: https://chatgpt.com
explain:
  image: media/shared/explain/counter-first.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The first helper, under the circle, is yellow. The other three are grey. A person looks at them.
  lines:
    - 'ChatGPT is one of four counters in the hall: the best known.'
    - You can often ask here without a name. Then no folder is kept.
    - With a free account it keeps a folder, so you can continue later.
    - It learns from that folder until you say no. This lesson shows where.
steps:
  - title: Open ChatGPT
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Press **Open chatgpt.com**: ChatGPT opens in a new tab. Its address is chatgpt.com (marked in the picture). A window about cookies? Press **Reject non-essential**.
    image:
      src: media/shared/chatgpt/open.svg
      alt: A browser window. The address bar at the top shows chatgpt.com and is circled. Under it is the ChatGPT page with a text field for a question.
    tip: 'Stay in the browser for this lesson. You can install the app later: in the app store, check that the maker is OpenAI. Apps with similar names exist.'
  - title: Create a free account
    kind: do
    away: notice
    text: |
      Signed in, or no account wanted? Press **I did it, next**.

      Press **Sign up for free** (1), or **Log in** if you have an account. iPhone, Android: only **Log in**. It works for new accounts too.

      In the window (2), choose Google or Apple, or type your email address and press **Continue** (3). Type the code from the email.
    image:
      src: media/shared/chatgpt/sign-up.svg
      alt: 'The ChatGPT page. 1 marks the sign-up button at the top right. 2 marks the window that opens: three ways to sign in and an email field. 3 marks the dark button under it.'
      marked: [Sign up for free, Continue]
      unmarked: {Log in: device}
    tip: It then asks your name and date of birth. In many countries you can also ask without an account, but then nothing is saved. No email address yet? The lesson “Create an email address” makes one; then come back here. An offer to pay for a bigger plan? You do not need it. Close that window.
  - title: Ask your first question
    kind: do
    text: |
      Press the text field and write your question the way you would ask a person. For example:

      **What can I cook from potatoes, eggs and an onion?**

      Then press the round button with an arrow.
    image:
      src: media/shared/chatgpt/send.svg
      alt: The ChatGPT page with a question typed in the text field. At the right end of the field, the round button with an arrow is circled.
    tip: 'The answer appears after a few seconds. Too long? Write **Shorter.** More about asking: the lesson “Your first question to AI”.'
  - title: Talk instead of typing
    kind: do
    text: |
      Press the microphone (1) and say your question. Then press the square (2), not the blue arrow: your words appear in the text field. Check them and send.

      The first time, allow the use of the microphone. No microphone? Press **I did it, next**.
    image:
      src: media/shared/chatgpt/voice.svg
      alt: Two ChatGPT pages. Left, 1 marks the microphone in the text field. Right, a wavy line fills the field as you speak; 2 marks the round button with a square, not the blue arrow beside it.
      marked: [microphone, square]
    tip: |
      The blue arrow sends the words unchecked; the cross throws the recording away. With the mouse on them, the microphone says **Dictate** and the sound waves **Start Voice**.

      The sound waves beside the microphone start a spoken conversation: ChatGPT answers aloud. The exit button ends it. On the free plan it has a daily limit. Typing still works after that.
  - title: Ask about a photo
    kind: do
    text: |
      Press the plus (**+**) (1), then **Photos** (2). On an iPhone: **Photo Library** (3). On a computer: **Add photos** (4). Pick the photo. No photo on this device? Press **I did it, next**.

      Write your question and send it. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: media/shared/chatgpt/plus-devices.svg
      alt: 'ChatGPT on Android, an iPhone and a computer. 1 is the plus sign on each. Android: 2 the second menu line, a picture. iPhone: 3 its first line, a picture. Computer: 4 the first line, a paper clip.'
      marked: [+, Photos, Photo Library, Add photos]
    tip: 'On a computer, **Add photos** has a paper clip. Signed in, it may say **Add photos & files**. ChatGPT can look at a plant, a broken part, a letter or an error on a screen. A whole lesson on this, with a letter as the example: “Photo of a letter: ask AI”.'
  - title: Stop AI training on your chats
    kind: do
    text: |
      On a phone, first open the side menu: two lines at the top left.

      Press your name (1) and **Settings** (2). No account? Press the gear. Then **Data controls** (3). Switch off **Improve the model for everyone** (4). Already off? Leave it.
    image:
      src: media/shared/chatgpt/settings.svg
      alt: The settings of ChatGPT. 1 is your name at the bottom of the side menu. 2 is the line with a gear in the small menu. 3 is the section with a database sign. 4 is the first switch, still on, circled.
      marked: [Settings, Data controls, Improve the model for everyone]
    tip: 'On a phone, the gear without a word is at the foot of the side menu. On a computer, it is the line **Settings**. Without an account, the switch works only in that browser. If you change nothing, OpenAI may use your chats to train its AI. Switching it off keeps your chats as they are. A thumb up or down under an answer still lets OpenAI train on that chat.'
  - title: Use a temporary chat for private matters
    kind: do
    text: |
      No account? It is not there: press **I did it, next**.

      On a phone, open the side menu: two lines at the top left. Press the pencil (1), then the dashed speech bubble (2). Not there? Press the text field, then the bubble.

      Ask when the screen says **Temporary chat**.
    image:
      src: media/shared/chatgpt/temporary.svg
      alt: The ChatGPT page with an empty new chat. 1 is the pencil for a new chat in the side menu, circled. 2 is a speech bubble drawn with a dashed line at the top right, circled.
      marked: [pencil, dashed speech bubble]
      unmarked: {Temporary chat: later}
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Two rows. A yellow speech bubble with an arrow to your blue folder, and a red cross on the arrow. Below, the same bubble with an arrow to the company's building.
      lines:
        - Normally the counter files every talk in a folder with your name.
        - A temporary chat is not filed. Leave, and it is gone from your list.
        - OpenAI may still keep its own copy for up to 30 days.
        - So nothing goes into your folder, but it is not a secret.
    tip: A temporary chat is not saved in your chat list or used for training. OpenAI may still keep a copy for up to 30 days, for safety reasons.
  - title: Delete chats you no longer need
    kind: do
    text: |
      No account? Press **I did it, finish**. Phone: open the side menu (two lines, top left). Computer: point the mouse at the chat.

      Press the three dots (1), **Delete** (2). No dots on a phone? Hold your finger on the chat's name. Keep its files? Untick the box about files. Then **Delete chat**: it cannot be undone.
    image:
      src: media/shared/chatgpt/delete.svg
      alt: The list of chats in the side menu of ChatGPT. The number 1 marks the three dots next to a chat; they are circled. The number 2 marks the line with a bin in the small menu; it is circled.
      marked: [three dots, Delete]
      unmarked: {Delete chat: later}
    tip: |
      The box about files says **Also delete files uploaded or created in this chat**. The ChatGPT app works the same way. “Archive” only hides a chat. OpenAI erases a deleted chat from its systems within 30 days.

      All chats at once: **Settings**, **Data controls**, then **Delete all**. You cannot get them back. In the iPhone app the button is **Delete all chats**, in the Android app **Clear chat history**.
---
ChatGPT is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. ChatGPT also sells paid plans. You do not need one to learn.

The pictures are drawings of ChatGPT's screen on a computer, without its words. The marked spot is where you press.

Apps change often. A button has a different name on your screen? Look for the one that does the same thing.
