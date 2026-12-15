---
# Facts checked 2026-12-14 on Anthropic's help pages (not learner text):
# - A phone number is required for every new account: a six-digit code by text message, "Verify code",
#   the number cannot be changed later: https://support.claude.com/en/articles/8287232
# - 18 or older: https://support.claude.com/en/articles/15171100-age-assurance-on-claude
# - Voice mode on every plan, the free one included: on the web a sound wave symbol in the lower right
#   corner of the chat window and "Stop"; in the phone app the sound wave symbol next to the microphone;
#   spoken language under Settings > Capabilities > Voice; no list of languages is published:
#   https://support.claude.com/en/articles/11101966-use-voice-mode
# - Photos: "+" in the lower left corner of the chat box, "Add files or photos"; phone app: "+", then
#   "Camera", "Photos" or "Files": https://support.claude.com/en/articles/8241126-upload-files-to-claude
# - Training: your name > Settings > Privacy > the switch under "Help Improve our AI models" (older
#   pages call it "Help improve Claude"):
#   https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings
# - Kept up to 5 years for training when allowed; feedback (thumbs) kept 5 years; a deleted chat is
#   erased from the back end within 30 days:
#   https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data
# - Incognito chat: the ghost icon in the upper right corner of a new chat, a black border and the
#   label "Incognito chat", "x" to close; not in the history, not used for training, kept 30 days, on
#   every plan: https://support.claude.com/en/articles/12260368-use-incognito-chats
# - Delete: "⋮" > Delete > Delete (web); touch and hold > Delete (iPhone); open the chat, "⋮" > Delete
#   (Android); several: claude.ai/recents, "⋮" > Select > Select all > Delete:
#   https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation
# - Menu languages (11, listed in the introduction):
#   https://support.claude.com/en/articles/10769299-what-languages-does-claude-support
# - Not read off a real screen (nobody signed up to write this lesson): the words on the sign-up
#   buttons. Check them: capture/manual/ai-providers.md.
# - Every picture is a wordless drawing of a generic AI app (public/media/shared/ai/chat-*.svg).
# Translators: if Claude's menus exist in your language, write each bold button name as your screen
# shows it. If not, keep the English names: that is what your readers see. Then change the last
# paragraph of the introduction to say so.
# Country: step 3 warning ("codes from your bank": a fork may name its national e-ID or bank code app).
id: 18-claude
status: published
order: 18
group: ai
title: Start with Claude
summary: Open Claude, create a free account, ask by typing, by voice or with a photo. Then switch off training on your chats and learn to delete them.
minutes: 20
level: beginner
reviewed: 2026-12-14
short:
  - Claude is an AI app from the company Anthropic. It is free with an account. Open **claude.ai**.
  - To sign up you need an email address and a mobile phone for a code. You must be 18 or older.
  - Ask in plain words. Type, speak (the button with sound waves) or add a photo (the plus sign).
  - 'Switch off training on your chats: **Settings**, **Privacy**, **Help improve Claude**.'
  - Never type passwords, card numbers or ID numbers. For a private question, use the incognito chat (the ghost sign).
explain:
  image: media/shared/explain/counter-third.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The third helper, under the triangle, is yellow. The other three are grey. A person looks at them.
  lines:
    - Claude is one of four counters in the same hall. This one belongs to the company Anthropic.
    - It serves only people who have signed up, with an email address and a mobile phone.
    - The counter keeps a folder of your talks, so you can carry on later.
    - Whether it learns from that folder is a switch. Check it on the first day.
