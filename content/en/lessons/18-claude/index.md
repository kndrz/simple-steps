---
# Facts checked 2026-12-14 on Anthropic's help pages (not learner text):
# - A phone number is required for every new account: a six-digit code by text message, "Verify code",
#   the number cannot be changed later: https://support.claude.com/en/articles/8287232
# - Email sign-in (read by curl 2026-12-19): type the address, "Continue with email"; an email with the
#   subject "Secure link to log in to Claude.ai" brings a login link; opened on another device, the link
#   shows a code to type on the first one; opened on the same device, it opens Claude already signed
#   in ("automatically redirected to your logged-in Claude account", read 2026-12-20); or "Continue with Google":
#   https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account
# - Cookie window (short version line 1, step 1): claude.ai sets a consent cookie
#   (anthropic-consent-preferences) beside analytics and marketing cookies, so an EU visitor is asked
#   first: https://privacy.claude.com/en/articles/10023541-what-cookies-does-anthropic-use (read
#   2026-12-19). Its keys, read live signed out (lt-LT and en-GB, 2026-12-20, clarity round 3): phone
#   "Customize" / "Reject" / "Accept", computer "Customize cookie settings" / "Reject all cookies" /
#   "Accept all cookies"; the lesson names **Reject**, the start of both. On Android a card "Get the app"
#   with a black "Download" key (it opens the app store) sits above the form: step 1 says not to press it.
#   Translating: drop the cookie sentence where no such window shows.
# - 18 or older: https://support.claude.com/en/articles/15171100-age-assurance-on-claude
# - Voice mode on every plan, the free one included: on the web a sound wave symbol in the lower right
#   corner of the chat window and "Stop"; in the phone app the sound wave symbol next to the microphone;
#   spoken language under Settings > Capabilities > Voice; the help page lists the voice languages:
#   https://support.claude.com/en/articles/11101966-use-voice-mode
#   Translating: if your language is not on that list (Lithuanian is not), say so first in step 4's text
#   and promise no spoken answer in it; also in the short version's third line.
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
#   every plan; the ghost shows "When starting a new chat", so step 7 starts one with the plus sign
#   first: https://support.claude.com/en/articles/12260368-use-incognito-chats
# - Delete: "⋮" > Delete > Delete (web); touch and hold > Delete (iPhone); open the chat, "⋮" > Delete
#   (Android); several: claude.ai/recents, "⋮" > Select > Select all > Delete:
#   https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation
# - Menu languages (11, listed in the introduction):
#   https://support.claude.com/en/articles/10769299-what-languages-does-claude-support
# - Not read off a real screen (nobody signed up to write this lesson): the words on the sign-up
#   buttons. Check them: capture/manual/ai-providers.md.
# - claude.ai answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of Claude's own layout without its words (public/media/shared/claude/). A person may
#   replace them with real screenshots: capture/manual/ai-providers.md.
# Translators: if Claude's menus exist in your language, write each bold button name as your screen
# shows it. If not, keep the English names: that is what your readers see. Then change the last
# paragraph of the introduction to say so.
id: 18-claude
status: published
translatedFrom: {lang: lt, source: "83e29374a436"}
countryChecked: [step 3 warning]
unverified: the sign-in page and its cookie window were read live, signed out (2026-12-20); everything after the login link (the phone number, Verify code) and every signed-in screen come from Anthropic's help pages; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 18
group: ai
title: Start with Claude
summary: Open Claude, create a free account, ask by typing, by voice or with a photo. Then switch off AI training on your chats and learn to delete them.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-20
short:
  - Claude is an AI app from the company Anthropic, free with an account. Press **Open claude.ai** below. A window about cookies? Press **Reject**.
  - To sign up you need an email address and a mobile phone for a code. You must be 18 or older.
  - Ask in plain words. Type, speak (the button with sound waves) or add a photo (the plus sign).
  - 'Switch off AI training on your chats: **Settings**, **Privacy**, **Help improve our AI models**.'
  - Never type passwords, card numbers or ID numbers. For a private question, use the incognito chat (the ghost sign).
