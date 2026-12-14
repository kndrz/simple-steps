# DESIGN.md: how Simple Steps looks and behaves

Read this before changing any screen. It records what was chosen, from where, and why.
Proof: [`docs/screenshots/`](docs/screenshots/) (phone + desktop, light + dark) and a 30-second
walkthrough, `docs/screenshots/walkthrough.mp4`. Tokens live in `src/styles/tokens.css`; this file
explains them.

## Who it is for

Any adult who is just starting with computers, phones or AI, at any age: a mechanic or a plumber
of 35 who never needed a computer, a parent, someone long retired. Some have slower hands or
weaker eyes, some hold the phone with dirty hands in a workshop. None has the habit of "just try
it", and nobody wants to be seen not knowing. So:

- they must always know **where am I, what do I press next, and that nothing can break**;
- they get **the answer first** (the short version), the full lesson only if they ask for it;
- nothing on a screen may make them feel old, slow or small: nobody should feel ashamed that
  they came to learn, and they should get the information easily and quickly.

Big text and big keys stay: they help everyone, and they are never mentioned as a feature.

## Three ideas that carry the design

| Idea | Rule | Why |
|---|---|---|
| **The marker** | Amber is used for one thing per screen: the key to press next. It also marks "you are here" (current stone, current menu item, current learner). Nothing else is amber. | Like a highlighter on a paper manual: the eye finds the next action without reading. |
| **Keys** | Everything you can press has a dark outline and a thick bottom edge, and sinks when pressed. Nothing else has them. | One sign for "this can be pressed", learned once on the first screen. No hover is needed to find out. |
| **Stones** | Steps are a path of round stones: done = green with a tick, now = bigger, amber, with the number, to come = hollow. Always next to the words "Step 3 of 8". | Shows how far it is without a percentage, and never by colour alone. |

Tone: a sturdy everyday tool, the kind you would keep in a workshop. Amber on near-black ink
(the colours of a tape measure or a warning label), warm grey paper, plain words, nothing cute.
No gradients, no shadows other than the key edge, no decoration that could be mistaken for a
control, no stock pictures of people.

## What comes from the design library

From the maintainer's design library (approved, openly licensed items only; licences in `CREDITS.md`).

| Item | Used for | Notes |
|---|---|---|
| **PL-04 Radix Colors 3.0.0** | All colour: `sand` (neutrals), `amber` (marker), `green` (done), `blue` (info, links, focus), `red` (careful) | Values unchanged in `src/styles/radix.css`. Components use role names from `tokens.css`, never a step directly. |
| **IC-01 Lucide** | All icons, via `@lucide/astro` 1.91.0, imported one by one, inlined as SVG | Always next to a word, never alone. See "Icons". |
| **MO-01 Motion tokens** | Durations `--dur-1..4`, `--ease-out`, `--ease-in` (the Hub profile) | Plus `--dur-6` (600 ms) for the one end-of-lesson tick. |
| **UX-01..UX-04** | Review checklists run before calling a screen done | Results at the end of this file. |

Not used, on purpose:
- **TY-01 Funnel Sans.** The site keeps **Atkinson Hyperlegible Next** (OFL-1.1, from Fontsource,
  self-hosted), chosen in the foundation: it was drawn for low-vision readers and keeps `0/O`,
  `1/l/I`, `rn/m` apart, which matters when a lesson shows an email address or a password.
  Library candidate, see the end.
- **CO-01** (React / Tailwind components): this site is plain Astro + CSS with no UI framework.

Credits and licence texts: [`CREDITS.md`](CREDITS.md); the built site ships them at `/third-party-notices.txt`.

## Colour roles

Light is the first theme; dark follows `prefers-color-scheme` (no switch to find or to lose).

| Role (token) | Light | Dark | Job |
|---|---|---|---|
| `--paper` | sand-2 | sand-1 | the page |
| `--card` | sand-1 | sand-3 | keys, cards, dialogs |
| `--sunken` | sand-3 | sand-2 | picture frame, hollow stones |
| `--ink` | sand-12 | sand-12 | all text |
| `--ink-soft` | sand-11 | sand-11 | small secondary lines only (lesson name, minutes, hints) |
| `--key-line` | sand-12 | sand-11 | outline + bottom edge of keys |
| `--marker` / `--marker-press` | amber-9 / 10 | amber-9 / 10 | the next key, "you are here" |
| `--marker-line` | sand-12 | amber-8 | outline of the amber key |
| `--done`, `--done-soft`, `--done-ink` | green-11, 3, 12 | same steps | done stones, ticked "I did it" |
| `--info-soft`, `--info-ink` | blue-3, 12 | same steps | tips |
| `--warn-soft`, `--warn-ink`, `--warn-icon` | red-3, 12, 11 | same steps | "careful" notes |
| `--link` | blue-12 | blue-11 | links (always underlined) |
| `--focus` | blue-11 | blue-11 | focus ring |

