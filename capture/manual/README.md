# Real pictures a person can make (optional)

Scripts make every picture they can reach (`npm run capture`, [docs/CAPTURE.md](../../docs/CAPTURE.md)):
public pages that any visitor sees without signing in. Some screens are out of their reach: a
screen behind an account, a site that answers a script with a check for robots (a check is **never
worked around**), a phone that receives a code, a conversation with an AI app, the browser's own
menus, a sheet of paper on a table. Those steps show a **drawing** from `public/media/shared/`, the
same in every language. A drawing of one app's screen is specific: the real address, the app's
name, the real places of its buttons, the spot marked
([the rule](../../docs/CAPTURE.md#what-a-step-picture-shows)). So every lesson is complete and can
be published without anybody's test account.

A real picture can replace a drawing later: **"real screenshot later (by a person)"**. Each lesson
with such steps has a list of them, with what the real picture must show:
`capture/manual/<lesson-id>.md`. Lessons 8 to 12 (the AI app on a phone, with a test account) have
their own rules: [ai-app.md](ai-app.md). Lessons 16 to 19 (start with ChatGPT, Gemini, Claude,
Copilot) share the rules and the words to check on a real screen:
[ai-providers.md](ai-providers.md).

Every language shows the same picture in the same step (`npm run lessons:check`, rule
`structure`). So replace a drawing in **all languages of the site in one pull request**, each
with its own screenshot.

A "picture coming" card is another thing: `npm run capture` writes one when a page it usually
reaches did not open this time (lesson 1, steps 1 to 6). Run it again later, or make that picture
by hand by the rules below. `npm run lessons:check` lists every card that is left, and a published
lesson may not have any.

## Rules for every picture

- **One picture per step, named after the step:** `<step>.webp` (`3.webp` for step 3), the same
  name in every language. Only the language folder differs.
- **The picture shows exactly what the learner does on that step**: the real page, the real button,
  the spot marked. For a step that says "type this address", the address must be readable in the
  picture.
- **No words added to a picture, ever** (no labels, no captions, no speech bubbles). Marks are a
  ring, an arrow or a number (1, 2, 3) in our colours: amber `#ffc53d` with a dark `#21201c` line
  on both sides, about 7 px + 3 px (any image editor). What to press is said in the step text, with
  the same numbers, so the picture needs no words of ours.
- **The screen in the lesson's language.** Phone or browser set to that language (Chrome:
  Settings › Languages; Google addresses: add `?hl=<lang>`).
- **Made-up data only.** A test account made for this (never your own), names and addresses from
  `capture/test-data.yaml`. Cover anything personal (phone number, real name, profile photo, other
  chats) with a flat grey box, not a smudge: it must be clear something was hidden.
- **Do not alter** another company's interface. Only cover and mark.
- **A photo of a real thing** (a sheet of paper, a part, a notebook: lessons 6, 8, 9 and 11) is your
  own, or someone else's under **CC0 or CC BY only**: never NC, ND or SA, never a stock site's own
  licence (Unsplash, Pexels, Pixabay). Someone else's photo gets a `.license` file naming the
  author, the source address and the licence, a line in `REUSE.toml` (which otherwise counts every
  file in `public/media/` as ours) and a `credit:` line in the lesson. Nothing readable on it but
  what the step marks. A search of Wikimedia Commons and Openverse on 2026-12-15 found no free photo
  that shows one of these steps, so they keep their drawings: **real photo later (by a person)**.
- Window about **800 × 600** CSS pixels (computer) or the phone screen cut to the part that matters,
  light theme, zoom 100 % (more when the page's words are too small to read). No browser bars,
  except for a step about the address: there, the address bar with the address in it. Save as WebP
  (or PNG) **≤ 120 KB**, about 1200 px wide.
  `npm run check:media` tells you if it is too big.

## For each picture

1. Save it:
   - another company's screen → `public/third-party/<lang>/<lesson-id>/<step>.webp`, and next to it
     `<step>.webp.license` (copy one written by a script and change the owner, product and date):
     ```
     SPDX-FileCopyrightText: OpenAI (ChatGPT web page), captured 2026-12-20
     SPDX-License-Identifier: LicenseRef-Quotation
     ```
   - our own photo → `public/media/<lang>/<lesson-id>/<step>.webp`.
2. A "picture coming" card of that step, if there is one, goes away with its mark:
   `public/media/<lang>/<lesson-id>/<step>.webp` (when the real picture went to `third-party/`) and
   `<step>.webp.placeholder`. A shared drawing stays where it is: other lessons use it.
3. In `content/<lang>/lessons/<lesson-id>/index.md`, point the step at the picture (it pointed at
   `media/shared/…svg`), describe it in `alt:`, and for another company's screen add the trademark line:
   ```yaml
   image:
     src: third-party/<lang>/05-first-ai-question/1.webp
     alt: The first screen of ChatGPT. The field for a question is circled.
     credit: ChatGPT is a trademark of OpenAI.
   ```
4. Read the step text against the real screen: every **bold** word must be the word on the screen,
   in this language. Fix the text where it differs.
5. `npm run lessons:check -- --lesson <lesson-id>`: no error (same picture names in every language,
   no card left). Then `npm run gate`.

A later `npm run capture` never overwrites a real picture: it only refreshes cards (files that still
have a `.placeholder` mark next to them).
