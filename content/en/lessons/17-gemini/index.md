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
# - Seen 2026-12-18 in a phone-sized browser (Android and iPhone sizes, signed out): Menu (three lines)
#   at the top left, the plus at the left and the microphone at the right of the text field.
# - Cookie window (short version line 1, step 1 text): gemini.google.com opened signed out from the EU
#   shows Google's cookie window, button "Reject all" (checked live 2026-12-19, as on google.com).
#   Translating: use the words Google shows in your language, or drop the line where no such window shows.
# - Checked 2026-12-19 by curl: "Add files" opens Photos / Camera / Files on a phone's browser, "Upload
#   files" on a computer (the help page writes "Upload Files"), https://support.google.com/gemini/answer/14903178;
#   in a phone's browser the training box is under Menu > Settings > History,
#   https://support.google.com/gemini/answer/13278892 (Android); "Even if your settings do not allow
#   generative AI model training on your chat content … human reviewers" (Privacy Hub, gaph_temp above).
#   The help pages do not say whether deleting one chat asks again, so step 8 says "if it asks again".
# - Read 2026-12-20 (clarity round 3): live, signed out, a phone first shows Google's window with only
#   "Read more" (and "Sign in"); "Accept all" / "Reject all" / "More options" show after it (step 1, short
#   line 1). The plus says no word (its label is "Upload & tools"); a phone's menu "Camera" / "Photos" /
#   "Files", a computer's "Upload files": step 5 names the plus by its look. "Menu" is an icon of three lines
#   (label "Main menu"): steps 6 to 8 name it by its look. Google's help pages, fetched by curl the same day,
#   print Settings, Gemini History, History (Android, under "Data & privacy"), "Chat content including text &
#   uploads", Turn off, On, New chat, Temporary chat, More, Delete, All time, Live, End: every bold word was
#   read live or there, so reviewed: 2026-12-20. Nobody signed in: the signed-in screens stay to check.
# - Not on a help page: the microphone in the text field of the website and the look of the
#   "Add files" button (steps 4 and 5 name them by their signs).
#   Nobody signed in to write this lesson. Check the words on a real screen: capture/manual/ai-providers.md.
# - Pictures: steps 1 to 5 are the real page of gemini.google.com before signing in, made by
#   capture/17-gemini.ts in each language. Steps 6 to 8 need an account: they are drawings of
#   Gemini's own layout without its words (public/media/shared/gemini/). A person may replace them
#   with real screenshots: capture/manual/ai-providers.md.
# Translators: Google's help pages exist in most languages (add ?hl=<code> to the addresses above).
# Write each bold button name as your language's page shows it.
id: 17-gemini
status: published
translatedFrom: {lang: lt, source: "7da64f9b6816"}
countryChecked: [step 3 warning]
order: 17
group: ai
title: Start with Gemini
summary: Open Gemini with your Google account, ask by typing, by voice or with a photo. Then switch off AI training on your chats and learn to delete them.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-20
short:
  - Gemini is an AI app from the company Google, free with a Google account. Press **Open gemini.google.com** below. A window about cookies? Press **Reject all** (if it is not there, first **Read more**).
  - Do you have Gmail or an Android phone? Then you already have a Google account.
  - Ask in plain words. Type, speak into the microphone or add a photo (the plus sign). The phone app also has a spoken conversation (**Live**).
  - 'Switch off AI training on your chats: **Settings**, **Gemini History**, remove the tick from **Chat content including text & uploads**.'
  - Never type passwords, card numbers or ID numbers. For a private question, use **Temporary chat**.
open: https://gemini.google.com
explain:
  image: media/shared/explain/counter-second.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The second helper, under the square, is yellow. The other three are grey. A person looks at them.
  lines:
    - Gemini is one of the four counters. This one is Google's.
    - Gmail or an Android phone? Then you are already a customer here.
    - It files your talks and learns from them, until you say no.
    - Staff read some of the talks. Say nothing a stranger should not hear.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: '"codes from your bank": a fork may name its national e-ID or bank code app'
