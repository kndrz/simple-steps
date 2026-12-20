---
# Facts checked 2026-12-14 on Microsoft's help pages (not learner text). This is the free Copilot for
# a personal Microsoft account, not Microsoft 365 Copilot for work.
# - Free; "Sign in isn't required, but signing in with your personal account gives you access to chat
#   history, image creation, longer conversations, voice interactions":
#   https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365.
# - Address: copilot.microsoft.com answers with a redirect to copilot.com (checked with a plain
#   request); Microsoft's pages name both, and copilot.cloud.microsoft too.
# - The Open key goes to copilot.com (2026-12-19; it was copilot.microsoft.com, which redirects there).
# - First visit, signed out (Chromium without an account from the EU, lt-LT and en-GB, 2026-12-19):
#   copilot.com shows a page "Sign into Copilot", not the chat. On a computer it has a black "Sign in"
#   button; on a phone (412 px) a round account button at the top right whose label "Sign in" is hidden
#   (aria-label "Sign in"), "Download the app" (opens the app store) and sometimes "Upgrade Copilot".
#   Its FAQ says "Microsoft Copilot is free with a signed-in Microsoft account", while the help page above
#   still says sign-in isn't required. Maybe an effect of a data-centre address: check on a real phone
#   at home (capture/manual/ai-providers.md). Steps 1 and 2 name these buttons; nothing else relies on it.
#   Seen again 2026-12-20 (clarity round 3, lt-LT and en-GB, phone, iPhone and computer): only "Sign into
#   Copilot", and its "Go to Chat" also leads to login.microsoftonline.com. So step 7 no longer sends the
#   learner to sign out to ask in private (they may find no chat at all and must sign in again): it asks
#   signed in, then deletes that chat in step 8, a way that works either way.
#   Its sign-in link opens login.microsoftonline.com ("No account? Create one!", "Next"); the step 2
#   picture is that page, reached through copilot.com's own key (capture/19-copilot.ts, 2026-12-20).
# - Cookie strip (step 1 text): copilot.com shows Microsoft's strip "Accept" / "Reject" / "Manage cookies"
#   (Chromium without an account, en-GB and lt-LT, checked 2026-12-19).
# - A new Copilot app for web, desktop and phones since 2026-08-18. Its controls: Settings >
#   Personalization > "Saved memories" ("Manage" > "Delete all memories"), "One shared experience",
#   "Web search", "Allow ads personalization". Delete one chat: Chats list > "...More" > "Delete":
#   https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls
# - "Prompts, responses, and your file contents when using the Microsoft Copilot app aren't used to
#   train foundation models": https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history
# - The older app: profile > Privacy > "Training on conversation activity" and "Training on voice
#   conversations": https://support.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-privacy-controls
# - Signed out: no personalization, and no training on those chats (written for the older app):
#   https://support.microsoft.com/en-us/topic/privacy-faq-for-microsoft-copilot-27b3a435-8dc9-4b55-9a4b-58eeb9647a7f
# - Delete everything: the privacy dashboard (account.microsoft.com/privacy) > Copilot > "Your Copilot app
#   activity history" > "Copilot apps" (copilot.microsoft.com) and "Copilot in Microsoft 365 apps" (it holds
#   "Chat in the Microsoft Copilot app") > "Delete all activity history" > "Clear" (read 2026-12-20; which one
#   holds copilot.com's chats in the renewed app is not said, so the step 8 tip names both):
#   https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard
# - Voice: "Select the Voice icon in the message composer", the Microphone icon mutes, the X icon ends,
#   sessions have a time limit (read again 2026-12-20):
#   https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-voice-features-in-microsoft-365-copilot
# - No temporary or private chat is described on any of these pages (step 7 says so).
# - Not on a help page: the words on the sign-in button (read live instead), the plus sign and its menu
#   (the consumer page "File upload in Microsoft Copilot" now opens a page on file formats, 2026-12-20).
#   So reviewed: stays at 2026-12-14: **+** was not confirmed again in round 3.
#   Nobody signed in to write this lesson. Check them on a real screen: capture/manual/ai-providers.md.
# - Pictures: step 2 is Microsoft's real sign-in page, made by capture/19-copilot.ts in each language.
#   copilot.microsoft.com sends a script to a page for companies, and nobody signed up: the other
#   pictures are drawings of Copilot's own layout without its words (public/media/shared/copilot/).
#   Where the settings and your name sit is drawn as in the app before the renewal: check it on a
#   real screen (capture/manual/ai-providers.md).
# Translators: write each bold button name as the app shows it in your language. Where you cannot
# see the screen, say what the button does and keep the English name next to it.
id: 19-copilot
status: published
translatedFrom: {lang: lt, source: "fa8460ac0787"}
countryChecked: [step 3 warning]
unverified: copilot.com's first page and Microsoft's sign-in page were read live, signed out (2026-12-20); what follows Next, the plus sign and its menu, and where your name and the settings sit come from Microsoft's help pages and the older app; nobody signed in to write this lesson (capture/manual/ai-providers.md)
order: 19
group: ai
title: Start with Copilot
summary: Open Microsoft Copilot, ask by typing, by voice or with a photo. Then switch off what it keeps about you and learn to delete your chats.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-14
short:
  - Copilot is an AI app from the company Microsoft. Asking by typing is free. Press **Open copilot.com** below. A strip about cookies? Press **Reject**.
  - It may answer without signing in, or ask you to sign in first. A free Microsoft account saves your chats and adds voice.
  - Ask in plain words. Type, speak (the voice button) or add a photo (the plus sign).
  - Microsoft says that chats in the new Copilot app do not train its AI models. Even so, switch off **Saved memories** and **Allow ads personalization**.
  - 'Never type passwords, card numbers or ID numbers. Copilot has no temporary chat: after a private question, delete that chat.'
