# Pictures a person must make

Scripts make every picture they can reach (`npm run capture`, [docs/CAPTURE.md](../../docs/CAPTURE.md)).
Some screens need a person: a phone that receives a code, a conversation with an AI app, a sheet of
paper on a table. Each lesson with such steps has a list here: `capture/manual/<lesson-id>.md`.
Until the real picture exists, the step shows a "picture coming" card and the lesson stays in
`status: review`: `npm run lessons:check` lists every card that is left, and a published lesson
may not have any.

Lessons 8 to 12 (the AI app on a phone, with a test account) share one card per lesson and have
their own rules: [ai-app.md](ai-app.md).

## Rules for every picture

- **One picture per step, named after the step:** `<step>.webp` (`3.webp` for step 3), the same
  name in every language. Only the language folder differs.
- **No words added to a picture, ever.** Marks are a ring, an arrow or a number (1, 2, 3) in our
  colours: amber `#ffc53d` with a dark `#21201c` line on both sides, about 7 px + 3 px (any image
  editor). What to press is said in the step text, so the picture works in every language.
- **The screen in the lesson's language.** Phone or browser set to that language (Chrome:
  Settings › Languages; Google addresses: add `?hl=<lang>`).
- **Made-up data only.** A test account made for this (never your own), names and addresses from
  `capture/test-data.yaml`. Cover anything personal (phone number, real name, profile photo, other
  chats) with a flat grey box, not a smudge: it must be clear something was hidden.
- **Do not alter** another company's interface. Only cover and mark.
- Window about **800 × 600** CSS pixels (computer) or the phone screen cut to the part that matters,
  light theme, zoom 100 %. No browser bars. Save as WebP (or PNG) **≤ 120 KB**, about 1200 px wide.
  `npm run check:media` tells you if it is too big.

## For each picture

1. Save it:
   - another company's screen → `public/third-party/<lang>/<lesson-id>/<step>.webp`, and next to it
     `<step>.webp.license` (copy one written by a script and change the owner, product and date):
     ```
     SPDX-FileCopyrightText: OpenAI (ChatGPT web page), captured 2026-12-20
     SPDX-License-Identifier: LicenseRef-Quotation
     ```
   - our own photo or drawing → `public/media/<lang>/<lesson-id>/<step>.webp` (it replaces the card).
2. Delete the card and its mark: `public/media/<lang>/<lesson-id>/<step>.webp` (when the real picture
   went to `third-party/`) and `<step>.webp.placeholder`.
3. In `content/<lang>/lessons/<lesson-id>/index.md`, point the step at the picture, describe it in
   `alt:`, and for another company's screen add the trademark line:
   ```yaml
   image:
     src: third-party/<lang>/05-first-ai-question/1.webp
     alt: The first screen of ChatGPT. The field for a question is circled.
     credit: ChatGPT is a trademark of OpenAI.
   ```
4. Read the step text against the real screen: every **bold** word must be the word on the screen,
   in this language. Fix the text where it differs.
5. `npm run lessons:check -- --lesson <lesson-id>`: no card left → set `status: published` in the
   pull request. Then `npm run gate`.

A later `npm run capture` never overwrites a real picture: it only refreshes cards (files that still
have a `.placeholder` mark next to them).