steps:
  - title: Open Gemini
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    text: |
      Gemini is an AI app from the company Google. You ask in plain words, and it answers in writing or aloud.

      Press **Open gemini.google.com**: Gemini opens in a new tab. A window about cookies? Press **Reject all**. Not there? First press **Read more**.
    image:
      src: third-party/en/17-gemini/1.webp
      alt: 'A browser bar with the address gemini.google.com, circled. Under it is the Gemini page: a Sign in button at the top right and a text field for a question at the bottom.'
      credit: Gemini is a trademark of Google LLC.
    tip: Do this lesson in the browser. Only the Gemini app for phones has a spoken conversation (**Live**, step 4). Installing it? Check that the maker is Google.
  - title: Sign in with your Google account
    kind: do
    text: |
      Gemini needs a Google account for almost everything. Do you have Gmail or an Android phone? Then you already have one.

      Press **Sign in** and choose your account, or type its email address.

      Gemini is free. It does not ask for a bank card.
    image:
      src: third-party/en/17-gemini/2.webp
      alt: The Gemini page. An arrow points at the Sign in button at the top right, which is circled.
      marked: [Sign in]
      credit: Gemini is a trademark of Google LLC.
    tip: No Google account yet? [Create an email address](lesson:01-email). In that lesson you make one. An offer to pay for a bigger plan? You do not need it. Close that offer.
  - title: Ask your first question
    kind: do
    text: |
      Press the text field. Write your question the way you would ask a person. For example:

      **What can I cook from potatoes, eggs and an onion?**

      Press the button with an arrow, on the right of the field.
    image:
      src: third-party/en/17-gemini/3.webp
      alt: The Gemini page with the question typed in the field at the bottom. An arrow points at the round button with an arrow at the right end of the field, which is circled.
      credit: Gemini is a trademark of Google LLC.
    tip: The answer appears after a few seconds. Too long? Write **Shorter.** More about asking is in the lesson [Your first question to AI](lesson:05-first-ai-question). The pictures show the page before signing in. On your screen, your account picture is where Sign in was.
    warning: Never type passwords, your bank card number, your ID number or codes from your bank.
  - title: Talk instead of typing
    kind: do
    text: |
      Press the microphone in the text field and speak. Your words become text. Send them as usual.

      The first time, your browser or phone asks to use the microphone. Allow it.
    image:
      src: third-party/en/17-gemini/4.webp
      alt: The Gemini page. An arrow points at the microphone at the right end of the text field, which is circled.
      credit: Gemini is a trademark of Google LLC.
    tip: 'The Gemini app on a phone also has a spoken conversation. Press **Live** at the bottom of the screen, and Gemini answers aloud. To stop, press **End**. **Live** is not on the website. Google adds it step by step, so your phone may not have it yet.'
  - title: Ask about a photo
    kind: do
    text: |
      Press the plus sign (**+**), then **Photos**. On a computer: **Upload files**. Pick the photo.

      Write your question and send it. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: third-party/en/17-gemini/5.webp
      alt: The Gemini page. An arrow points at the plus sign at the left end of the text field, which is circled.
      marked: [+]
      credit: Gemini is a trademark of Google LLC.
    tip: 'Gemini can look at a plant, a broken part, a letter or an error on a screen. A whole lesson on this, with a letter as the example: [Photo of a letter: ask AI](lesson:06-letter-photo).'
    warning: First cover names, addresses and document numbers that are not needed.
  - title: Switch off training on your chats
    kind: do
    text: |
      On a phone, first press the three lines at the top left. Press **Settings** (1), then **Gemini History** (2). On a phone that line is called **History**.

      Remove the tick (✓) from **Chat content including text & uploads** (3). Press **Turn off** (4).
    image:
      src: media/shared/gemini/history.svg
      alt: The Gemini page. 1 is the settings, with a gear, at the bottom of the side panel. 2 is the line with a clock in the small menu. 3 is a ticked box, circled. 4 is the dark button, circled.
      marked: [Settings, Gemini History, Chat content including text & uploads, Turn off]
    tip: |
      If you change nothing, Google may use your chats to train its AI. Your chats stay as they are. A chat that people have read is kept for up to three years.

      Do you want no list of chats at all? In **Gemini History**, near the top, press the word **On**, then **Turn off**. Google still keeps chats for about two months.
    warning: 'Even with this off, people read some chats: do not write secrets.'
  - title: Use a temporary chat for private matters
    kind: do
    text: |
      Menu closed? Open it: the three lines (1). Next to **New chat** (2), press **Temporary chat** (3): the speech bubble drawn with a dashed line.

      Ask as usual. Once you leave the chat, you cannot open it again.
    image:
      src: media/shared/gemini/temporary.svg
      alt: The side panel of Gemini. 1 is the menu sign at the top. 2 is the line for a new chat, with a pen. 3 is the speech bubble drawn with a dashed line next to it, circled.
      marked: [New chat, Temporary chat]
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Two rows. A yellow speech bubble with an arrow to your blue folder, and a red cross on the arrow. Below, the same bubble with an arrow to the company's building.
      lines:
        - Normally the counter files every talk in a folder with your name.
        - A temporary chat is not filed. Once you leave, you cannot reopen it.
        - Google still keeps its own copy for about two months.
        - So nothing goes into your folder, but it is not a secret.
    tip: A temporary chat does not appear in your list of chats, and it is not used for training. Google still keeps it for about two months, to run and protect the service.
    warning: 'Temporary does not mean secret: do not type passwords, bank codes or ID numbers here either.'
  - title: Delete chats you no longer need
    kind: do
    text: |
      On a phone, first press the three lines at the top left.

      Next to the chat, press the three dots, **More** (1), then **Delete** (2). If it asks again, press **Delete** again. On a computer, the dots appear when you move the mouse over the chat.
    image:
      src: media/shared/gemini/delete.svg
      alt: The list of chats in the side panel of Gemini. The number 1 marks the three dots next to a chat; they are circled. The number 2 marks the line with a bin in the small menu; it is circled.
      marked: [More, Delete]
    tip: 'In the phone app: press and hold the chat, then **Delete**. All chats at once: open **Gemini History**, press **Delete** above the list, then **All time**. Chats that people have already read are kept for up to three years, even after you delete them.'
    warning: A deleted chat cannot be brought back.
---
Gemini is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. Google also sells paid plans. You do not need one to learn.

The first five pictures show the real Gemini page. The last three are drawings of its screen without the words: those screens need an account.

Apps change often. A button has a different name on your screen? Look for the one that does the same thing.
