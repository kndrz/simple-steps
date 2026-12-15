---
# Facts checked 2026-12-14 on Microsoft's help pages (not learner text). This is the free Copilot for
# a personal Microsoft account, not Microsoft 365 Copilot for work.
# - Free; "Sign in isn't required, but signing in with your personal account gives you access to chat
#   history, image creation, longer conversations, voice interactions":
#   https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365.
# - Address: copilot.microsoft.com answers with a redirect to copilot.com (checked with a plain
#   request); Microsoft's pages name both, and copilot.cloud.microsoft too.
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
# - Delete everything: the privacy dashboard (account.microsoft.com/privacy) > Copilot > Copilot apps >
#   "Delete all activity history" > "Clear":
#   https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard
# - Voice: "Select the Voice icon in the message composer", the Microphone icon mutes, the X icon ends,
#   sessions have a time limit:
#   https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-voice-features-in-microsoft-365-copilot
# - No temporary or private chat is described on any of these pages (step 7 says so).
# - Not on a help page: the words on the sign-in button, the menu of the plus sign, signing out.
#   Nobody signed in to write this lesson. Check them on a real screen: capture/manual/ai-providers.md.
# - Every picture is a wordless drawing of a generic AI app (public/media/shared/ai/chat-*.svg).
# Translators: write each bold button name as the app shows it in your language. Where you cannot
# see the screen, say what the button does and keep the English name next to it.
# Country: step 3 warning ("codes from your bank": a fork may name its national e-ID or bank code app).
id: 19-copilot
status: published
order: 19
group: ai
title: Start with Copilot
summary: Open Microsoft Copilot, ask by typing, by voice or with a photo. Then switch off what it keeps about you and learn to delete your chats.
minutes: 20
level: beginner
reviewed: 2026-12-14
short:
  - Copilot is an AI app from the company Microsoft. Asking by typing is free. Open **copilot.microsoft.com**.
  - It answers without signing in. A free Microsoft account saves your chats and adds voice.
  - Ask in plain words. Type, speak (the voice button) or add a photo (the plus sign).
  - Microsoft says that chats in the new Copilot app do not train its AI models. Still switch off **Saved memories** and **Allow ads personalization**.
  - Never type passwords, card numbers or ID numbers. Copilot has no temporary chat. For a private question, ask without signing in.
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The fourth helper, under the diamond, is yellow. The other three are grey. A person looks at them.
  lines:
    - Copilot is one of four counters in the same hall. This one belongs to Microsoft.
    - It answers simple questions without asking who you are.
    - You sign in to Windows or Outlook? Then you are already a customer, and the counter keeps your talks.
    - It also keeps notes about you, and its adverts use your talks. You can switch both off.