open: https://claude.ai
explain:
  image: media/shared/explain/counter-third.svg
  alt: A hall with four counters, each with a helper under a sign with a plain shape. The third helper, under the triangle, is yellow. The other three are grey. A person looks at them.
  lines:
    - Claude is one of the four counters. This one is Anthropic's.
    - It serves only people signed up with an email and a mobile number.
    - It keeps a folder of your talks, so you can continue later.
    - Learning from that folder is a switch. Check it on day one.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: '"codes from your bank": a fork may name its national e-ID or bank code app'
steps:
  - title: Open Claude
    kind: do
    open: {url: https://claude.ai, name: Claude}
    text: |
      Claude is an AI app from the company Anthropic. You ask in plain words, and it answers in writing or aloud.

      Press **Open claude.ai**: Claude opens in a new tab. A window about cookies? Press **Reject**. Do not press “Download”: the browser is enough.
    image:
      src: media/shared/claude/open.svg
      alt: 'A browser window. The address bar at the top shows claude.ai and is circled. Under it is the Claude sign-in page: a button for an account you have, a field for an email address and a dark button.'
    tip: Later, on a phone, you can install the app. In the app store its name is Claude by Anthropic. Apps with similar names exist.
  - title: Create a free account
    kind: do
    away: notice
    text: |
      Type your email address (1) and press **Continue with email** (2). In your mail, open the email, press its link and go on in the page it opens.

      Then type your mobile number and the code that comes by text message. Press **Verify code**.
    image:
      src: media/shared/claude/sign-up.svg
      alt: The Claude sign-in page. 1 marks the field for an email address, 2 the dark button under it. The Google button above them is not marked.
      marked: [Continue with email]
    tip: |
      The email's subject is “Secure link to log in to Claude.ai”. Have a Google account? You can press **Continue with Google** instead. Opened the email on another device? The link shows a code: type it where you are signing up.

      Text message code (six digits) on this phone? Read it in the notification at the top of the screen, without opening the message. The account is free, but you must be 18 or older. No email address yet? [Create one first](lesson:01-email). An offer to pay for a bigger plan? You do not need it.
    warning: The number cannot be changed later, so use your own.
  - title: Ask your first question
    kind: do
    text: |
      Press the text field. Write your question the way you would ask a person. For example:

      **What can I cook from potatoes, eggs and an onion?**

      Press the button with an arrow, on the right of the field.
    image:
      src: media/shared/claude/send.svg
      alt: The Claude page with a question typed in the text field. In the lower right corner of the field, the button with an arrow is circled.
    tip: The answer appears after a few seconds. Too long? Write **Shorter.** More about asking is in the lesson [Your first question to AI](lesson:05-first-ai-question).
    warning: Never type passwords, your bank card number, your ID number or codes from your bank.
  - title: Talk instead of typing
    kind: do
    text: |
      In the text field, press the button with sound waves and speak. Claude answers aloud. To stop in the browser, press **Stop**.

      The first time, your browser or phone asks to use the microphone. Allow it.
    image:
      src: media/shared/claude/voice.svg
      alt: The Claude page. In the lower right corner of the text field, the button with sound waves is circled.
      marked: [sound waves]
    tip: In the phone app, this button is next to the microphone. Voice does not work equally well in every language yet. Does Claude mishear you? Type instead. The spoken language is set in **Settings**, **Capabilities**, **Voice**.
  - title: Ask about a photo
    kind: do
    text: |
      Press the plus sign (**+**) (1), then **Add files or photos** (2). Pick the photo.

      Write your question and press the button with the arrow. For example:

      **What is this plant, and how do I look after it?**
    image:
      src: media/shared/claude/plus.svg
      alt: The Claude page with the menu of the plus sign open under the text field. 1 is the plus sign in its lower left corner. 2 is the first line of the menu, with a paper clip.
      marked: [+, Add files or photos]
    tip: 'Claude can look at a plant, a broken part, a letter or an error on a screen. In the phone app, press the plus sign, then **Camera** or **Photos**. A whole lesson on this, with a letter as the example: [Photo of a letter: ask AI](lesson:06-letter-photo).'
    warning: Before you take the photo, cover names, addresses and document numbers that are not needed.
  - title: Switch off training on your chats
    kind: do
    text: |
      On a phone, first open the menu at the top left. At the bottom of the side menu, press your name (1), then **Settings** (2), then **Privacy** (3).

      Switch off **Help improve our AI models** (4).
    image:
      src: media/shared/claude/settings.svg
      alt: The settings of Claude. 1 is your name at the bottom of the side menu. 2 is the line with a gear in the small menu. 3 is the section with a shield. 4 is the first switch, still on, circled.
      marked: [Settings, Privacy, Help improve our AI models]
    tip: While the switch is on, Anthropic may use your chats to train its AI. It may keep them for up to five years. When you switch it off, your chats stay as they are.
    warning: If you press thumbs up or down under an answer, Anthropic keeps that chat for five years.
  - title: Use a temporary chat for private matters
    kind: do
    text: |
      Press the plus sign at the top of the menu (on a phone, open the menu first). Then press the ghost sign (1) at the top right. A black border and **Incognito chat** (2) appear.

      To finish, press the **x** (3): the chat is gone.
    image:
      src: media/shared/claude/temporary.svg
      alt: 'Two Claude pages with an arrow between them. First, 1 is the ghost sign at the top right, circled. Then the chat has a black border: 2 is a label at the top left, 3 is the x at the top right.'
      marked: [Incognito chat, x]
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Two rows. A yellow speech bubble with an arrow to your blue folder, and a red cross on the arrow. Below, the same bubble with an arrow to the company's building.
      lines:
        - Normally the counter files every talk in a folder with your name.
        - An incognito chat is not filed. Closed, it is gone from your list.
        - Anthropic still keeps its own copy for 30 days.
        - So nothing goes into your folder, but it is not a secret.
    tip: Claude calls its temporary chat an incognito chat. It is not saved in your list of chats, and it is not used for training. Anthropic still keeps it for 30 days.
    warning: 'Incognito does not mean secret: do not type passwords or codes here either.'
  - title: Delete chats you no longer need
    kind: do
    text: |
      On a phone, first open the side menu: the button at the top left.

      Next to the chat, press the three dots (**⋮**) (1), then **Delete** (2), and **Delete** again. On a computer, the dots appear when you move the mouse over the chat.
    image:
      src: media/shared/claude/delete.svg
      alt: The list of chats in the side menu of Claude. The number 1 marks the three dots next to a chat; they are circled. The number 2 marks the line with a bin in the small menu; it is circled.
      marked: [⋮, Delete]
    tip: |
      In the Claude app: on an iPhone, press and hold the chat, then **Delete**. On Android, open the chat, press **⋮** at the top right, then **Delete**. Anthropic erases a deleted chat from its systems within 30 days.

      Several at once, on a computer: open [claude.ai/recents](https://claude.ai/recents). Press **⋮** next to a chat, then **Select**, **Select all** and **Delete**.
    warning: A deleted chat cannot be brought back.
---
Claude is one of several AI apps. This lesson takes you from opening it to deleting your chats.

Everything here is free. Anthropic also sells paid plans. You do not need one to learn.

The pictures are drawings of Claude's screen without its words. The marked spot is where you press.

Apps change often. A button has a different name on your screen? Look for the one that does the same thing.

Claude's menus exist in English, French, German, Hindi, Indonesian, Italian, Japanese, Korean, Portuguese and Spanish. You can write to it in any language.
