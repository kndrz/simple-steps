# Capture: pictures and short clips for the lessons

A lesson picture is one of two things. A **screenshot or clip** of a real page, made by a script
(`capture/<lesson-id>.ts`), so any language can re-make all of them in one command. Or a
**wordless drawing** shared by every language (`public/media/shared/`), for an idea and for a
screen no script can reach (an AI app, a code sent to a phone): see
[Drawings without words](#drawings-without-words). Captures are **manual and reviewed**: never run
them in CI and never commit them without looking.

## What you need

- Pictures: the project's container is enough (`scripts/in-container.sh npm run capture -- --lang es
  --no-video`). Without it: `npm ci` and `npx playwright install chromium` once.
- Clips also need **ffmpeg** with H.264 and VP9 (`apt install ffmpeg`, `brew install ffmpeg`,
  `winget install ffmpeg`), or `FFMPEG=/path/to/ffmpeg`. The container has none, so make clips on
  your own machine, or add `--no-video` for pictures alone.

## Run

```bash
npm run capture -- --lang lt --lesson 00-how-to-use    # one lesson
npm run capture -- --lang es                           # every lesson with a script
npm run capture -- --lang es --no-video --no-build     # pictures only, use the dist/ you have
```

It builds the site, serves it, opens a browser **in that language** (light theme, 800 × 600 at
1.5×), and writes:

| What | Where |
|---|---|
| Our own pages | `public/media/<lang>/<lesson>/<step>.webp` (WebP, ≤ 120 KB) |
| Clips | `<step>.mp4` (H.264) + `<step>.webm` (VP9), ≤ 2 MB per 30 s, `<step>.vtt` captions, `<step>-poster.webp` |
| Other companies' pages | `public/third-party/<lang>/<lesson>/<name>.webp` + `<name>.webp.license` |
| A screen the script could not reach this time | `public/media/<lang>/<lesson>/<step>.webp`, a "picture coming" card in that language, with a mark file `<step>.webp.placeholder` next to it |

**No words are ever drawn on a picture or a clip.** Marks are rings, arrows and numbers, so the same
script makes the pictures of every language; what to press is said in the step text and the
captions. Pictures are named after their step (`3.webp` for step 3) in every language.

Where the words come from (nothing is typed into the scripts):
- The two lines of the "picture coming" card: `locales/<lang>.json › capture`.
- Button names for captions: `locales/<lang>.json` (`player.next`, `help.open` …). Things to press
  are found by selectors and by their place on the page, never by their words.
- **Captions: the lesson text** in `content/<lang>/lessons/<id>/index.md`. Each scene shows the sentence
  that names its button in **bold** (`Press **Next** …`), so keep button names bold when you translate.
- Made-up people for sign-up forms: `capture/test-data.yaml` (add your language).

## A Spanish fork, start to end

1. Add Spanish as in [FORKING.md](FORKING.md): `npm run new-locale -- es --from en` (it already
   points the copied lessons at `media/es/` and `third-party/es/` and copies the English pictures
   there to start from), then `es` in `site.config.yaml` (`npm run setup`).
2. Translate `capture` in `locales/es.json`, the lesson text (the captions come from it) and add
   `es:` to `capture/test-data.yaml`.
3. `npm run capture -- --lang es`
4. **Review** every file: `git status`, open each picture and play each clip with its captions.
   Is the ring on the right thing? Nothing personal visible? Captions in time and in Spanish?
5. Fix the `alt:` text of each picture in `content/es/` to say what it shows.
6. Steps that show a wordless drawing (an AI app, the code from a text message) need nothing: the
   drawing is the same in every language. Real screenshots are an option:
   `capture/manual/<lesson>.md`. If a run left a "picture coming" card (a page did not open this
   time), run it again or make that picture by hand: a lesson with a card left cannot be published,
   and `lessons:check` lists them.
7. `scripts/in-container.sh npm run gate` (checks sizes, that every referenced file exists, licences, credit lines), then commit.

## Other companies' screenshots (Gmail, ChatGPT, Smart-ID …)

Allowed as a quotation to explain a step (see [LEGAL-CHECKLIST.md](LEGAL-CHECKLIST.md) #10):
- Unaltered interface; only rings, arrows and numbers added. Test accounts and made-up data only;
  cover anything personal with a flat box.
- Each file gets a `.license` (the script writes it) and, in the lesson, a trademark line under the
  picture: `credit: Gmail is a trademark of Google LLC.` (a unit test requires it).
- Many sign-up pages block scripts, AI apps turn scripts away and want an account for photos, and
  a script must not hold a conversation with an AI app. Scripts never finish a sign-up and never
  log in anywhere. Those steps show a wordless drawing instead (lesson 1, steps 7 and 8; lessons 5
  to 12 and 16 to 19), so the lesson is complete without anybody's test account.
- A person can replace such a drawing with a real screenshot later. That is optional: the lesson's
  own list says what it must show (`capture/manual/<lesson>.md`), with the shared rules in
  `capture/manual/README.md` (lessons 1, 5 to 7), `capture/manual/ai-app.md` (lessons 8 to 12) and
  `capture/manual/ai-providers.md` (lessons 16 to 19: the button names to check on a real screen).
- When a page a script usually reaches does not open (Google stops the sign-up early), the script
  leaves a "picture coming" card for that step. A card is only a stand-in with a mark file next to
  it (`<name>.webp.placeholder`): a later run refreshes cards but never overwrites a real picture
  (a file without the mark), and a published lesson may not have one.

## Drawings without words

A step that explains an idea (a strong password, the signs of a scam, "check the number
yourself") has no screen to show. It gets a drawing from `public/media/shared/`: no words, only
rings, ticks, crosses and numbers, so **one file serves every language** and a translation needs
no new picture.

The drawings behind the **Explain it simply** key (`public/media/shared/explain/`) are something
else: an everyday scene instead of a screen, with their own style, colours and a dark version in
the same file. Their rules: [DESIGN.md](../DESIGN.md#explain-simply-illustrations); how a lesson
uses one: [LESSONS.md](LESSONS.md#explain-it-simply).

A screen no script can reach gets a drawing too:

| Folder | What is drawn |
|---|---|
| `shared/ai/chat-*.svg` | A generic AI chat app: a message field with a plus sign, a microphone and a round send key; a question, an answer, the small signs under it; the ways to sign up, the two voice keys, a switch in the settings turned off, a temporary chat, deleting a chat from the list |
| `shared/ai/` (the others) | A phone with the copy or paste menu, a phone above a sheet of paper, notes, a covered document, checking an answer against its source |
| `shared/email/` | A generic sign-up page: the code from a text message, the long page of terms |
| `shared/browser/` | A generic browser: its add-ons (the puzzle key, a store page, the window that says what an add-on may see, pin, remove) and its AI panel (what it reads, an agent at work, the stop key, the switch in the settings) |
| `shared/safety/`, `shared/how-to-use/` | Passwords, scams, calls; this website's own screen |
| `shared/ai-basics/` | Lessons 13 to 15. Ideas about AI, not screens: how it picks the next word, what it is good and bad at, where your words go, what never to type; an agent at work (a pointer with a small four-point star means "AI does this by itself"), its stop key, its question before it acts; four AI apps as four plain shapes (never a company's sign), an offer to pay, a setting switched off |

Rules for a new drawing (a unit test fails on letters; the rest is for the reviewer):
- No letters and no digits except our marks 1, 2 and 3. Text is grey or dark lines.
- Simple shapes of **no company's** screen: no logo, no brand colour, no copied layout. The lesson
  text names the app; the drawing fits any of them.
- The site's light palette on its own background (`#e9e8e6`), so it reads the same in the light
  and the dark theme. Amber only for the marks: a ring around the thing to press, numbers for an
  order ([DESIGN.md](../DESIGN.md)).
- 1200 × 750, SVG, a few KB. Describe it in `alt:` in every language.

Lessons 3 to 12, 20 and 21 use only such drawings: their capture scripts say "nothing to capture".
Lessons 3 to 12 and 16 to 19 use only such drawings: their capture scripts say "nothing to capture".

## Writing a capture script

```ts
import type { Capture } from './lib/session.ts';

export default async function capture(cap: Capture) {
  const page = await cap.page();                       // fresh browser, empty progress
  await page.goto(cap.lessonUrl(2));                   // our lesson, step 2
  await cap.shot(page, '2', [                          // → public/media/<lang>/<id>/2.webp
    { target: page.locator('.player-nav a[rel="next"]'), arrow: true },
  ]);
  await cap.clip('3', async (rec) => {                 // → 3.mp4 / 3.webm / 3.vtt / 3-poster.webp
    await rec.page.goto(cap.lessonUrl(2));
    rec.start();
    await rec.scene(cap.sentence(2, cap.t('player.next')), () => rec.press(rec.page.locator('a[rel="next"]')));
  });
}
```

Other pages of the site: `cap.pageUrl()` (home), `cap.pageUrl('lessons')`, `cap.pageUrl('progress')`.
It follows the site's address rule (the default language at `/`, others under `/<lang>/`), so never
write `${cap.lang}/…` by hand.

A mark: `target` (a Playwright locator), `arrow` (`true` or the side it comes from), `badge` (1, 2, 3),
`pad`, `fit` (ring the text only), `ring: false` (number or arrow only). There is no way to write words. Colours are the design tokens: the amber marker with an
ink line, as on the site ([DESIGN.md](../DESIGN.md)). One ringed thing per picture where possible.

Rules a unit test checks (`tests/unit/translation-ready.test.ts`): a script never looks for the
words of one language (`getByText('Next')`, `hasText: 'Kitas'`), never names a language (`hl=lt`,
`media/lt/`), and opens other companies' pages in the language of the run (`cap.lang`).

**A part of the site that is switched off by default** (lesson 2, logging in): the script says
which switches it needs, `export const features = { progressSync: true, emailCodeLogin: true }`.
The runner then builds a second copy of the site with them on (`dist-capture/`) and the script
answers the backend's requests itself (`page.route(`${cap.backend}/**`, …)`): no server, no real
email. Made-up people for such screens: `testPerson(cap.lang)` (`capture/lib/people.ts`).

**A step no script can reach:** point it at a wordless drawing in `public/media/shared/` (draw a
new one by the rules above when none fits). If a real screenshot would be better one day, say
what it must show in `capture/manual/<lesson>.md` ([capture/manual/README.md](../capture/manual/README.md)).
`await cap.placeholder('4', 'why')` is only for a page that did not open this time: it writes a
"picture coming" card, and the lesson cannot be published until a real picture replaces it.