steps:
  - title: Open Copilot
    text: |
      Copilot is an AI app from the company Microsoft. You ask in plain words, and it answers in writing or aloud.

      In the address bar of your browser, type **copilot.microsoft.com** and press the Enter key.
    image:
      src: media/shared/ai/chat-open.svg
      alt: A browser window. The address bar at the top is circled. On the page under it there is a text field for a question.
    tip: The address then changes to **copilot.com**. That is the same Microsoft page. Copilot is also an app for Windows and for phones. Check that the maker is Microsoft.
  - title: Sign in with a Microsoft account
    text: |
      Copilot answers simple questions without signing in. Then nothing is saved.

      A free Microsoft account saves your chats and adds voice and longer conversations. Press the button for signing in (**Sign in**).

      Do you sign in to Windows or Outlook with an email address? That is a Microsoft account, and it works here. If you have none, the same screen lets you create one with your email address.
    image:
      src: media/shared/ai/chat-sign-up.svg
      alt: A sign-up window with two wide buttons. One shows a person, for an account you already have. The other shows an envelope, for an email address. Both are circled.
    tip: No email address yet? [Create one first](lesson:01-email). An offer to pay for a bigger plan? You do not need it. Close that window.
  - title: Ask your first question
    text: |
      Press the text field. Write your question the way you would ask a person. For example:

      **What can I cook from potatoes, eggs and an onion?**

      Then press the button with an arrow, on the right of the field. The answer appears after a few seconds.
    image:
      src: media/shared/ai/chat-send.svg
      alt: The AI app with a question typed in the text field. On the right of the field, the round button with an arrow is circled.
    tip: Answer too long? Write **Shorter.** More about asking is in [your first question to AI](lesson:05-first-ai-question).
    warning: Never type passwords, your bank card number, your ID number or codes from your bank.
  - title: Talk instead of typing
    text: |
      In the text field, press the voice button: a microphone or sound waves, on the right. Copilot greets you aloud. Then speak.

      This is a spoken conversation. Copilot answers aloud. The microphone button switches your microphone off and on. To end, press the **X**.

      The first time, your browser or phone asks to use the microphone. Allow it.
    image:
      src: media/shared/ai/chat-voice.svg
      alt: The text field of the AI app. On its right, the microphone and the round button with sound waves are circled together.
    tip: Voice needs a Microsoft account. A voice conversation has a time limit and can end by itself. Typing still works.
  - title: Ask about a photo
    text: |
      Copilot can look at a photo: a plant, a broken part, a letter, an error on a screen.

      Press the plus sign (**+**) next to the text field. Choose the line for adding a photo or a file, and pick the photo.

      Then write what you want to know, and press the button with the arrow. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: media/shared/ai/chat-plus.svg
      alt: The text field of the AI app. The plus sign at its left end is circled.
    tip: 'Copilot may ask you to sign in before it takes a photo. A whole lesson on photos: [Photo of a letter: ask AI](lesson:06-letter-photo).'
    warning: Look at the photo before you send it. Cover names, addresses and document numbers that Copilot does not need.
  - title: Switch off memory and personal adverts
    text: |
      Microsoft says that chats in the new Copilot app are not used to train the AI models behind it. So there is no training switch.

      Two other switches are worth a look. Press **Settings**, then **Personalization**.

      Switch off **Saved memories**. Copilot then stops keeping details about you. Switch off **Allow ads personalization**. Adverts then stop using your chats.
    image:
      src: media/shared/ai/chat-training-off.svg
      alt: The settings of the AI app. In a list of switches, the first one is turned off and circled.
    tip: An older Copilot app has **Privacy** in the profile menu instead. There, switch off **Training on conversation activity** and **Training on voice conversations**.
    warning: Switching off does not delete what Copilot has already saved about you. Next to **Saved memories**, press **Manage**, then **Delete all memories**.
  - title: For private matters, ask without signing in
    text: |
      Copilot has no temporary chat. The closest thing is to ask without signing in.

      Sign out in the profile menu. Or open copilot.microsoft.com in a private window of your browser.

      Then ask your question. Nothing is saved to an account, and Copilot does not adapt its answers to you.
    image:
      src: media/shared/ai/chat-temporary.svg
      alt: The AI app with an empty new chat. At the top, a speech bubble drawn with a dashed line is circled. A dashed line runs around the chat.
    tip: Copilot may ask you to sign in after a few questions. You can stop there. Or sign in, ask, and delete the chat afterwards.
    warning: Not signed in does not mean secret. Passwords, bank codes and ID numbers do not belong here either.
  - title: Delete chats you no longer need
    text: |
      Your chats are in the **Chats** list on the left. On a phone, open the menu first to see it.

      Find the chat you want to remove. Next to it, press **More** (three dots), then **Delete**.
    image:
      src: media/shared/ai/chat-delete.svg
      alt: The list of chats in the side menu. The number 1 marks the three dots next to a chat. The number 2 marks the line with a bin in the small menu.
    tip: 'All chats at once: open **account.microsoft.com/privacy** and sign in. Find **Copilot**, then **Copilot apps**. Press **Delete all activity history**, then **Clear**.'
---
Copilot is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. Microsoft also sells paid plans. You do not need one to learn.

The pictures are simple drawings. The real app has more words on the screen, but the buttons sit in much the same places.

Apps change often. A button has another name on your screen? Look for the one that does the same thing.

Microsoft renewed the Copilot app in 2026. This lesson describes the new one.