open: https://copilot.com
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The fourth helper, under the diamond, is yellow. The other three are grey. A person looks at them.
  lines:
    - Copilot is one of the four counters. This one is Microsoft's.
    - It may answer simple questions without asking who you are.
    - Signed in to Windows or Outlook? It already keeps your talks.
    - 'Notes about you, ads from your talks: you can switch both off.'
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: '"codes from your bank": a fork may name its national e-ID or bank code app'
steps:
  - title: Open Copilot
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    text: |
      Press **Open copilot.com**: Copilot opens in a new tab. A window about cookies? Press **Reject**. You see “Sign into Copilot”? You sign in at step 2.

      Do not press “Download the app” or “Upgrade Copilot”: you need neither.
    image:
      src: media/shared/copilot/open.svg
      alt: A browser window. The address bar at the top shows copilot.com and is circled. Under it is the Copilot page with a text field for a question at the bottom.
    tip: 'Copilot is an AI app from the company Microsoft. You ask in plain words, and it answers in writing or aloud. You can also install it on Windows and on phones: then check that the maker is Microsoft.'
  - title: Sign in with a Microsoft account
    kind: do
    away: notice
    text: |
      Press **Sign in**. On a phone, **Sign in** may be the round button at the top right.

      On Microsoft's page **Sign in**, type the email address you use for Windows or Outlook, then press **Next**. Then your password, or a code from your mail. No account? Press **Create one!**
    image:
      src: third-party/en/19-copilot/2.webp
      alt: Microsoft's page Sign in. The field for an email address is circled. Under it, an arrow points at the link Create one!
      marked: [Create one!]
      credit: Microsoft is a trademark of the Microsoft group of companies.
    tip: 'A free Microsoft account saves your chats and adds voice and longer conversations. Without signing in, Copilot can answer simple questions, but nothing is saved. No email address yet? [Create one first](lesson:01-email). An offer to pay for a bigger plan? You do not need it. Close that offer.'
  - title: Ask your first question
    kind: do
    text: |
      Press the text field and write your question the way you would ask a person. For example:

      **What can I cook from potatoes, eggs and an onion?**

      Then press the button with an arrow.
    image:
      src: media/shared/copilot/send.svg
      alt: The Copilot page with a question typed in the text field. At the right end of the field, the round button with an arrow is circled.
    tip: The answer appears after a few seconds. Too long? Write **Shorter.** More about asking is in the lesson [Your first question to AI](lesson:05-first-ai-question).
    warning: Never type passwords, your bank card number, your ID number or codes from your bank.
  - title: Talk instead of typing
    kind: do
    text: |
      For voice, you must be signed in. Press the voice button on the right of the text field: a microphone or sound waves. The first time, your browser asks to use the microphone: allow it.

      Copilot greets you. Speak, and it answers aloud. To end, press the **X**.
    image:
      src: media/shared/copilot/voice.svg
      alt: The Copilot page. At the right end of the text field, the microphone button is circled.
      marked: [microphone]
    tip: During the conversation, another microphone button mutes you until you press it again. A voice conversation has a time limit and can end by itself. Typing still works.
  - title: Ask about a photo
    kind: do
    text: |
      Press the plus sign (**+**). Choose the line for adding a photo or a file, then the photo.

      Write your question and press the button with the arrow. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: media/shared/copilot/plus.svg
      alt: The Copilot page. The plus sign at the left end of the text field is circled.
      marked: [+]
    tip: 'Copilot can look at a plant, a broken part, a letter or an error on a screen. It may ask you to sign in before it takes a photo. A whole lesson on photos: [Photo of a letter: ask AI](lesson:06-letter-photo).'
    warning: Before you send the photo, cover names, addresses and document numbers on it.
  - title: Switch off memory and personalised ads
    kind: do
    text: |
      On a phone, first open the menu at the top left. Press your name, then **Settings** and **Personalization** (1).

      Switch off both (2): **Saved memories** and **Allow ads personalization**.
    image:
      src: media/shared/copilot/settings.svg
      alt: The settings of Copilot. The number 1 marks the section with a person sign. The number 2 marks two switches, still on and circled together.
      marked: [Personalization, Saved memories, Allow ads personalization]
    tip: |
      **Saved memories** are the details Copilot keeps about you. **Allow ads personalization** lets ads use your chats. There is no training switch: Microsoft says chats in the new Copilot app do not train its AI models. **Settings** is the line with a gear.

      Want to delete what is already saved too? That is up to you: press **Manage**, then **Delete all memories**. It cannot be undone.

      No **Personalization**? Then your Copilot is the older one: open **Privacy** in the profile menu. There, switch off **Training on conversation activity** and **Training on voice conversations**.
  - title: For private matters, ask, then delete
    kind: do
    text: |
      Copilot has no temporary chat. Ask your private question as in step 3: write it and press the button with an arrow.

      Once you have the answer, delete that chat: that is step 8.
    image:
      src: media/shared/copilot/send.svg
      alt: The Copilot page with a question typed in the text field. At the right end of the field, the round button with an arrow is circled.
    tip: Signed out, Copilot may not let you ask at all, only ask you to sign in again. So the surest way is to ask signed in and delete the chat afterwards. Switched off **Saved memories** in step 6? Then Copilot keeps nothing about you from this chat.
    warning: Deleted or not, do not type passwords or codes here either.
  - title: Delete chats you no longer need
    kind: do
    text: |
      Your chats are in the **Chats** list on the left. On a phone, first open the menu at the top left.

      Next to the chat you want to remove, press the three dots, **More** (1), then **Delete** (2). On a computer, the dots show when the mouse is over the chat.
    image:
      src: media/shared/copilot/delete.svg
      alt: The list of chats in the side menu of Copilot. The number 1 marks the three dots next to a chat; they are circled. The number 2 marks the line with a bin in the small menu; it is circled.
      marked: [More, Delete]
    tip: 'All chats at once: open [account.microsoft.com/privacy](https://account.microsoft.com/privacy) and sign in. Find **Copilot**. Under **Copilot apps**, and again under **Copilot in Microsoft 365 apps**, press **Delete all activity history**, then **Clear**.'
---
Copilot is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. Microsoft also sells paid plans. You do not need one to learn.

The picture of step 2 shows Microsoft's real sign-in page. The others are drawings of Copilot's screen without its words. The marked spot is where you press.

Apps change often. A button has a different name on your screen? Look for the one that does the same thing.

Microsoft renewed the Copilot app in 2026. This lesson describes the new one.