Contrast (WCAG 2, computed from the values). Target: AAA (7:1) for body text, AA (4.5:1) for
everything else, 3:1 for outlines and icons.

| Pair | Light | Dark |
|---|---|---|
| Text on the page | 15.5 | 16.3 |
| Text on a key or card | 16.0 | 13.7 |
| Text on the amber key | 10.3 | 12.0 |
| Link on the page | 12.0 | 9.0 |
| Done / tip / careful text on its soft fill | 11.0 / 11.3 / 10.8 | 11.4 / 11.4 / 12.0 |
| Small secondary text on the page / on a card | 5.7 / 5.9 | 9.0 / 7.6 |
| Key outline against the page | 15.5 | 9.0 |
| Hollow stone ring against the page | 3.2 | 3.6 |
| Done stone against the page; tick on it | 4.5; 4.6 | 10.1; 10.1 |
| Focus ring against the page | 4.5 | 9.0 |

Two things to know:
- Amber against light paper is only 1.5:1. That is why amber never stands alone: the amber key
  has the ink outline and edge, "you are here" in the menu has an ink line under the amber bar,
  and the chosen picture also carries a tick.
- `--ink-soft` passes AA but not AAA in the light theme. Never put an instruction in it.

Exceptions to "only role tokens": `dialog::backdrop` uses a written-out `rgb(0 0 0 / 0.6)`
(older browsers do not pass custom properties to `::backdrop`), and print forces black on white.

## Type

One family, weights 400 / 600 / 750 / 800. Sizes are in `rem`, and `1rem` is 20px
(`:root { font-size: 125% }`), so the browser's or the phone's text size setting scales everything.

| Token | Size at default | Used for |
|---|---|---|
| `--t-body` | 20px | the smallest text anywhere, small print included (it is quieter, not smaller) |
| `--t-read` | 23px | lesson text |
| `--t-lead`, `--t-button` | 25px, 24px | intro lines, key labels |
| `--t-h1` | 34 to 48px | page and step titles |
| `--t-hero` | 40 to 66px | home headline |

Line height 1.55 for text, 1.15 for titles; lesson text is at most about 60 characters wide
(`--measure`). No capitals-only labels, no italics for meaning, no text drawn into pictures that
all languages share (lesson pictures are screenshots per language, made by `npm run capture`, or
wordless drawings that every language shares, `public/media/shared/`).

