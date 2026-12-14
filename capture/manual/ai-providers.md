# Lessons 16 to 19 (start with ChatGPT, Gemini, Claude, Copilot): check the words, real screenshots (optional)

Every step shows a wordless drawing of a generic AI app, the same in all four lessons and in every
language (`public/media/shared/ai/chat-*.svg`). The lessons are complete with them, and
`npm run capture` has nothing to do.

The button names in the text were read off each company's **help pages** (the addresses are in
the comments at the top of each lesson), not off a real screen: nobody signed up or logged in to
write the lessons. Two jobs are left for a person. The first one matters, the second is optional.

## 1. Walk through each lesson once and check the words (about 30 minutes per app)

Use a **test account** made for this, never your own, on a phone and on a computer, with the app in
the lesson's language. Type only the example texts of the lesson. Where the screen shows another
word than the lesson, change the lesson: the bold words must be the ones on the screen
([translation-ready checklist](../../docs/LESSONS.md#translation-ready-checklist)). Then set
`reviewed:` at the top of the lesson to the day you checked. Delete the test account afterwards.

| Step | What to check on the screen |
|---|---|
| 2 | The words on the sign-up or sign-in button and on the ways to sign up; what is asked for (name, date of birth, phone number); whether an offer of a paid plan appears and how it is closed |
| 4 | Which voice buttons there are, what they look like, how a spoken conversation is ended; whether your language is understood |
| 5 | The lines of the menu behind the plus sign |
| 6 | The path to the switch and its exact name; whether it is on or off in a new account |
| 7 | Where the temporary chat is started and what shows that it is on |
| 8 | The menu next to a chat; the path to deleting every chat |

Known open points on 2026-12-14:

- **ChatGPT:** OpenAI's help pages print no button names in other languages than English, so the
  Lithuanian lesson gives the English names with what each does. The place of **Temporary** is
  not on a help page.
- **Gemini:** the Lithuanian names come from Google's help pages in Lithuanian, which say they may
  be machine translated. The microphone in the text field of the website is on no help page.
- **Claude:** the menus exist in 11 languages only. The switch of step 6 has two names on
  Anthropic's own pages ("Help improve Claude", "Help Improve our AI models").
- **Copilot:** the app was renewed on 2026-08-18. The help pages name no button for signing in, for
  adding a photo or for signing out, and they describe no temporary chat. Check whether the new app
  really has no training switch for an account in your country.

## 2. Replace a drawing with a real screenshot (optional)

Rules for every picture: [README.md](README.md) and [ai-app.md](ai-app.md) (test account, the app
in the lesson's language, crop, marks, what to cover, `.license` file, `credit:` line). The files
go in `public/third-party/<lang>/<lesson-id>/<step>.webp`, the same step in **every language of the
site in one pull request**. The drawings stay in `public/media/shared/ai/`: the four lessons share
them.

| File | Screen | Mark |
|---|---|---|
| `1.webp` | The browser with the app's address typed | the address bar (ring) |
| `2.webp` | The sign-up or sign-in window | the ways to sign in (ring) |
| `3.webp` | The example question typed, not sent yet | the send button (ring) |
| `4.webp` | The empty text field | the voice buttons (ring) |
| `5.webp` | The empty text field | the plus sign (ring) |
| `6.webp` | The settings with the switch of the lesson turned off | the switch (ring) |
| `7.webp` | A new temporary chat | the button that starts it (ring) |
| `8.webp` | The list of chats with the small menu open | the three dots (number 1), the delete line (number 2) |

Trademark lines (in the lesson's language): `ChatGPT is a trademark of OpenAI.`,
`Gemini is a trademark of Google LLC.`, `Claude is a trademark of Anthropic.`,
`Copilot is a trademark of the Microsoft group of companies.` When every step of a lesson has a
real screenshot, take the sentence about drawings out of its introduction.