steps:
  - title: Open Claude
    text: |
      Claude is an AI app from the company Anthropic. You ask in plain words, and it answers in writing or aloud.

      In the address bar of your browser, type **claude.ai** and press the Enter key.
    image:
      src: media/shared/ai/chat-open.svg
      alt: A browser window. The address bar at the top is circled. On the page under it there is a text field for a question.
    tip: On a phone you can install the app instead. In the app store its name is Claude by Anthropic. Apps with similar names exist.
  - title: Create a free account
    text: |
      Claude does not answer without an account. The account is free.

      Type your email address, or choose a Google account you already have. Then do what the screens ask.

      Claude asks for your mobile phone number and sends a six-digit code by text message. Type the code and press **Verify code**.
    image:
      src: media/shared/ai/chat-sign-up.svg
      alt: A sign-up window with two wide buttons. One shows a person, for an account you already have. The other shows an envelope, for an email address. Both are circled.
    tip: No email address yet? [Create one first](lesson:01-email). An offer to pay for a bigger plan? You do not need it. Close that window.
    warning: You must be 18 or older. The phone number cannot be changed later, so use your own.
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
      The text field has a button with sound waves. On a computer it is in the lower right corner. In the phone app it is next to the microphone.

      Press it and speak. Claude answers aloud. To stop on a computer, press **Stop**.

      The first time, your browser or phone asks to use the microphone. Allow it.
    image:
      src: media/shared/ai/chat-voice.svg
      alt: The text field of the AI app. On its right, the microphone and the round button with sound waves are circled together.
    tip: Voice does not work equally well in every language yet. Does Claude mishear you? Type instead. The spoken language is set in **Settings**, **Capabilities**, **Voice**.
  - title: Ask about a photo
    text: |
      Claude can look at a photo: a plant, a broken part, a letter, an error on a screen.

      Press the plus sign (**+**) in the lower left corner of the text field. On a computer, choose **Add files or photos**. In the phone app, choose **Camera** or **Photos**.

      Then write what you want to know, and press the button with the arrow. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: media/shared/ai/chat-plus.svg
      alt: The text field of the AI app. The plus sign at its left end is circled.
    tip: 'A whole lesson on this, with a letter as the example: [Photo of a letter: ask AI](lesson:06-letter-photo).'
    warning: Look at the photo before you send it. Cover names, addresses and document numbers that Claude does not need.
  - title: Switch off training on your chats
    text: |
      Anthropic may use your chats to train its AI while the switch for that is on. Check it. Your chats stay as they are.

      Press your name. On a computer it is in the lower left corner. Press **Settings**, then **Privacy**.

      Find **Help improve Claude** (on some screens **Help improve our AI models**) and switch it off.
    image:
      src: media/shared/ai/chat-training-off.svg
      alt: The settings of the AI app. In a list of switches, the first one is turned off and circled.
    tip: With the switch on, Anthropic may keep your chats for training for up to five years.
    warning: A thumbs up or a thumbs down under an answer sends that chat to Anthropic as feedback. It is then kept for five years.
  - title: Use a temporary chat for private matters
    text: |
      Claude calls its temporary chat an incognito chat. It is not saved in your list of chats, and it is not used for training.

      Start a new chat. In the upper right corner, press the ghost sign. A black border and the words **Incognito chat** show that it is on.

      Ask as usual. To finish, press the **x** in the upper right corner.
    image:
      src: media/shared/ai/chat-temporary.svg
      alt: The AI app with an empty new chat. At the top, a speech bubble drawn with a dashed line is circled. A dashed line runs around the chat.
    explain:
      image: media/shared/explain/not-filed.svg
      alt: A person talks to a helper at a counter. The speech bubble is drawn with a broken line. On the shelves behind the helper stand many folders. One is blue, and it stays closed.
      lines:
        - Normally the counter files every talk in a folder with your name on it.
        - An incognito chat is a talk that is not filed. When you close it, it is gone from your list.
        - Anthropic still keeps its own copy for 30 days.
        - So nothing goes into your folder, but it is not a secret.
    tip: Anthropic still keeps an incognito chat for 30 days.
    warning: Incognito does not mean secret. Passwords, bank codes and ID numbers do not belong here either.
  - title: Delete chats you no longer need
    text: |
      Your chats are listed in the side menu. Find the chat you want to remove.

      On a computer: point at it, press the three dots (**⋮**), then **Delete**, and **Delete** once more.

      On an iPhone: press and hold the chat, then press **Delete**. On an Android phone: open the chat, press **⋮** at the top right, then **Delete**.
    image:
      src: media/shared/ai/chat-delete.svg
      alt: The list of chats in the side menu. The number 1 marks the three dots next to a chat. The number 2 marks the line with a bin in the small menu.
    tip: 'Several at once, on a computer: open **claude.ai/recents**. Press **⋮** next to a chat, then **Select**, **Select all** and **Delete**.'
    warning: A deleted chat cannot be brought back. Anthropic erases it from its systems within 30 days.
---
Claude is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. Anthropic also sells paid plans. You do not need one to learn.

The pictures are simple drawings. The real app has more words on the screen, but the buttons sit in much the same places.

Apps change often. A button has another name on your screen? Look for the one that does the same thing.

Claude's menus exist in English, French, German, Hindi, Indonesian, Italian, Japanese, Korean, Portuguese and Spanish. You can write to it in any language.
