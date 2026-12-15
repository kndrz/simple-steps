---
# Facts checked 2026-12-14 on Google's help pages (not learner text):
# - Signing in, "Add files", "New chat", "Temporary chat" (next to New chat; personal accounts only);
#   signed out only simple text questions work, on some devices, and the Android app needs an account:
#   https://support.google.com/gemini/answer/13275745
# - Gemini Live: phone app only ("At the bottom, tap Live", "End"), not in the web app, rolled out
#   gradually: https://support.google.com/gemini/answer/15274899
# - History and training: Settings > Gemini History (phone app: Menu > Settings > History under
#   "Data & privacy"), the box "Chat content including text & uploads" (on by default for adults),
#   "Turn off"; History itself: "On" > "Turn off"; chats are still kept "for around two months";
#   delete: "Delete" > "All time": https://support.google.com/gemini/answer/13278892
# - Temporary chats: not used for training, kept "around two months"; chats read by reviewers are
#   kept up to three years: Gemini Apps Privacy Hub, https://support.google.com/gemini?p=gaph_temp
# - Delete one chat: More > Delete (computer); Menu, touch and hold, Delete (phone app):
#   https://support.google.com/gemini/answer/13666746
# - Not on a help page: the microphone in the text field of the website and the look of the
#   "Add files" button (steps 4 and 5 name them by their signs).
#   Nobody signed in to write this lesson. Check the words on a real screen: capture/manual/ai-providers.md.
# - Every picture is a wordless drawing of a generic AI app (public/media/shared/ai/chat-*.svg).
# Translators: Google's help pages exist in most languages (add ?hl=<code> to the addresses above).
# Write each bold button name as your language's page shows it.
# Country: step 3 warning ("codes from your bank": a fork may name its national e-ID or bank code app).
id: 17-gemini
status: published
order: 17
group: ai
title: Start with Gemini
summary: Open Gemini with your Google account, ask by typing, by voice or with a photo. Then switch off training on your chats and learn to delete them.
minutes: 20
level: beginner
reviewed: 2026-12-14
short:
  - Gemini is an AI app from the company Google. It is free with a Google account. Open **gemini.google.com**.
  - Do you have Gmail or an Android phone? Then you already have a Google account.
  - Ask in plain words. Type, speak (the microphone, or **Live** in the phone app) or add a photo (**Add files**).
  - 'Switch off training on your chats: **Settings**, **Gemini History**, untick **Chat content including text & uploads**.'
  - Never type passwords, card numbers or ID numbers. For a private question, use **Temporary chat**.
explain:
  image: media/shared/explain/counter-second.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The second helper, under the square, is yellow. The other three are grey. A person looks at them.
  lines:
    - Gemini is one of four counters in the same hall. This one belongs to Google.
    - You have Gmail or an Android phone? Then you are already a customer here.
    - The counter keeps a folder of your talks and learns from it, until you tell it not to.
    - Staff read some of the talks. Say nothing a stranger should not hear.
