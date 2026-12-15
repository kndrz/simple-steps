# Screens of an AI app (lessons 8 to 12): how a person captures them (optional)

ChatGPT's website turns scripts away, and a script must not hold a conversation there. So these
steps show drawings of ChatGPT's own screen (`public/media/shared/chatgpt/`: in a phone's browser,
lesson 9 on a computer), the same in every language, and `npm run capture` has nothing to do for
these lessons. The lessons are complete with the drawings: **real screenshot later (by a person)**.

A person can replace a drawing with a real screen of the app, in every language of the site
together ([README.md](README.md) says why). Each lesson has its own list of screens:
`capture/manual/<lesson-id>.md`.

## Rules

- A **test account** made for this, never your own. Type only the example texts of the lesson
  (`content/<lang>/lessons/<lesson-id>/index.md`): no real client, name, phone number or document.
- Phone and app **in the lesson's language**, light theme, normal text size.
- Take the screenshot on a phone (or in a browser window about 400 px wide). **Crop** it to the
  part with the thing to press, about 4 wide to 3 high, so that the key is big enough to see.
- **Do not alter** the app's interface and **add no words**. Only a ring, an arrow or a number in
  our colours: amber `#ffc53d` with a dark `#21201c` line on both sides, about 7 px + 3 px.
- **Cover** anything personal with a flat grey box (not a smudge): the account name and picture,
  older chats in the side menu.
- A photo inside the screenshot (the part, the document) must be **your own**: something you
  photographed yourself, with no name, number or address of a real person.
- Save as WebP **≤ 120 KB**, about 1200 px wide. `npm run check:media` tells you if it is too big.

## For each file

1. Save it in `public/third-party/<lang>/<lesson-id>/`, under the name from the lesson's list
   (the same name in every language).
2. Next to it, `<file>.license` (change the owner, the app and the date):
   ```
   SPDX-FileCopyrightText: OpenAI (ChatGPT app), captured 2026-12-20
   SPDX-License-Identifier: LicenseRef-Quotation
   ```
3. In `content/<lang>/lessons/<lesson-id>/index.md`, point the step at it, say what it shows and
   add the trademark line:
   ```yaml
   image:
     src: third-party/<lang>/<lesson-id>/2.webp
     alt: The AI app's message field. The plus sign next to it is circled.
     credit: ChatGPT is a trademark of OpenAI.
   ```
4. In the step text, write the names of the keys **in bold, exactly as your screen shows them**.
   With the drawings, the text names keys by their sign ("the plus sign", "the arrow") and the
   few lines named on OpenAI's help pages (**Add photos & files**).
5. `npm run gate`.

A drawing that no lesson uses any more is deleted in the same pull request (other lessons may use
it: `grep -r <file> content/`). Delete the test account when you are done.