**Pointing in screenshots** (`capture/`, [docs/CAPTURE.md](docs/CAPTURE.md)): the marker again. A
thick amber ring with an ink line on both sides around the thing to press, an amber arrow with an
ink edge, numbered amber badges like the current stone, and never a word. Captures are 800 × 600
at 1.5× (a tablet-sized single column, readable when shrunk), light theme. The shared drawings
use the same ring and numbers on simple grey shapes (a generic phone, browser or AI app, no
company's screen), always in the light palette, so they read the same in the dark theme.

## Shape, space, targets

- Radius grows with size: `--r-1` 8px (tick box), `--r-2` 15px (keys, notes, pictures), `--r-3` 25px (cards, dialogs).
- Key outline `--bw` 2.5px, bottom edge `--edge` 5px.
- **Targets:** keys at least 64px tall (`--target`), Back / Next 72px, the home key 92px, menu and
  footer links 60px, any link in a list at least 48px. Tests fail below 48px.
- Space scale `--s-1..8` (5 to 90px). Related things sit close, groups are far apart.

## Motion

- A key sinks 5px when pressed (100 ms). A tick fills (160 ms). A dialog fades in (220 ms), the help
  sheet slides up on a phone (300 ms). The end-of-lesson tick draws once (600 ms). Nothing else moves.
- Nothing moves by itself: no carousels, no auto-advance, no video that starts alone, no timers.
- `prefers-reduced-motion`: slides become 100 ms fades, the key does not sink (colour still changes).

## Words

- A key says what it does ("Show me step by step", "Make the picture bigger"); the lesson text uses
  the same word in bold. States are words too: Done, Next for you, Learning now.
- Adult voice: direct, respectful, a little dry humour is fine. No exclamation marks in the
  interface. A tick is answered with one plain word ("Good."), the end of a lesson with "That's it.
  Lesson finished." Errors and help never apologise or shout.
- Nothing about age, anywhere ("for seniors", "easy for grandma"), and no praise a child would get
  ("Well done!", "Good job"). A unit test fails on both (`tests/unit/content.test.ts`).
- No shame: home says once that nobody keeps score and that progress stays on the device. It is
  not repeated on every screen; repeating it would sound like there is something to be ashamed of.
- The short version of a lesson is 3 to 5 lines that are useful on their own: what to do, the
  exact words to say to AI, and the one thing to be careful about.
- Numbers stay with their word: "Step 3", "5 min." use a non-breaking space (`\u00a0` in the JSON).
- Facts sit side by side, each with its own icon; never glued with dots or dashes.

## Icons

Lucide, stroke 2, sized `1.25em` beside a label. Icons that are already in the library vocabulary:
`arrow-left`, `arrow-right`, `book-open`, `check`, `circle-check`, `circle-question-mark`, `clock`,
`house`, `pause`, `play`, `plus`, `send`, `triangle-exclamation-point`, `x`.
Added for this site (library candidates): `zoom-in`, `zoom-out`, `printer`, `rotate-ccw`
("show me again"), `lightbulb` (tip), `footprints` (number of steps), `languages`, `clipboard-list`
(the short version; not a lightning bolt, which says "electricity" to anyone in a trade),
`hourglass` (steps still being written), and the pictures a lesson group can ask for in
`groups.yaml`: `door-open` (start), `wrench` (work), `shield-check` (safety).
Arrows flip in right-to-left languages (`.icon-dir`). Icons are decorative (`aria-hidden`); the
word next to them is the name.

## Screens

**Player** (`/lessons/<id>/<n>/`), the core:
- Top bar with only two keys: "Lessons" (leave) and "Stuck?" (help). No site menu here.
- Lesson name, "Step 3 of 8" + stones, the step title, then the picture or video, the text, tips,
  and the "I did it" tick.
- **Back / Next always in the same place**: stuck to the bottom of the screen on a phone, at the
  bottom of the text column on a wide screen. Next is amber and wider. They are plain links, so
  they work without JavaScript and with the browser's own Back button.
- Picture: the whole picture is a key with the words "Make the picture bigger". It opens full
  screen with Smaller / Bigger / Close keys (no pinching needed) and scrolls with one finger.
- Video: never starts by itself, captions on by default, a big Play / Pause key and "Show me again".
  The browser's own controls stay as the fallback without JavaScript.
- "I did it": a paper-list tick, remembered per learner, answered with one plain word ("Good.").
  It never blocks Next. A step with nothing to do sets `confirm: false`.
- "Stuck?" opens a sheet over the step: send this step to a helper (the device's own share sheet,
  or the link is copied), print the whole lesson, go back to the step. Without JavaScript it is a
  plain section at the end of the page.
- Wide screens: picture left, words and keys right, so a step fits without scrolling.

**End of lesson:** one green tick that draws once, all stones green, one plain sentence, and one
amber key to the next lesson. No confetti, no sound, no score.

**Lesson, first page** (`/lessons/<id>/`): the answer first. A small link to its group, the title,
then the **short version**: 3 to 5 lines on a plain sheet (a thin grey line around it, so it does
not look like a key), marked with the `clipboard-list` icon and "The main points in half a
minute". Under it one giant amber key, "Show me step by step" (or "Continue from step n"), then
the minutes and the list of steps. A lesson whose steps are not written yet (`draft: true`) shows
its short version, an honest note, a plain key to the next lesson and a link back to the list; it
has no player, end or print page, so nobody lands on an empty step.

**Home:** a headline, who it is for in one line, one giant amber key, and next to it three promises
on a plain sheet (no account, progress is not sent anywhere, no ads). Under them every lesson by name,
under its group, as plain links: someone who came for one answer is one press away from it. Then a
plain "See all lessons" key. No pictures: the lessons are the content. With progress, the giant
key becomes "Continue" and says which lesson and step. On a shared device home first asks "Who is
learning?".

**Start question:** "Do you have an email address?" with three ready answers (yes / no / not sure)
as big keys; each says which lesson it opens. Under them "I know this, skip" goes straight to the
lessons list. Nothing is typed, nothing is stored. Where each answer leads: `site.config.yaml > start`.

**Lessons list:** two or three groups named in `content/<lang>/groups.yaml` ("First steps", "Use AI
for work", "Stay safe"), each a heading with its picture and one line; small keys at the top jump
to a group. Big cards, the whole card is a link, nothing is locked and nothing is numbered (a
number says "do these in order"), every card says how long it takes. Done = green tick + the word
"Done"; started ones say "Continue from step n". A card is marked "next for you" with the amber
key only after the learner has begun something: on a first visit nothing is pushed. A lesson with
only its short version says "Half a minute. Only the short version, for now."

**Who is learning:** up to four tiles with a picture and a name. Adding: tap one of twelve pictures
(the chosen one is amber and ticked); the name is optional (input order: tap > type). Removing asks
first: "No, keep" comes first, "Yes, remove" is the only red-outlined key on the site. Stays on the device.

**Print:** each step with a box to tick by pen, the picture and the tips, black on white.

## Rules to keep when adding a screen

1. One amber key per screen. If two things look equally important, one of them is not.
2. A new control is a key (`.button`, `.choice`, `.lesson-card`, `.tick`, `.who-tile`) or an
   underlined link. Never a bare icon, never hover-only, never a hamburger, never a carousel.
3. Words first: every icon has a label; every state has a word (Done, Next for you, Learning now).
4. Same thing, same place, same name. A key's label is the name the lesson text uses for it.
5. Sizes in `rem`, widths by `min-height` / `max-width`, never a fixed height around text.
   Check at 320px wide and with text twice as big (tests do).
6. Colours only through role tokens; both themes; no inline `style=""` (the CSP forbids it).
7. All text from `locales/<lang>.json` or `content/`; nothing about the country or operator in `src/`.
8. Works without JavaScript first; JavaScript only makes it nicer.
9. The answer first: a screen that teaches something starts with the short version, and the long
   way is one press away. Nothing is locked behind a question or an earlier lesson.
10. Written for an adult of any age: no word about age, no childish praise, no "easy".

## Old devices

No `light-dark()`, no `:has()`, no container queries, no `color-mix()`. Dark theme is a media
query over custom properties. `<dialog>` is feature-tested: without it, help is a section on the
page and the picture link opens the file. `min()` and `dvh` have plain fallbacks before them.

## Text size and zoom

- Browser zoom and the browser's font size setting scale the whole layout (everything is `rem`).
- `<meta name="text-scale" content="scale">` asks Chrome on Android (146+) to apply the phone's
  text size; `text-size-adjust` is left alone so the older Android text scaling keeps working.
- With text twice as big, or on a phone held sideways (screen shorter than 24 lines), Back / Next
  stop sticking and sit at the end of the step, so they never cover the lesson.
- While they stick, the page keeps 7rem of scroll padding, so the thing in keyboard focus is never
  hidden under them.
- Known limits: iOS "Larger Text" does not reach web pages (Safari's own "aA" zoom does);
  the text-scale tag is new and not yet checked on a real Android phone at the largest setting.

## Review results (2026-12-13)

| Checklist | Result |
|---|---|
| UX-02 WCAG 2.2 AA | axe: no serious or critical issue on every page of the build, in light and dark, and with the help sheet, the bigger picture, the tick and the learner form open. Extra tests: text ≥ 20px, targets ≥ 48px, reflow at 320px, text twice as big, reduced motion, focus never under Back / Next, focus goes into a dialog and back to the key that opened it. |
| UX-01 interface review | 55 checks run by an independent reviewer, 14 not applicable. |
| UX-03 widget behaviour | 24 checks. Dialogs are native `<dialog>` (focus trap, Escape, focus returns), the tick a native checkbox, pictures native radios, "manage learners" native `<details>`. |
| UX-04 machine-made tells | 22 checks: no capital-letter labels, dot-joined facts, arrows as words, cards in cards, glass, glow, gradients or motion on load. |

The review found 17 points. 15 are fixed (focus hidden under Back / Next, focus lost when a zoom key
switches off, amber as the only cue, the remove question, missing h1, exclamation marks, picture
sizes, theme-color, unnamed scroll area, link acting as a button, silent name limit, a wrong key
label, numbers splitting from their words, 18px small print, the tick without JavaScript).
One is accepted: the bigger-picture dialog is named by `aria-label`, it has no visible title.
One is open for the lesson writers: the sample video needs a poster and its content described in the
step text (WCAG 1.2.3 / 1.2.5) when real videos arrive.

**Audience change (same day):** the screens were reviewed again after the site was widened from
"older people" to any adult beginner. UX-01: 70 checks run, 33 not applicable, 9 failed and are
fixed. UX-02: 56 run, 24 not applicable, no hard fail. UX-03: 70 run, 62 not applicable, none
failed. UX-04: 23 run, 2 failed and are fixed. What changed: home lists every lesson instead of
three look-alike group cards and a drawing; the promises sit next to the key; the lessons list
lost its numbers and its "next for you" on a first visit and got jump keys; a draft lesson leads
on to the next one; the short version is marked with a clipboard, not a lightning bolt. A native
speaker pass over the Lithuanian texts fixed about 30 points.

## Library candidates (reusable patterns from this project)

- **Atkinson Hyperlegible Next** (Braille Institute, OFL-1.1, `@fontsource-variable/atkinson-hyperlegible-next` 5.3.1,
  https://www.brailleinstitute.org/freefont/): the typeface for low-vision readers and first-time users.
- **Lucide names** for the vocabulary: `zoom-in`, `zoom-out`, `printer`, `rotate-ccw`, `lightbulb`, `footprints`,
  `languages`, `clipboard-list`, `hourglass`, `door-open`, `wrench`, `shield-check`.
- **"Keys, marker, stones"** as a pattern set for first-time users of any age (own work, this file).
- **"Short version first"** as a content pattern: 3 to 5 useful lines, then one key to the full steps.