steps:
  - title: Open Gemini
    text: |
      Gemini is an AI app from the company Google. You ask in plain words, and it answers in writing or aloud.

      In the address bar of your browser, type **gemini.google.com** and press the Enter key.
    image:
      src: media/shared/ai/chat-open.svg
      alt: A browser window. The address bar at the top is circled. On the page under it there is a text field for a question.
    tip: On an Android phone the Gemini app may already be there. If not, install it from the app store. Check that the maker is Google.
  - title: Sign in with your Google account
    text: |
      Gemini needs a Google account for almost everything: saved chats, photos, voice.

      Do you have Gmail or an Android phone? Then you already have one. Press **Sign in** and choose your account.

      Gemini is free. It does not ask for a bank card.
    image:
      src: media/shared/ai/chat-sign-up.svg
      alt: A sign-up window with two wide buttons. One shows a person, for an account you already have. The other shows an envelope, for an email address. Both are circled.
    tip: No Google account yet? [Create an email address](lesson:01-email). In that lesson you make one. An offer to pay for a bigger plan? You do not need it. Close that window.
  - title: Ask your first question
    text: |
      Press the text field at the bottom. Write your question the way you would ask a person. For example:

      **What can I cook from potatoes, eggs and an onion?**

      Then press the button with an arrow, on the right of the field. The answer appears after a few seconds.
    image:
      src: media/shared/ai/chat-send.svg
      alt: The AI app with a question typed in the text field. On the right of the field, the round button with an arrow is circled.
    tip: Answer too long? Write **Shorter.** More about asking is in [your first question to AI](lesson:05-first-ai-question).
    warning: Never type passwords, your bank card number, your ID number or codes from your bank.
  - title: Talk instead of typing
    text: |
      On a computer: press the microphone in the text field and speak. Your words become text. Send them as usual.

      In the Gemini app on a phone: press **Live** at the bottom of the screen. This is a spoken conversation. Gemini answers aloud. To stop, press **End**.

      The first time, your browser or phone asks to use the microphone. Allow it.
    image:
      src: media/shared/ai/chat-voice.svg
      alt: The text field of the AI app. On its right, the microphone and the round button with sound waves are circled together.
    tip: '**Live** works in the phone app only, not on the website. Google adds it step by step, so your phone may not have it yet.'
  - title: Ask about a photo
    text: |
      Gemini can look at a photo: a plant, a broken part, a letter, an error on a screen.

      Press the plus sign (**Add files**) in the text field. Pick the photo, as the screen shows.

      Then write what you want to know, and press the button with the arrow. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: media/shared/ai/chat-plus.svg
      alt: The text field of the AI app. The plus sign at its left end is circled.
    tip: 'A whole lesson on this, with a letter as the example: [Photo of a letter: ask AI](lesson:06-letter-photo).'
    warning: Look at the photo before you send it. Cover names, addresses and document numbers that Gemini does not need.
  - title: Switch off training on your chats
    text: |
      By default, Google may use your chats to train its AI. You can switch that off. Your chats stay as they are.

      On a computer: press **Settings**, then **Gemini History**. In the phone app: press **Menu**, then **Settings**, then **History**.

      Untick **Chat content including text & uploads**. Then press **Turn off**.
    image:
      src: media/shared/ai/chat-training-off.svg
      alt: The settings of the AI app. In a list of switches, the first one is turned off and circled.
    tip: Do you want no list of chats at all? In **Gemini History**, press **On** near the top, then **Turn off**. Google still keeps chats for about two months.
    warning: People who work for Google read some chats. A chat they have read is kept for up to three years. Never write what a stranger should not see.
  - title: Use a temporary chat for private matters
    text: |
      A temporary chat does not appear in your list of chats, and it is not used for training.

      Next to **New chat**, press **Temporary chat**. On a phone, press **Menu** first. Then ask as usual.

      When you leave the chat, you cannot open it again.
    image:
      src: media/shared/ai/chat-temporary.svg
      alt: The AI app with an empty new chat. At the top, a speech bubble drawn with a dashed line is circled. A dashed line runs around the chat.
    explain:
      image: media/shared/explain/not-filed.svg
      alt: A person talks to a helper at a counter. The speech bubble is drawn with a broken line. On the shelves behind the helper stand many folders. One is blue, and it stays closed.
      lines:
        - Normally the counter files every talk in a folder with your name on it.
        - A temporary chat is a talk that is not filed. When you leave, you cannot open it again.
        - Google still keeps its own copy for about two months.
        - So nothing goes into your folder, but it is not a secret.
    tip: Google still keeps a temporary chat for about two months, to run and protect the service.
    warning: Temporary does not mean secret. Passwords, bank codes and ID numbers do not belong here either.
  - title: Delete chats you no longer need
    text: |
      Your chats are listed in the side panel. If it is hidden, press **Menu** at the top.

      On a computer: point at the chat, press **More** (three dots), then **Delete**.

      In the phone app: press and hold the chat, then press **Delete**.
    image:
      src: media/shared/ai/chat-delete.svg
      alt: The list of chats in the side menu. The number 1 marks the three dots next to a chat. The number 2 marks the line with a bin in the small menu.
    tip: 'All chats at once: open **Gemini History**, press **Delete** above the list, then **All time**.'
    warning: Deleting removes a chat from your account. Chats that people working for Google have already read are kept anyway.
---
Gemini is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. Google also sells paid plans. You do not need one to learn.

The pictures are simple drawings. The real app has more words on the screen, but the buttons sit in much the same places.

Apps change often. A button has another name on your screen? Look for the one that does the same thing.
