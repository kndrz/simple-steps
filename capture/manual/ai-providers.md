# Lessons 16 to 19 (start with ChatGPT, Gemini, Claude, Copilot): check the words and the drawings, real screenshots later

What each lesson shows today (the list per lesson: [16-chatgpt.md](16-chatgpt.md),
[17-gemini.md](17-gemini.md), [18-claude.md](18-claude.md), [19-copilot.md](19-copilot.md)):

| Lesson | Real screenshots (by script, per language) | Drawings of the app's own screen |
|---|---|---|
| 16 ChatGPT | none: chatgpt.com answers a script with a check for robots | all 8 steps (`public/media/shared/chatgpt/`) |
| 17 Gemini | steps 1 to 5: gemini.google.com before signing in | steps 6 to 8, which need an account (`shared/gemini/`) |
| 18 Claude | none: claude.ai answers a script with a check for robots | all 8 steps (`shared/claude/`) |
| 19 Copilot | step 2: Microsoft's sign-in page | the other 7: copilot.microsoft.com sends a script to a page for companies (`shared/copilot/`) |

A drawing shows the real address in the address bar, the app's name, where its buttons sit and
what their icons look like, with the spot marked; it has no logo and none of the app's words.

The button names in the text were read off each company's **help pages** (the addresses are in
the comments at the top of each lesson), and the drawings follow those pages and what is publicly
known of each app's layout, not a live screen: nobody signed up or logged in to write the lessons.
Two jobs are left for a person. The first one matters, the second is optional.

## 1. Walk through each lesson once and check the words (about 30 minutes per app)

Use a **test account** made for this, never your own, on a phone and on a computer, with the app in
the lesson's language. Type only the example texts of the lesson. Where the screen shows another
word than the lesson, change the lesson: the bold words must be the ones on the screen
([translation-ready checklist](../../docs/LESSONS.md#translation-ready-checklist)). Where a button
sits somewhere else than in the drawing, say so in an issue or redraw it
([rules for a drawing](../../docs/CAPTURE.md#drawings-without-words)). Then set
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
  really has no training switch for an account in your country. **The drawings of steps 6 and 7 are
  the least certain**: where the settings and your name sit in the renewed app is on no help page.

Seen by script on 2026-12-15, without signing in (so these words are certain):

- **Gemini** (gemini.google.com): the button is **Prisijungti** in Lithuanian and **Sign in** in
  English; the field has a plus sign at its left end and a microphone at its right end; the send
  key appears where the microphone is once something is typed.
- **Microsoft's sign-in page** (login.live.com): **Kitas** and **Sukurkite paskyrą** in Lithuanian,
  **Next** and **Create an account** in English.

## 2. Real screenshot later (by a person)

Rules for every picture: [README.md](README.md) and [ai-app.md](ai-app.md) (test account, the app
in the lesson's language, crop, marks, what to cover, `.license` file, `credit:` line). The files
go in `public/third-party/<lang>/<lesson-id>/<step>.webp`, the same step in **every language of the
site in one pull request**. A drawing that no lesson uses any more is deleted with it.

| File | Screen | Mark |
|---|---|---|
| `1.webp` | The browser with the app's address typed and its first page open | the address bar (ring) |
| `2.webp` | The sign-up or sign-in window | the ways to sign in (ring) |
| `3.webp` | The example question typed, not sent yet | the send button (ring) |
| `4.webp` | The empty text field | the voice buttons (ring) |
| `5.webp` | The empty text field | the plus sign (ring) |
| `6.webp` | The settings with the switch of the lesson turned off | the path as in the step text (numbers), the switch (ring) |
| `7.webp` | A new temporary chat | the button that starts it (ring) |
| `8.webp` | The list of chats with the small menu open | the three dots (number 1), the delete line (number 2) |

Trademark lines (in the lesson's language): `ChatGPT is a trademark of OpenAI.`,
`Gemini is a trademark of Google LLC.`, `Claude is a trademark of Anthropic.`,
`Copilot is a trademark of the Microsoft group of companies.` When every step of a lesson has a
real screenshot, take the sentence about drawings out of its introduction.
