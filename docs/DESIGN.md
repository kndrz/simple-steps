# docs/DESIGN.md: how Simple Steps looks and behaves

Read this before changing any screen. It records what was chosen, from where, and why.
Proof: [`docs/screenshots/`](screenshots) (phone + desktop, light + dark) and a 25-second
walkthrough (home, "Where do I start?", a level, a lesson's first page, a step),
`docs/screenshots/walkthrough.mp4`. Tokens live in `src/styles/tokens.css`; this file
explains them.

## Who it is for

The main group is adults of about **40 to 60** who never got on with computers, phones or AI;
then anyone, at any age, who is not at ease with technology: a mechanic or a plumber who never
needed a computer, a parent, someone retired. The site is not built "for the very old": it should
look and feel like a normal, modern, well-made site that a 45-year-old is happy to use, and good
accessibility (big enough text, clear contrast, large targets) comes with it, not instead of it.
None of them has the habit of "just try it", and nobody wants to be seen not knowing. So:

- they must always know **where am I, what do I press next, and that nothing can break**;
- they **start at once**: a lesson's first page has its Start key on the first screen, the answer
  (the short version) right under it, the full lesson only if they ask for it;
- they read **one action at a time**: a step shows what to do now; its other lines wait folded
  under one key that names them ("Help: tabs and tip");
- nothing on a screen may make them feel old, slow or small: nobody should feel ashamed that
  they came to learn, and they should get the information easily and quickly.

Big text and big keys stay: they help everyone, and they are never mentioned as a feature.

## Three ideas that carry the design

| Idea | Rule | Why |
|---|---|---|
| **The marker** | Amber is used for one thing per screen: the key to press next. It also marks "you are here" (current stone, current menu item, current learner). Nothing else is amber. On a step with "Open gmail.com" that key is the amber one until it is pressed; then "I did it, next" takes the amber back. Words to copy with no Open key after them: their "Copy" key is the amber one, then Next. A step with a practice ("Try it") or a box to write in: Next is plain until the practice is finished or the box pressed, then amber (still pressable, nothing locked); the walk Copy, Open, Next follows the practice. One function decides it (`src/lib/marker.ts`, `src/scripts/marker.ts`). In a Windows contrast theme (forced colours) the next key takes the theme's highlight colours instead. | Like a highlighter on a paper manual: the eye finds the next action without reading. |
| **Keys** | Everything you can press has a dark outline and a thick bottom edge, and sinks when pressed. Nothing else has them. | One sign for "this can be pressed", learned once on the first screen. No hover is needed to find out. |
| **Stones** | Steps are a path of round stones: done = green with a tick (a step to read once opened, a step to do left with "Continue"), a step to do seen but not done = full grey, now = bigger, amber, with the number, not seen yet = hollow. Always next to the words "Step 3 of 8". | Shows how far it is without a percentage, and never by colour alone. A finished lesson is all green (owner, 2026-12-24: half grey read as "not finished"). Opened on step 6, steps 1 to 5 are hollow. |

Tone: a sturdy everyday tool, the kind you would keep in a workshop. Amber on near-black ink
(the colours of a tape measure or a warning label), warm grey paper, plain words, nothing cute.
No gradients, no shadows other than the key edge, no decoration that could be mistaken for a
control, no stock pictures of people. The one place with a little play in it is the drawing behind
"Explain it simply" ([Explain-simply illustrations](#explain-simply-illustrations)), and it is
shown only when asked for.

## What comes from the design library

From the maintainer's design library (approved, openly licensed items only; licences in `docs/CREDITS.md`).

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
| `--sunken` | sand-3 | sand-2 | picture frame, hollow stones, the footer's band |
| `--ink` | sand-12 | sand-12 | all text |
| `--ink-soft` | sand-11 | sand-11 | small secondary lines only (lesson name, minutes, hints) |
| `--key-line` | sand-12 | sand-11 | outline + bottom edge of keys |
| `--marker` / `--marker-press` | amber-9 / 10 | amber-9 / 10 | the next key, "you are here" |
| `--marker-line` | sand-12 | amber-8 | outline of the amber key |
| `--done`, `--done-soft`, `--done-ink` | green-11, 3, 12 | same steps | done stones, ticked "I did it" |
| `--info-soft`, `--info-ink` | blue-3, 12 | same steps | tips, the label "Updated" |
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
| `--t-h1` | 34 to 48px | page and step titles (a step's title beside its picture on a wide screen: 36px) |
| `--t-hero` | 40 to 66px | home headline (on a laptop sized by its column, three lines) |

With the text twice as big on a phone (a column under 12rem) titles come close to the text's own
size, as an app's titles do at its largest text sizes: a page's title takes `--t-h3`, a section's
or a card's `--t-read`, an intro line `--t-body`; under 9rem (a 320px phone) the title `--t-read`
and a section's or a card's name the text's size in bold. A step's title follows the same sizes
there, the come-back card's title takes its icon into its line, and the path of stones keeps one
row at about its usual size (look round 6: "Nukopijuokit|e" and seven stones on two rows at 320px). At 768 to 1024px the lists of
lessons and home's levels stand in one column there (a container query on `main`, 34rem): in two,
"Kompiuter|is,", "Pažengusi|ems" and "Nufotografuo|kite" broke inside (look round 5,
`tests/e2e/look.spec.ts`). Cards and sheets keep a slim edge then (`--s-2` at the sides).

Line height 1.55 for text, 1.15 for titles; lesson text is at most about 60 characters wide
(`--measure`). No capitals-only labels, no italics for meaning, no words of ours written into a
picture (lesson pictures are screenshots per language, made by `npm run capture`, or drawings that
every language shares, `public/media/shared/`; a shared drawing holds only numbers, web addresses
and product names).

**A step picture shows exactly what the learner does** ([docs/CAPTURE.md](CAPTURE.md#what-a-step-picture-shows)):
the real web address, the real page, the real button or icon, the spot marked. In a picture:
text that reads the same in every language (web addresses, product names, numbers, example codes)
and the real interface of a page in the lesson's language. Not in a picture: words we add (labels,
captions, speech bubbles); they live in the step text.

**Pointing in screenshots** (`capture/`, [docs/CAPTURE.md](CAPTURE.md)): the marker again. A
thick amber ring with an ink line on both sides around the thing to press, an amber arrow with an
ink edge, numbered amber badges like the current stone, and never a word. Captures are 800 × 600
at 1.5× (a tablet-sized single column, readable when shrunk), light theme. A screenshot of a page
the learner opens by typing its address sits under a plain browser bar (72px: back, forward and
reload signs, the address in a white field with an ink line, in the site's font) that shows that
address; the bar is ours, in our colours, so it is never taken for part of the other company's page.

**Shared drawings** use the same ring and numbers on simple grey shapes, always in the light
palette, so they read the same in the dark theme. A drawing of one app's screen (`shared/chatgpt/`,
`claude/`, `copilot/`, `gemini/`) is a browser window with the real address and the app's name as
plain text, the app's real layout and the real shapes of its icons, and no logo or brand colour.
On a phone (`shared/chatgpt/phone-*.svg`, `shared/phone/`) the whole phone is drawn, so the address
stays in sight, and the part that matters is shown again beside it, enlarged, with the mark. A
drawing for "any AI app" or "any browser" stays generic. Every step picture marks the spot; an
idea with nothing to press is the only exception.

## Shape, space, targets

- Radius grows with size: `--r-1` 8px (tick box), `--r-2` 15px (keys, notes, pictures), `--r-3` 25px (cards, dialogs).
- Key outline `--bw` 2.5px, bottom edge `--edge` 5px.
- **Targets:** keys at least 64px tall (`--target`), Back / Next 72px (64px on a phone, in a bar
  no taller than 80px), the home key 92px, menu and footer links 60px, the player's two top keys
  56px (48px on a phone), any link in a list at least 48px. Tests fail below 48px.
- A key's sides are 1.4rem, never more than 8% of the screen: with the text twice as big on a 320px
  phone wider sides left a key's words 80px and broke "Tęsti" in two. On "Save my progress" a
  key's icon stands above its words when a step's room is under 10rem (a 320px phone, text twice
  as big: "Tikrint" and "i" were on two lines; `tests/e2e-sync/a11y.spec.ts`).
- A key's words break between words, never inside one (round 4). In a column under 12rem (text
  twice as big on a phone) a key is a block of text with its icon in its first line, so its words
  wrap as a sentence does (beside an icon in a row, "Praleis" and "ti" stood on two lines); an
  address in a key or a copy key breaks after a dot, a slash or the @. Only a word longer than the
  key's line may break (`tests/e2e/a11y.spec.ts`).
- Space scale `--s-1..8` (5 to 90px). Related things sit close, groups are far apart.

## Motion

- A key sinks 5px when pressed (100 ms). A tick fills (160 ms). A dialog fades in (220 ms), the help
  sheet and the "Explain it simply" sheet slide up on a phone (300 ms). The end-of-lesson tick draws
  once (600 ms). A diagram behind "Explain it simply" builds up once when its sheet opens, part
  after part in reading order (about 0.6 s, [Diagram kit](#diagram-kit)): it answers the press, it
  shows the order. Nothing else moves; the drawn scenes never do.
- Nothing moves by itself: no carousels, no auto-advance, no video that starts alone, no timers.
- `prefers-reduced-motion`: slides become 100 ms fades, the key does not sink (colour still changes),
  a diagram is simply there.

## Words

- A key says what it does ("Show me step by step", "Make the picture bigger"); the lesson text uses
  the same word in bold. States are words too: Done, Your next lesson, Learning now.
- Adult voice: direct, respectful, a little dry humour is fine. No exclamation marks in the
  interface. A tick is answered with one plain word ("Good."), the end of a lesson with "That's it.
  Lesson finished." Errors and help never apologise or shout.
- Nothing about age, anywhere ("for seniors", "easy for grandma"), and no praise a child would get
  ("Well done!", "Good job"). A unit test fails on both (`tests/unit/content.test.ts`).
- No shame: home says once that nobody keeps score and that progress stays on the device. It is
  not repeated on every screen; repeating it would sound like there is something to be ashamed of.
- The short version of a lesson is 3 to 5 lines that are useful on their own: what to do, the
  exact words to say to AI, and the one thing to be careful about, if there is one.
- **Simple first** (owner, 2026-12-21: "easy lessons, not hyper paranoid doomsday scenario
  conspiracy theorist hand workshop ... they need to be simple, quick, good easy results"). A lesson
  gets a good result quickly. Safety only where an action is truly risky, as one calm line, never a
  step of its own outside the Stay-safe lessons. No busywork: no paper slips, no clean copies, no
  made-up letters, no checks "just in case" ([LESSONS.md](LESSONS.md#simple-first)).
- The key to the everyday comparison is called "Explain it simply": what the learner asks for, in
  their own words. Never "for beginners", "for dummies" or "like I'm five". Its lines compare, they
  do not repeat the short version in smaller words.
- Numbers stay with their word: "Step 3", "5 min." use a non-breaking space (`\u00a0` in the JSON).
- Facts sit side by side, each with its own icon; never glued with dots or dashes.

## Icons

Lucide, stroke 2, sized `1.25em` beside a label. Icons that are already in the library vocabulary:
`arrow-left`, `arrow-right`, `book-open`, `check`, `circle-check`, `circle-question-mark`, `clock`,
`house`, `pause`, `play`, `plus`, `send`, `triangle-exclamation-point`, `x`.
Added for this site (library candidates): `zoom-in`, `zoom-out`, `printer`, `rotate-ccw`
("show me again"), `lightbulb` (tip), `footprints` (number of steps), `languages`, `clipboard-list`
(the short version; not a lightning bolt, which says "electricity" to anyone in a trade),
`hourglass` (steps still being written), `info` (home: how this site works), `users` (home: a
shared device), `shapes` ("Explain it simply": a few plain shapes, like
its drawings), `chart-no-axes-column-increasing` (a level: bars that grow), `layout-grid` (the
list by topic), `compass` ("Where to start?", the start flow), `signpost` ("Which level fits me?"), `search` ("Find a lesson" on the lessons list), `monitor-smartphone` (the devices a lesson is
for), and the pictures a lesson group can ask for in `groups.yaml`: `door-open` (start), `wrench`
(work), `shield-check` (safety), `pointer` ("Try it": a hand that presses), `list-checks` ("Check
yourself"). Inside a "Try it" look-alike screen, apps and settings rows get plain pictures from a
fixed list (`PRACTICE_ICONS` in `src/lib/practice.ts`), never an app's logo. `toggle-left`: a
lesson that is switched off on this website. `copy` (the key next to an email address; `check`
once it is copied). **Learner pictures** ("Who is learning?") are line
drawings too, never emoji (old phones without an emoji font showed empty boxes): `flower-2`,
`cat`, `dog`, `coffee`, `tree-deciduous`, `fishing-rod`, `person-cycling`, `library`, `star`,
`wrench`, `volleyball`, `car`, and `face-slightly-smiling` for a learner who has not picked one
(`src/lib/pictures.ts`). No emoji anywhere in the site's own words or code (a unit test).
Arrows flip in right-to-left languages (`.icon-dir`). Icons are decorative (`aria-hidden`); the
word next to them is the name.

## Screens

**Player** (`/lessons/<id>/<n>/`), the core:
- Top bar with only two keys: "Lessons" (leave) and "Stuck?" (help). "Lessons", like "Back to all
  lessons" at the end of a lesson and on its questions, opens the list at this lesson's card, its
  "Continue" in sight (`lessonsAt`; journey audit 2026-12-24: the list is 26 phone screens long);
  a card taller than the screen scrolls on to its key, its title above the edge. No site menu here. On a
  laptop (from 992px) the stones stand between the two keys, like an app's progress bar, and the
  words' column starts with the lesson's name and "Step 3 of 8" (`tests/e2e/look.spec.ts`). The
  laptop layout follows the step's room in rem (45.6rem, a container query), not the screen's width:
  with the text twice as big a laptop shows the step in one column as a tablet does, the top keys in
  one row (round 3). Back / Next make room only for what stands under them: on a laptop they are
  under the words' column, and Try it's screen beside them stays right under its task (round 4: 60px
  of empty room was kept for them). With the text twice as big, when the Open key or the come-back
  card's keys would wait under Back / Next, the step's head gets compact (`is-snug`: no "Step 3 of
  8", smaller stones and title) so they stay on the first screen (`tests/e2e/refit.spec.ts`).
- Lesson name, "Step 3 of 8" with the stones under it (one row: fourteen stones fit at 360px), the
  step title, then the picture or video, the text, the warning, the "Help" fold and the "I did it"
  tick. The warning comes right after the text, before "Explain it simply": on a laptop its label
  is on the first screen (round 4: at 1366 × 768 Back / Next ran through it). On a phone where it
  would not stand whole above Back / Next there, it goes right before the text, when it then
  stands whole above them with the text's first line (and the Do block's key) still in sight; the
  picture takes the place left (after the text, or after the Do block). Too tall even for that, it
  stays after the text and goes on under the keys as a long text does (review of PR 209: lesson 65
  step 4's warning at 320 × 568 sat under the keys, and Next is always in reach; `src/scripts/fit.ts`,
  `tests/e2e/fold.spec.ts`). Of the ways tried, the cleanest: always first would push the text's
  first line off small phones, and keeping it after the text while shrinking the picture cannot
  make room for a 200px box at 320px. Line 3, the cookie
  line and line 4 under an Open key are sentences: Back / Next never split one between its rows,
  it is in sight whole or waits whole under them (round 9: a Lithuanian line 3 stopped at
  "…spauskite **Įklijuoti**, tada"; `src/scripts/fit.ts`, `tests/e2e/open.spec.ts`). On a step with a
  Try it screen the screen takes the picture's place, right under the title, and the step's own
  picture (if any) follows the text: on a phone the thing to act on is on the first screen.
- **One action on top, the rest in one fold** (council 2026-12-18, [decision 008](decisions/DECISIONS.md#008-less-reading-a-clear-win)).
  In sight: the title, the picture, the step's text, its Open key, its warning (only where the
  lesson has one) and "I did it, next". Everything else the step says waits in one `<details>`
  after the text and the warning, closed on every visit: a plain key with a lifebuoy and a small
  arrow that names what is inside, "Help: tabs and tip" (`player.extra.*`, the parts joined the
  language's own way), and stays down while open. Inside: both ways between the tabs in full,
  "Show me how to switch tabs" and the tip. "If you opened another app: …" stands in sight after
  the step's words and its warning (look round 5, the outside review of clarity round 4: folded, a
  learner already in the mail app had no way back on view; decision 008's "watch" item), on the
  first step of the lesson that involves another app; on its later ones it waits in "Stuck?" (journey
  audit 2026-12-24: word for word on lesson 34's steps 2 to 5, it only pushed the picture down). One level only: "Show
  me how" opens a sheet over the step, never a second fold. It opens without JavaScript and by
  keyboard, and nothing leaves the page (`tests/e2e/step-extra.spec.ts`). About half of a step's
  words were lines the site adds: lesson 1 step 7 on a 390px phone went from 115 visible words
  to 95; all 164 steps: LT 85 → 72 on average, EN 113 → 95 (the step texts themselves are the
  Clarity loop's, held to a [budget in letters](LESSONS.md#less-to-read)).
- **The first screen of a phone** (from the first iPhone SE, 320 × 568, up) shows, without
  scrolling, the title, the first line of the text and the picture (or the Try it task and what it
  asks to press, see "Try it"), all above Back / Next, the Do block's amber key too. The picture
  moves to where it fits (beginner walk, round 7a: it stood under all of the step's lines): right
  after the step's words, before Copy / Open, when it fits there whole; else right under the title
  (and the come-back card); else the first of the two where it keeps 120px (a window around marks
  140px), just small enough for its zoom key, the first line and the amber key to fit under it
  (`src/scripts/fit.ts` › placePicture, `tests/e2e/picture.spec.ts`). Neither: it waits after the
  Do block. Tablets, laptops and a page without JavaScript keep the words, the Do block, then the
  picture. On a tablet or laptop a picture under the words (beside a worked example or a Try it)
  gives way so its zoom key stands above Back / Next while it keeps 160px; with less room it waits
  whole under them (round 17 walk: lesson 25 step 2; lesson 21 step 10's Try it leaves 130px, and
  its practice is the first task there). After Copy on a phone, the page brings up the Open key's
  lines and, when it fits too, the picture right under them (lesson 40 step 3). A short phone also sets the
  parts above the picture closer, the title smaller, and leaves "Step 3 of 8" to the stones (screen
  readers still hear it), and a step's words, its Copy key and the Open key after them closer, the
  two keys 56px like the come-back card's (the fold sweep of 2026-12-25: on the first SE the Open key
  waited 0 to 10px under Back / Next on 72 pages; under 700px covers the 375 × 667 phones too). The trademark line of a step's picture stands under the step's text, so
  the text starts right under the picture. A step that shows the come-back card (below) has the
  card there instead of part of the picture, until the learner closes it.
- **Sizes and languages it must hold** (`tests/e2e/fold.spec.ts`): every step of every lesson in
  every language at 320 × 568, 360 × 740, 375 × 667, 393 × 727 and 412 × 915, and once more at
  360 × 740 in a made-up language whose words are 40% longer than English (the test makes it from
  `locales/en.json`): a German or Finnish fork must fit too. **Rule: no layout may depend on the
  length of a language's words.** Measure, don't guess: a row of keys that must stay one row gives
  up room, words last, until it fits (`src/scripts/squeeze.ts`): first every key drops its icon and
  keeps its words, then the keys' sides grow slimmer; only then do "Lessons" and Back keep only
  their icon, then "Stuck?" (a bare icon is guessed wrong: words before icons); their words stay for
  screen readers. With very big text the keys get their words back and take two rows instead.
- **Back / Next always in the same place**: stuck to the bottom of the screen on a phone, at the
  bottom right of the frame on a wide screen, whatever the step holds. Next is amber and wider. They are plain links, so
  they work without JavaScript and with the browser's own Back button. **A step that has just
  opened takes no press on them for half a second** (a clear sheet over the bar, `nav-arm` in
  `player.css`; the same on the test's page and on the device question): the second press of a
  double click lands on the next step's keys, in the same place, and it skipped that step unread
  and ticked it. The keyboard and screen readers are not held (`tests/e2e/player.spec.ts`). **Anywhere
  else, too, the second press of a double click does nothing** (`public/frame-guard.js`,
  `tests/e2e/double-press.spec.ts`): it shut the sheet the first one had opened, opened a website
  twice, answered the next practice task. Keys made to be pressed again and again (a picture's Smaller
  and Bigger) are named there. On a step to do
  (`kind: do`) the amber key says **"I did it, next"** (last step: "I did it, finish"): it ticks
  the step and goes on. **"Skip this step"** under the tick goes on without ticking (screen readers
  hear "Goes on without ticking this step."). It is not called "Next": lessons ask to press an
  app's own **Next** right above it, and the learner pressed ours. A unit test compares every
  step's bold button names with the words of the keys that step shows (`tests/unit/nav-words.test.ts`).
  Steps to read or to spot keep "Next". The keys never cut a key in two (WCAG 2.5.8: half a key is
  too small to press): the tick, "Skip this step", help after the text and each part of Try it
  (the practice's drawn keys too). A block whose key would peek out from under them moves down just
  enough for their top edge to fall between two keys (`src/scripts/fit.ts`, `tests/e2e/fold.spec.ts`).
  **Not the Do block** (the step's own action: the way to a skill, Copy, Open with lines 3 and 4,
  the box to paste into, the screenshot to pick): it stays where the words leave it, and a key of
  it cut by Back / Next says "there is more". Moved whole under them it left a screen that looked
  finished, and learners pressed Next past the task (live review 2026-12-24). A read line under the
  Open key (the cookie line, lines 3 and 4) may wait whole under the keys so their edge never runs
  through its letters (round 9); after **Copy** it comes back up next to its key. Where lines 3 and
  4 would wait under the keys, they stand closer and the cookie line goes after them
  (`is-open-tight`, `src/scripts/fit.ts`): on a laptop always (round 13), on a phone only where that
  brings line 3 whole above the keys (walkthrough round 19); elsewhere on a phone "More below" says
  the rest is there (below). A key that turns
  amber comes into sight: after **Copy** the step scrolls so the Open key, line 3 and line 4 stand
  above Back / Next (`fold.spec.ts` at 320 × 568, 360 × 640 and 412 × 760, also with the text 1.3
  times bigger). Browser Back to a step shows its tick as
  saved (the page is read again when the browser shows it from its memory).
- Picture: the whole picture is a key with the words "Make the picture bigger". It opens full
  screen with Smaller / Bigger / Close keys (no pinching needed) and scrolls with one finger.
  Close is the amber key, except when fitting the picture to the screen made it hardly bigger
  (under 1.25 times, a phone): then Bigger is, until it is pressed once (`src/scripts/zoom.ts`).
  **On a phone** a screenshot shrinks to a third and its words to 6 to 8px, so a picture with marks
  shows a window around them instead, about twice as big (`src/lib/crop.ts`; the marks are found
  in the pixels, `capture/picture-marks.json`). The key then says "Show the whole picture" and
  opens all of it. A picture whose marks cover nearly all of it shows whole. It is an `<svg>`
  window on the same file: no second download. Without JavaScript the window has the picture's
  shape; with it, the window takes the shape of the box the phone gives it, so a low box shows a
  wider strip around the same marks, never a small picture between grey bars. Every mark stays
  whole with 24px of the picture around it (an arrow's head is wider than its box in the marks
  file), and on the small phones each mark is at least 24px on the screen (a test): the window
  never gets so low that its smallest mark would be less; it reaches down to the keys instead
  (`src/scripts/fit.ts`, the marks file's sizes in `data-mark`). Under 360px the
  picture goes from edge to edge. The link is named by what it does ("Show the whole picture");
  the picture's description is its description, not part of its name.
- Video: never starts by itself, captions on by default, a big Play / Pause key and "Show me again".
  The browser's own controls stay as the fallback without JavaScript.
- "I did it": a paper-list tick, remembered per learner, answered with one plain word ("Good.").
  It never blocks Next. Only a step of `kind: do` has it (the learner acts now); a step to read or
  an example to spot has none ([step kinds](LESSONS.md#step-kinds)). With the text twice as big on
  a phone "Good." takes a row of its own, so the page never scrolls sideways.
- **"Open gmail.com".** A step that sends the learner to a real website (`open:` in the step,
  [LESSONS.md](LESSONS.md#doing-it-on-the-same-device)) has a big key right under its title with
  the real address on it, "Open gmail.com" and the new-tab icon. It opens the site in a new tab
  (`target="_blank" rel="noopener"`), so the lesson keeps its tab and nobody types an address into
  the lesson's own address bar. Under it, the way back: "**Back to this lesson:** press ⧉ and
  choose this lesson." The key is amber until it is
  pressed, the bar's "I did it, next" a plain key; once pressed they swap (the marker). On a phone
  the key, the first line of the way back, the top of the picture and its zoom key stand above
  Back / Next at every size and language (`tests/e2e/fold.spec.ts`, `tests/e2e/open.spec.ts`).
  On a Try it step the key follows the practice and the text: practise first, then the real thing.
  Until the practice is finished it is a plain key (the practice is the thing to do); then it moves
  into the "Practice finished" box, turns amber, whole and in sight above Back / Next on a 320px
  phone, and takes the focus (`tests/e2e/way-back.spec.ts`). "Practise again" makes it plain again
until the practice ends again. Pressed before the practice ended, it leaves Next to turn amber at the end. Without such a
  key, a chat whose answer is written in advance (`reply:`, AI's in lesson 5) ends with that answer in view, the verdict
  under it, and the focus on it: the answer is what the task was for. A lesson with
  `open:` of its own has the same key and way back at the foot of its short version on its first
  page (not on the print sheet), as a plain key there (the amber one is "Show me step by step"),
  its way back starting "It opens in a new tab." (read on its own, nothing else says it).
- **Both ways between the tabs.** Back is never a way back: on a phone it closes a tab a link
  opened, on its first page; after a page or two on the site it walks through those pages and
  stops. The tabs always work. The learner reads
  a step here and does it on the site, so every step that goes on in the opened tab has one
  short line under its title, left-ruled, the first thing after it, with the site's name: "**Work in
  the Google tab.** Tab gone? Open Google again" (`wayBack.site.short`). On a phone it says
  the key to that tab too, in a few words: "Press ⧉ and choose it." (`wayBack.site.go.<device>`;
  outside review of clarity round 6: only "Help" said it); a computer's tabs are in sight. On the
  smallest phone (320px) the line keeps to three rows, or it pushes the picture down (fold test). Both ways in full
  wait in the step's "Help" fold: "**Switch to the Google tab:** press ⧉ and choose it. Come back
  the same way: choose this lesson." (on the Open key's own step "**Back to this lesson:** …"
  stays in sight under the key: 2026-12-17 real-user feedback). The
  words name the exact key on the learner's device, with a small drawing of that key in the line
  (`src/components/TabsIcon.astro`): Chrome on Android the square with a number, drawn as a plain
  square (with its number it read as a picture's mark ②: the 320 × 568 walk) (no place: Samsung
  Internet has it at the bottom), Safari on an iPhone More (⋯) at the bottom right, then All Tabs,
  a computer the tabs at the top of the window; without JavaScript "choose it among the browser's
  tabs". On a phone the words also follow the browser, read from its name for itself
  (`src/scripts/open-link.ts` › `wayOf`; review 2026-12-20: Chrome on an iPhone was told Safari's
  way): Chrome, Firefox and Edge on an iPhone press the square with a number at the bottom ("Switch
  tabs" in Chrome) and come back from an app by "the browser", never Safari; Samsung Internet gets
  its own **Show me how** with the square at the bottom. Their "Show me how" has no drawing (lesson
  0's show the device's usual browser) and no numbers. A lesson for computers only shows the
  computer's words without JavaScript and keeps every device's: read on a phone, its Open key
  opens a tab on that phone, so the line and **Show me how** show that phone's way (look round 5). A step that
  involves another app says what to do first, then, after its words and in sight, "**If you opened
  another app:**" the app switcher, then the browser. Which steps get a line is found from the steps' data
  (`src/lib/come-back.ts`, [LESSONS.md](LESSONS.md#doing-it-on-the-same-device)). Under the Open
  key the line is one way, "**Back to this lesson:** …", its number ("4.") in the line itself. The
  words to copy above the keys show three lines on every screen; when there are more, two lines end
  in "…" and **Show all the text** takes the third line of its own (never over a cut word). The Copy
  key copies them all, and without JavaScript every line shows. On a step for computers only, the
  screenshot box's key is a plain **Or choose a file** and the step's text says Ctrl and V; once the
  picture shows, Next turns amber. The site's line ends with a plain link
  (the Open key's arrow out of a box), "Tab gone? Open Google again", running on after its words
  and 48px tall to press: the key's address again, in a new tab. On the shortest phones (568px) it
  follows the step's text instead, so the picture's marks stay 24px. On a Try it step (a later
  step of an app tour, [decision 009](decisions/DECISIONS.md#009-a-try-it-on-the-step-it-practises))
  the line, link and all, moves to the top of the step's text, after the practice: read under the
  title it would send the learner to the other tab before practising. Without JavaScript the
  practice is hidden and the line stays under the title.
- **"Show me how to switch tabs"**, a plain key in the "Help" fold of every step with the key or a
  way-back line, and behind the come-back card's "Show me how" (which opens the sheet
  without opening the fold). It opens a sheet over the
  step, like "Explain it simply": lesson 0's drawing of both ways on the learner's device and its
  lines, numbered like the drawing, then Close. The lesson's address never changes, so nothing is
  lost (`tests/e2e/way-back.spec.ts`). Without JavaScript it opens under its key with every device.
- **The tab's name** starts with the site and the step, "Ir aš moku · 3/8 Susikurkite el. pašto
  dėžutę" (`player.tabTitle`): in a list of tabs the lesson's tab is the one with the site's name,
  and the number says where the learner stopped. The device question on a step's address (lesson
  0 asks it on its step about tabs) is named the same way, "Ir aš moku · 8/8 …". The tab's icon is the site's own, an amber square
  with a dark stair (`public/favicon.svg`), unlike any other site's; Chrome, Samsung Internet,
  Firefox and Safari from 26 show it (older iPhones show a letter tile, and the name does the work).
- **Outside links in text** (a tip's link to a help page, a legal page's link to an authority)
  open in a new tab like the key, with its new-tab icon small after the words and "(opens in a new
  tab)" for screen readers (`src/lib/markdown.ts`). The lesson never loses its tab.
- **Come-back card**, for another app. Some steps send the learner to another app (the email app,
  WhatsApp, the camera), often on the phone they read the lesson on. On the first of the learner's
  steps that sends them out (found from the step's data, `src/lib/come-back.ts`; a lesson whose
  first step out has the Open key gets none), a slim framed card right under the step's title says, in one bold line, "Keep this
  lesson open, then come back here.", with two small keys side by side under it: "Show me how" (it
  opens the "Show me how" sheet over the step) and "Got it". About 140px on a 360px phone (polish
  board 2026-12-24: with a question about the device, a second sentence and two keys a row each it
  took the whole first screen, and the question named a computer in lessons for phones only). "Got it"
  closes it on this device for good (`<siteId>:come-back:v1`). Above the picture and the text, so
  it is read before the step sends the learner away (under the text it was two screens down). On a phone it takes the
  place of part of the picture: the picture shrinks as far as it may, and the card's title stands
  on the first screen at every phone size, in every language, with the first line of the step's text still in sight under it (`tests/e2e/fold.spec.ts`). Closed,
  the picture takes its room back and the focus goes to it. On a Try it step (lessons 4, 6, 10 and
  12) the card follows the practice, right before the step's words: the practice never leaves the
  page, the real task after it does (look round 6: on a phone the card stood first and only the
  empty top of the practice showed above Back / Next). The practice comes first, as after "Start
  here"; the card is read on the way to the real task (`src/components/ComeBack.astro`, fold and
  come-back tests at 320 to 412px with the card open). Never in lesson 0; hidden without
  JavaScript (`tests/e2e/come-back.spec.ts`). Only on the device the task is done on: on a
  computer, a phone task shows none (an iPad does a phone's task itself, as an iPhone does); on a
  device's own steps (`/android/…`, `/windows/…`), only that device shows it, an iPad on the
  iPhone's ("iPhone or iPad"). Read on another device, the lesson
  stays open where it is (2026-12-25 walk of main: lessons 23 and 25 showed it to a phone on their
  Windows steps).
  Tight on every screen (round 3: 196 to 230px on a
  laptop, 160px now beside a picture); where the step's head runs across the page (no picture) on a
  laptop its keys stand right of its words, one band about 95px tall. Its keys are
  64px like any key on a laptop, 56px in the phone's one column (like a small key, so the picture
  keeps its room on the first screen).
- "Stuck?" opens a sheet over the step: send this step to a helper (the device's own share sheet,
  or the link is copied), print the whole lesson, go back to the step. Its key back, **✕ Back to
  the step**, stands first, pinned to the top of the sheet while it scrolls (live review
  2026-12-24: at the end it was three screens down on a phone); on a phone held sideways it
  scrolls away with the rest. Without JavaScript it is a plain section at the end of the page.
  On a step whose screen holds a secret (`sensitive:`) it is titled "Stuck? Ask a person": a
  warning not to photograph the screen for an AI app, then the person's keys. On a step in another
  app its way back is "How to come back to this lesson", not tabs.
  On a phone's task read on a computer it asks the AI in words (a ready question that says the task
  is on a phone), not with the computer's screenshot keys; an iPad, which does the task itself,
  keeps the screenshot. How to take the screenshot and add it are the device in hand's: an iPad
  gets an iPhone's buttons (the line names its top button), not a computer's keys; on a step whose
  address names the computer (`/windows/`, `/mac/`, `/chromebook/`) only that computer's keys, not
  all three. With the step's own help first the sheet is titled "Stuck?" alone, since its next
  heading is "Still not clear? Ask AI" (design council 2026-12-30, player 10). A phone (an iPad
  too) copies the ready question before the AI app opens, so the learner need not come back from the
  app for it; a computer copies it after adding the screenshot, which waits on its clipboard. "In this step" with nothing left to show there
  goes out of sight.
- A step whose idea needs a comparison (`explain:` on the step) has a plain key under its text,
  "Explain it simply". It opens the same sheet as on the lesson's first page (below).
- Wide screens: picture left, words and keys right (1 : 1.15: the words a little wider, about 60
  letters a line), so a step fits without scrolling. A Try it step has its title across the top,
  the practice screen under it on the left, in the wider column (1.1 : 1: it is pressed and typed in). Beside a picture the lesson's name and "Step 3 of 8"
  share one row (name left, count right), the stones stand in the top bar between its two keys,
  and the two top keys sit closer to the step; on a Try it step the same row stands over the
  practice screen, the count ending where it ends (design council 2026-12-30 asked for the count
  under the name everywhere; it cost a line of text above Back / Next on laptops, so it stays). Back / Next stand in one place on every kind of step: at the
  right end of the frame, as wide as the words' column beside a picture. A step with no picture
  keeps its words in the middle at the reading width, its bar running on to the frame's right
  edge; a Try it step's bar reaches a little into the gap; Check yourself's Back / Finish stand
  there too (`tests/e2e/look.spec.ts`). The title beside the picture is 36px, not a
  page title's 48px: on a 1280 × 800 laptop every step's title and the first line of its text
  stand above Back / Next, in every language, and on at least 88% of the steps the whole text does
  (`tests/e2e/fold.spec.ts`; round 2: 67 of 161 steps ran under the keys, now 10 in Lithuanian, 2
  in English, the come-back card closed); tips and the tick may follow under them. While the
  step's words, keys, card or picture run on under Back / Next, a quiet line stands over them, "↓ More
  below: scroll down" (`player.moreBelow`, `src/scripts/more-below.ts`), and goes once the end is
  in sight: in a column beside the picture a cut line looks like the end of the step (walk round
  11: lesson 38 ended at a comma at 1366 × 768, the way back unseen under the keys). The same while
  the column beside the words (an example chat, a practice box) runs on past the screen's foot
  (PR 292 review: lesson 6 step 1 at 1366 × 768, its example chat cut mid-list). Not a key, and
  screen readers skip it. On a phone it stands on any step (not a Try it step) whose words, Do block,
  warning, picture, example chat or answer cards wait under the keys, wholly or cut, as the step
  opens, with the same first-line guard (the 320 × 568 walk: about 60 settings steps, lessons 27, 33,
  36, 37, 12 step 7 and 31 step 5 on Android, ran on under the keys with nothing to say so;
  `tests/e2e/fold.spec.ts` at 320 × 568). It is a solid band: its paper runs to the screen's edges,
  and a line of words its edge would cut (the step's, the words to copy's, a note's, an example chat's; lessons 35, 45 and 12 at 320 × 640), or a box's frame peeking over it, goes wholly under it.
  It began with a step with the Open key whose line 3, line 4, cookie line or picture waits
  under the keys, wholly or cut, as the step opens (walkthrough round 19: at 360 × 740 lesson 40
  step 3 ended at **Copy**, and the Open key, lines 3 and 4 and the picture they point at waited
  unseen under the keys; so lessons 8, 11 and 22), and for a step whose picture stands under the
  title, before the words, while the words run on under the keys (PR 292 review: lesson 40 step 4 at
  320 × 568 showed one line of its action over the keys, the picture looking like the step's end;
  where the line would push the words' first line under the keys it stays off), and for a step whose
  example chat runs on under the keys (PR 292 re-walk: lesson 5 step 1 at 320 × 568, its chat
  ~900px under them, the answer unseen; `tests/e2e/fold.spec.ts` at 320 × 568 and 360 × 740), a read step's
  answer cards (`compare:`) waiting under the keys, and a first away step whose come-back card would
  leave the step's first sentence (the instruction, not its first words) under them (the card goes
  tight as at 320px first, `is-card-tight`, then the picture shrinks in place down to its smallest,
  `data-fit-smallest`; `tests/e2e/come-back.spec.ts` at 360 × 640). On every phone the card itself is
  compact (the 320 × 568 walk: 150 to 170px over the step's words): one plain sentence with its icon,
  then one row, "How to come back?" as an underlined link beside the one key "Got it", about 125px at
  320px. It shows once, on a lesson's first away step, until "Got it" closes it for good, so it keeps
  its words (a 40 to 60 year-old beginner reads a word better than an icon), only less room. Below
  600px of height a picture takes at most 30% of the screen; a tall drawing keeps 120px of width.
  It says the shorter "↓ More below"
  (`player.moreBelowShort`), one row at 320px, and goes once those parts are scrolled into sight,
  back only at the top again (after **Copy**, which scrolls to them itself, it stays off). The bar grows upwards by it and the keys stay where they are; the
  step fits again for the taller bar, the picture above the words giving way first (down to its
  smallest, in its place), then the head giving way and the step's words and the words to copy
  standing a little closer when it must, and the line covers no key in sight (a key shown whole stays
  whole; one the keys cut keeps 48px with its words, or goes wholly under the line when it showed
  less: the bar grows upwards over it, `--more-cover`, never slicing a key through its words; PR 292
  review: the Open key's label at 320 × 568; the amber key alike: 48px of it, the step's head and
  words closer first, or wholly under the line, never a 30px strip of amber, lesson 26 step 3 at
  320 × 568, the line saying there is more in its place). Where even that leaves no room it stays off (a step with a
  long text). `tests/e2e/open.spec.ts` at 360 × 740, 360 × 640 and 320 × 568 in every language:
  on every Open step line 3 stands whole above the keys, or the line is on.
- **Back / Next never cut a control in two** (WCAG 2.5.8): a link in the step's text, the come-back
  card's keys, an Open key and way back under the title, the zoom key (the picture under an example
  chat's too, `.player-figure-example`: lesson 92 at 412 × 915), help, the tick and each part
  of Try it. The Do block is the one exception: never moved, it may stand cut (see "Back / Next
  always in the same place" above).
  The picture above the text gives way when it may; otherwise the block moves down whole, just below
  the keys' top edge (`src/scripts/fit.ts`; `tests/e2e/fold.spec.ts` at 320 × 568, 768 × 1024 and
  1280 × 800, `tests/e2e/a11y.spec.ts` with the text twice as big). The step fits itself again when
  the text size changes while it is open, and when the window changes: at once for a new width or
  60px of height, and after a smaller change of height once it settles with the page at its top (a
  phone's sliding address bar comes with a scrolled page, so nothing moves under the finger;
  `tests/e2e/refit.spec.ts`).

- The stones show what the learner did, not where they are: a tick on a step that is done (a step
  to read they opened, a step to do they left with "Continue"), a full grey stone on a step to do
  they saw without doing it, an empty one on a step they never opened (lesson 0 says so on step 3). The page is built without the learner, so it draws every stone before
  "now" grey; `src/scripts/stones.ts` paints them from the saved progress (`tests/e2e/player.spec.ts`).

**End of lesson:** one green tick that draws once, the stones as the learner left them (done
green, the rest grey or empty), then the win: "You can now:" / "Dabar mokate:", with the names of
the skills the lesson teaches (`teaches:`, `content/<lang>/skills.yaml`, each a verb phrase) each
after a small green tick. Right under it the one amber key to the next lesson, still on a 390 px
phone's first screen, with what that lesson is about (the line of its card) and its minutes and
steps close under it, so going on costs nothing to decide; then one plain sentence and "Print my
progress card" as a plain key, and the two ways back, each with its icon. On a laptop (a 45.6rem
room: 992px at the usual text size, one column with the text twice as big, round 4) the result
stands left and what comes next right beside it behind a thin line, like a lesson's first page, so
no half of the screen stands empty (`tests/e2e/look.spec.ts`). A result
to keep, never a score, a streak, points, a badge or a percentage, and no "You did X" line after
each step (it reads as praise; the tick, the stones and "Good." are the step's answer)
(`tests/e2e/lesson-end.spec.ts`). No confetti, no sound. All of that only when the lesson is
finished by the one rule (every task of the learner's device ticked, `src/lib/progress/state.ts`):
with a task skipped the page says "You reached the end of the lesson.", without the tick, and where
"You can now:" stands it says how many tasks are done ("Tasks done: 0 of 5") with a plain key back
to the first task skipped ("Continue from step 3", or "Start from step 2" while nothing is ticked: there
is nothing to continue yet); the next lesson stays the one amber key. The
page is built that way (the browser's title too) and says "Lesson finished" once its script knows
the ticks, so without JavaScript it never claims a finish. The last lesson says "This is the last
lesson, for now.", never that every lesson is finished.

**Try it on your own** (a lesson with `own:` in its practice.yaml, decision 010): one task of the
same kind with another example, to do without the steps ("Find the opening hours of a shop near
you."), under its own small heading in the look of "You can now:" and in reading size. It stands
right after the next lesson's minutes and steps: above them it pushed the amber key under the fold
of a 390 px phone (it took about 150px), and the next lesson stays the one thing to press. A plain
line: no tick, no key, nothing stored. On a laptop it is in the right column, with what comes
next. The printed lesson ends with it.

**Lesson, first page** (`/lessons/<id>/`): the answer first. Above the title one small row says
where it sits: its topic (a link to it in the list by topic) and "Level: Everyday" (a link to the
level's page). Then **Start first**: one giant amber key, "Show me step by step" (or "Continue from
step n"; "Try it right away" on a lesson that opens with its practice, `practiceFirst:`), whole on
the first screen of a 390 × 844 phone and starting on that of a 360 × 640 one (a test, every lesson,
every language). On a phone a giant key's words are 27px and closer to its sides, so "Show me step
by step" takes two lines, not three (a test); the topic and the level above the title are 48px
rows. Under it the minutes and the number of steps, then the small print: a lesson for
some devices only says so ("For: Windows, Mac, or Chromebook", the names from the locale, joined the
way the language joins "or"; "Steps for: iPhone" on a device's own page). Then the **short version**: 3 to 5 lines on a plain sheet (a thin grey
line around it, so it does not look like a key), marked with the `clipboard-list` icon and "The main
points in half a minute" (with the lesson's own "Open chatgpt.com" key at its foot when it has
`open:`, and "Explain it simply", one press away). Under it the intro, then **"Good to know
first"**: the lessons that teach what this one builds on, each a plain link with the skill it is
there for in grey under it. A suggestion, never a lock and never a warning; the giant key above
still starts at once. Nothing to suggest: no block. Then the list of steps, and under it "Not yet
checked on a real screen" (`unverified:`), last: read first under Start (and under Done) it sounded
like a warning about the lesson (round 17 walk, lessons 01, 03 and 39). A finished lesson hides it
(`tests/e2e/progress.spec.ts`) and says "Done" above the giant key, with one line more when we
changed the lesson since: "We have updated this lesson since you finished it. It still counts as
done." On a laptop (from 992px) the title runs across the top and the list of steps ("What you will do") stands right of the giant
key and the short version, with a thin line beside it, so the first screen holds the whole lesson
and no half of it stands empty (`tests/e2e/look.spec.ts`). A lesson whose steps are not written yet
(`draft: true`) shows its short version, an honest note, a plain key to the next lesson, a link back
to the list and "Good to know first"; it has no player, end or print page, so nobody lands on an
empty step.

**One lesson, several devices** (a lesson whose steps differ a little per device, `only:` on a
step; `docs/LESSONS.md`). The address names the device (`/lessons/<id>/iphone/`), so a shared link
or a bookmark opens the same steps for anyone. Asked once ([decision 011](decisions/DECISIONS.md#011-ask-the-device-once)):
the device a learner presses is kept on their device (one phone and one computer per learner,
`src/lib/progress/my-device.ts`), and a later page that would ask is replaced by that device's own,
so Back still leads where they came from, and the question waits out of sight meanwhile
(`public/device-wait.js`), so it does not flash. Progress from before it was kept tells the device
too: a learner who walked the iPhone's own steps is not asked again. Without JavaScript every lesson asks.
- **The question, on the lesson's first page:** where the Start key stands, on a phone's first screen
  (the way in, as Start is elsewhere), a heading "Which device do you have?" and one plain link per
  device, each a big card with the device's full name ("iPhone or iPad"): stacked in one column on a
  phone, two by two where there is room (45.6rem: a laptop), an odd last one across both, as "What do
  you want to do?" in Start (one shape for every list of answers, design council 2026-12-30).
  Words only, no logos; no amber key, the learner picks. Under the devices, with JavaScript, one
  line: "We'll remember your answer on this device, so the next lessons won't ask again. To change
  it, press "Not your device? Choose another" at the start of a lesson that asks this." Then a fold, "Not sure which one you have?": how to tell the phones
  apart and the computers apart, in a line each, and (with JavaScript) "It looks like you're
  reading this on: Android phone or tablet" when the lesson has that device. The short version follows right under it:
  someone who only came for the answer reads on without choosing.
  The number of steps shows only when it is the same on every device; the list of steps waits for
  the device's page. With JavaScript, the device the learner used before (when their finished
  steps tell it) moves to the top and says "You were here last time"; nothing jumps on its own.
  Answered "A phone" (or "A computer") on the start flow's first question and nothing of that kind
  kept yet: a question for both kinds shows only that kind's devices, the one the page is read on
  first, and under them a plain key "Show computers too" ("Show phones too") that unfolds the rest
  (`pickOrder`; not on "Not your device? Choose another", which shows them all).
- **The device's first page** (`/lessons/<id>/<device>/`): the same first page with "Steps for:
  iPhone" under the Start key and a plain link under it, "Not your device? Choose another", back to
  the question (`#choose`: it asks again even with a device kept, and the new pick replaces it). The giant key, the step count, "Continue from step n" and the list of steps are the
  device's own.
- **Player, end, print on a device:** the same screens, counted over that device's steps only:
  "Step 4 of 5" and five stones even when the lesson has six entries. The address keeps the step's
  place in the lesson (`/iphone/6/` is the fifth step on an iPhone), so a step number never changes
  meaning. "Next lesson" keeps the device when the next lesson also has steps per device. The
  print sheet says "Steps for: iPhone" and numbers its steps 1 to 5.
- **A step address without a device** (`/lessons/<id>/4/`, an old link, or `/print/`): the same
  question on a page of its own ("Which device do you have?", the lesson's name above it), whose
  links open that step on the chosen device: the step itself, the device's own version of it (lesson
  0's new tab: step 8 on Android, 9 on an iPhone), else the nearest earlier one. Plain links: it works
  without JavaScript. On a step's address it is a step of the lesson, in the player's frame (stones,
  Back, **Stuck?**), and **Stuck?** works as on any step: its screenshot line is the learner's device's,
  and "How do I take a screenshot?" ends back on this question.
- **Lists, home, "My progress", the progress card:** "Continue from step n", "n of total" and Done
  count the learner's device. When the steps seen and ticked cannot tell which device (only common steps
  so far, or steps that two devices share), the link opens the question instead of guessing.

**"Explain it simply"** (a lesson or a step with `explain:`): one plain key with the `shapes` icon,
at the foot of the short version's sheet (on a step: under its text). It opens a sheet named "Put
simply": one drawing, the same idea in 2 to 4 everyday sentences, and an amber "Close the
explanation" key that stays in sight while the sheet scrolls. On a phone the sheet comes from the
bottom; on a wide screen the drawing sits left of the lines, so nothing scrolls on a laptop. It is
a native `<dialog>`: focus goes to its heading and stays inside, Escape or a press beside it
closes, focus returns to the key. Without JavaScript the key is a `<details>` that unfolds the same
content under it and stays down while it is open. Closed on every visit: nothing is remembered,
so nobody is marked as someone who asked. The print sheet shows the explanation open.

**Home:** a headline, who it is for in one line, one giant amber key, and next to it three promises
on a plain sheet (no account, progress is not sent anywhere, no ads). Under them every lesson by name,
level by level in the walking order (each level's name links to its page), as plain links:
someone who came for one answer is one press away from it. Each level is a plain sheet (thin line,
no edge: read, not pressed) with a thin line between its lessons, and the whole row is the
lesson's link; each level is one sheet across the page with its lessons in two columns where two of 14rem fit (one with text twice as big)
read down (two sheets side by side left 16 lessons beside 58, ~2,000px of empty sheet on a laptop;
walk 2026-12-26, `tests/e2e/look.spec.ts`). Then the ways into
the lessons in one row: a plain "See all lessons" key and, beside it on its middle, two links with
their icons, "What do you want to do?" (`compass`, the start question below) and "Lessons by
level". The question stands where "Where do I start?" stood: it links that walk itself ("Not
sure? Answer a few questions"), and two links that both ask where to begin read as one; a site
without the question keeps "Where do I start?" there. Under a thin line, the links for some
visitors only, each with its icon too and one per row (side by side the second one broke its
line on a laptop): "First time here? See how this website works" (`info`, when "Start here" opens
another lesson than the first) and "Do several people learn on this device? Choose who is
learning" (`users`). No pictures: the lessons are the content.

**"Start here"** ([decision 014](decisions/DECISIONS.md#014-a-start-flow-three-questions-then-three-lessons)).
For a newcomer the giant key opens the **start flow** (`/start/`, below): three short questions,
then the lessons to start with. Under the key one line says so, "Three short questions, and we
suggest where to start." A plain link (no JavaScript needed). Measured on every build
(`tests/e2e/start-flow.spec.ts`): from home to step 1 of the first suggested lesson in five presses,
each question and its first answer on the first screen with nothing scrolled, at 320 × 568,
360 × 740 and 390 × 844, in every language.
Under the key's line, one lesson may wait as a short link with its track's icon, "Or go straight to:
Your first question to AI" (`featured:` in `site.config.yaml`, so a fork picks its own): for the
visitor who came for that one thing, on the first screen of a phone (a test at 375 × 667); once the
learner has begun any lesson it goes, and the giant key alone leads on (journey audit 2026-12-24). It is a
plain bordered link, not a second amber key, and never above the title: there it read as a second
start before the first (walk 2026-12-26). On a laptop
the headline takes three lines in its column (sized by the column, never under 2rem), and on a
short one (up to 832px high) the hero's rows close up a little, so the giant key, its line and
the quick look back are whole on the first screen (`tests/e2e/look-back.spec.ts`).
Under the key's line, when one is due, the quick look back: one plain link, never a second amber
key (below, after "Check yourself"). With progress, the giant key becomes "Continue from step 6", the same words as on the lists and
the lesson's first page (one name for it; four names before, walk 2026-12-26), with the lesson's
name under it: the step where the learner stopped, the furthest one they opened, also when they came
straight to it by a link and ticked nothing; every one of them leads to the same step (`viewFor` in `src/lib/progress/devices.ts`). On a shared device
home first asks "Who is learning?"; that question is then the page's heading. Every page has
exactly one `h1` (an axe pass checks it on every page; a test counts them in the HTML too, so a
part kept in a `<template>` holds an `h2 data-h1` that becomes the `h1` when it is shown). On a
phone the headline is smaller and the giant key comes right under it, before the line about who
it is for: "Start here" is on the first screen at every phone size in every language (a test).

**Site menu** (every page but the player): the site name, then three equal tabs, Home, Lessons and
My progress. On a phone they share one row under the name, icon above the word, so the header
takes two rows at 360px in every language (a test), compact like an app's top bar: the name's row
48px, the tabs right under it, the page 20px under them, at most 140px in all (172px before
round 2; `tests/e2e/look.spec.ts`). The tabs follow the header's room in rem (a container query,
25rem), not the screen's width: with the text twice as big on a tablet or a small laptop (768 to
1024px) they are the phone's row of three too; the menu broke two and one there (look round 5).
On a phone with the text twice as big (the header under 13rem) the logo is smaller and the name
takes the text's size, so the name keeps one line, and the tabs stand two and one: the header is
280px of a 320 × 568 screen, not 415 (name on two lines, one tab per row; look round 6).
**My progress** (`/progress/`): right under the title, the
key "Continue from step n" and under it the lesson's name, as on home (the lesson changed
last; on the first screen of every phone, a test). Under them, when one is due, the quick look back's
one plain link (below, after "Check yourself"). No score: "Lessons finished: 2", never "2 of 499" (a
number nobody reaches reads as a shortfall, as decision 010 said of a weekly goal), and no line at
all before the first; the card prints only the lessons begun, no count of the rest. Nothing begun
yet: one line and a plain "Start here" key to the start flow instead of the lists (design council
2026-12-30). Then the lessons in three lists: started (the
last changed first), finished, and not started yet, short rows with the title only
(`progressGroups` in `src/lib/progress/state.ts`). A started or finished lesson is a card like a
key with its state, and the whole card is its link; the lessons not started yet stand on one plain
sheet like home's (thin line, no edge), a row per lesson in two columns where they fit, each row
its link (twenty key-shaped cards made the page loud; `tests/e2e/look.spec.ts`). On the card
itself (`/card/`) "Print this page" reads from the left on a phone, as wide as the text, like
"Continue" (round 3). Under it, "Send the link to myself" (plain, the same width) gives the square
code's link to the device's share sheet, or copies it: kept in the learner's own email or messages,
it brings the progress back on a computer, which cannot scan paper, and after Safari has deleted the
site's storage (seven days of use without a visit, WebKit's rule; lesson 0 and My progress say so in
one line). Under the lists, "Practise what you learned" (the Practise page, once a lesson is finished: with
nothing finished there is nothing to practise again) and "Print my progress card" are plain keys: "Continue" is the one
amber key of the page (`tests/e2e/look.spec.ts` counts them on every kind of page). It says how far the learner is in ticks:
"Tasks done: 2 of 5" counts the steps to do they ticked on their device (tasks, not steps: the
player's "Step 4 of 7" counts every step, steps to read too; `countLine` in `src/lib/progress/state.ts`
picks the words, `tests/unit/progress-words.test.ts`). A lesson is "Finished" only when
every one is ticked; pressing Finish before that is "Reached the end" (a lesson without steps to
do is finished at its end). A finished lesson stays finished when we change it
([decision 012](decisions/DECISIONS.md#012-a-finished-lesson-stays-finished)): no page leads back to
it for what came in since. Beside its state stands a flat label, "Updated" (`.lesson-updated`,
`--info-ink` on `--info-soft`, no edge, so it does not look like a key), and under the summary one
line says how many there are and that they stay finished; both go once the new steps were opened.
A lesson with questions at the end whose every step was seen and every
task ticked, left on its questions page before "Finish the lesson", is "Steps done, the questions
are left": not finished, counted under the summary ("Lessons with only the questions left: 1"), and
its "Continue" opens the questions ("Answer the questions" on its card and cover). Every screen says the same (`lessonView` in `src/lib/progress/state.ts`:
the lists, the cover, home, My progress, the printed card): a lesson with a task skipped is not
"Done" anywhere, and its "Continue" leads to the first task skipped. Every link and button is at least 44 × 44px
(a link inside a sentence is the one exception); a test presses its way through every kind of page
at 360px. **A browser that saves nothing** (storage switched off, or full): My progress, the end of
a lesson and the page a card opens say so in one plain line (`progress.notKept`, `restore.notKept`),
nothing there says "saved", and the lessons work all the same. **Not found:** a wrong address answers in the language of the address (`/en/…` in
English), its menu and footer too; under the amber "Go to home" key the two ways into the lessons,
as on home ("See all lessons", "Where to start?", the start flow), so nobody has to start over from the top.

**Footer** (every page; under the player a key's height and more below Back / Next, so a finger
that slips off Next never lands on the language): a band of its own in `--sunken` under a thin line, so the
end of the page is seen at a glance, on a short page too (small print on it 5.3:1 light, 8.4:1
dark). The language and the four page links (privacy, terms,
accessibility, who runs the site) left, as wide as their words so none breaks its line, the
contact with its Copy key right in the room left over (from 768px; from 992px two even halves, the
contact in the right half; these switch by the footer's room in
rem, 35.3rem and 45.6rem, so with the text twice as big the footer stacks as on a phone); then,
under a thin line, the small print: one sentence, "This website is not affiliated with or endorsed
by any company it mentions.", and a link "Trademarks and licences" (48px tall) to the page "Who runs
this site", which names each company with its trademarks, the licences and the link to the font,
icon and colour licences. The full list stood under every step and grew with every lesson (1.5
phone screens at 360px; design council 2026-12-30); now the footer is the same short band on every
page. The page links stand two by
two in even columns (one column with very big text), not a ragged run of rows or three and one
alone; a link on two lines starts on its neighbour's line (`tests/e2e/look.spec.ts`). The small print stays 20px and in `--ink-soft`: quieter, not smaller,
its lines a little closer (1.45).

**Legal and info pages** (privacy, terms, accessibility, who runs the site; `content/<lang>/pages/`):
the text in its reading column. On a laptop (from 992px) the site's four pages stand beside it,
GOV.UK's two thirds and one third: "About this website" (`footer.aboutSite`, also the name of the
footer's list for screen readers) behind a thin line, staying in sight while the text scrolls, the
current page with the "you are here" marker. On a phone the footer right under the text has the
same links, so the list is not shown twice (`tests/e2e/look.spec.ts`). The two columns switch by
main's room in rem (45.6rem, a container query), not the screen's width: with the text twice as big
a laptop shows the text alone, as a phone does (a lesson's first page the same way).

**Start flow** (`/start/`, what "Start here" opens, also linked from home for a learner whose key
says "Continue"; [decision 014](decisions/DECISIONS.md#014-a-start-flow-three-questions-then-three-lessons)).
One question a page, like a lesson's steps: "Question n of 3", the question, its answers as big
plain keys, one line why it is asked, and Back. 1. "What will you learn on?": a phone (Android or
iPhone) or a computer (Windows, Mac or Chromebook). 2. "How much do you already know?": the levels
in their everyday words (`levels.yaml > ladder`), each with what someone there can already do
(`canAlready`). 3. "What would you like to learn first?": the tasks of `site.config.yaml >
start.choices` in the learner's words (upstream: use AI, use a phone or computer, start using
email, spot scams), then "Not sure yet: show me where to start". The answer page, "Start with these lessons":
the one amber key "Start the first lesson" on the first screen, then three lessons in order, each
with its time (`src/lib/start.ts > startPath`): on the first two levels the walking order's first
lesson ("How this website works") comes first; then the task's lesson on any level (someone at
home with the phone but new to AI still gets the first AI lesson), then its group's next
lessons for that device and not below the level; too few, the rest of the walking order. Under
them "Answer again" and "See all lessons". The answers are in the address (`/start/phone/start/
05-first-ai-question/`): nothing is typed, it all works without JavaScript. With JavaScript only
the first answer, the kind of device, is kept on the device (`src/scripts/start.ts`), so a lesson's
"Which device do you have?" shows that kind first: the start says "we'll show this device" and keeps its word.
Four at most: more is a list, and home already has the list. An old config with the email
question's keys (`start.noEmail`, `start.hasEmail`) stops the build with what to write instead;
`npm run setup` takes them out. On a phone "Skip the questions" on "Where do I start?" (and
"Continue from step n" on My progress) is as wide as the text and reads from the left, its
arrow at the end: centred, its two or three lines looked like a sign.

**Walking order.** Every list goes the same way: level by level (`content/<lang>/levels.yaml`),
and inside a level in its suggested order (a lesson after the ones that teach what it uses). Home,
the lessons list, a level's page, "Next lesson" at the end of a lesson and "next for you" all
follow it, so the site never points two ways at once. Only the list by topic groups differently,
and inside each topic it keeps the same order. **The next lesson** is one rule for all of them
(`nextLessonId` in `src/lib/progress/state.ts`): the lesson under way (begun, not finished) the
learner touched last, the same one "Continue" on My progress opens (a tie, as after a card restore,
goes to the first in the walking order); with none under way, the first one after the lesson
touched last that is not finished, round to the start. Only the questions left: every "Continue"
key says "Answer the questions". The end of a lesson names the next one in the walking order and its script skips one
already finished; home's giant key ("Continue" or "Start the next lesson") and "next for you"
name the same lesson.

**Lessons list** (`/lessons/`): by level. Under the title one row of plain links, "By level" (this
one, marked as current) · "By topic" · "Where to start?" (`compass`, the start flow `/start/`, the
same as home's: one name, one flow) · "Practise" (`pointer`, the Practise page below, shown once a
lesson is finished: before that there is nothing to practise). Under it "Find a lesson" (`search`): a box, with one line of example
under its label, that shows only the cards whose title, summary or short version hold the words
typed, accents and word endings aside (`src/lib/search.ts`; a word on many cards, "how", weighs
little; a word under 5 letters must start a word, so "art" never finds "start"; everyday words find
the lesson's own word, `lessons.searchSame`; nothing found as typed, a word of six letters or more may
have one letter wrong), in one list of their own under the box, best first (a word in the title
counts twice), the levels and the jump keys out of the way, and says "Lessons found: n" or that
nothing was found (one status line, always in the page, read out). Enter (a phone keyboard's Search
key) closes the keyboard and brings that line to the top of the screen. Nothing found: also a link
to the lessons by topic. The words never leave the page: they stay in the address after `#q=` (never
sent to the server), so Back from a lesson finds the search again; without JavaScript the box is not
shown and the list is whole. Small keys jump to a level. Each level is a heading that links to its
page, with one line on who it is for, then its first six cards; the rest under "Show all (n)", a
plain fold as on home (`src/components/LessonFold.astro`; 499 lessons were over 250 phone screens),
opened by an address at one of its cards (`#lesson-…`), and under a fold "Back to the top". The same
fold on the list by topic and a level's page. Big cards, the whole card is a link, nothing is locked and nothing is numbered (a number
says "do these in order"); on a laptop (from 992px) they stand two by two, row by row in the
walking order, here, on a level's page and in the list by topic (the ladder of levels stays one column), every card says how long it takes, its topic (icon + word) and, when
it is for some devices only, "For: …". Done = green tick + the word "Done" (every task ticked), and
"Updated" beside it when the lesson changed since (as on My progress); started ones, and ones whose end was reached with a task skipped, say "Continue from step n". A card is marked "next for you" with the amber key only after the learner
has begun something: on a first visit nothing is pushed. It is the next lesson by the one rule
above, the same one in every list, on home and at the end of a lesson; a level's page that does
not hold it marks none. A lesson with only its short version says "Half a minute. Only the short version, for
now." A lesson that needs something switched off on this website (`needs:` in its front matter,
`features` in `site.config.yaml`) is in no list, path, menu or sitemap; its own address still opens
and says plainly that it is not switched on here (`toggle-left`).

**Lessons by topic** (`/lessons/topics/`): the same row on top ("By topic" marked), the tracks
named in `content/<lang>/groups.yaml` ("Your device", "Get to know AI", "Stay safe"), each a
heading with its picture, small keys to jump to one, and the same cards; here each card says its
level ("Level: Start") instead of its topic.

**Lessons by level** (`/levels/`): the ladder. One sentence (nothing is locked), a link to "Which
level fits me?" (the yes/no walk below, the only link to it), then one card per level in order: its name (the whole card opens the level), the
step it stands for in bold ("Complete beginner"), who it is for, what one can
already do, and how many lessons it has. Under the ladder **"AI has its own ladder"**: the stages
of using AI (understand, ask, check, create, delegate) as a list with a thin line down its side,
each with one line and links to its lessons. A level or a stage without lessons is not shown.

**One level** (`/levels/<id>/`): a small link back to "Lessons by level", "Level: Everyday" as the
title, who it is for, what one can already do, its lessons as the same cards, in the suggested
order. Then plain links with arrows to the level before and the next level, and "Where to start?" (the
start flow).

**"Which level fits me?"** (`/where/`, then `/where/2/` …; it was "Where do I start?", the start
flow's name, so it got a name of its own, design council 2026-12-30): one yes/no question per page, from the
level questions in `levels.yaml`, in level order. Above the question the name of the walk and
"Question 2 of 6"; the first page adds one line (a few questions, nothing is saved or sent). On a
phone that line comes after the answers and the question is a little smaller, so every question's
first answer is on a 320 × 568 phone's first screen, both answers on 360 × 740 (round 3,
`tests/e2e/look.spec.ts`). Two
big answer keys side by side on a wide screen, stacked on a phone, each saying where it leads:
"Yes / On to the next question" (the last one: "Then this fits: Advanced") and "No, or not sure /
Then start at: Start". "No" opens the level before the question's level, the last "Yes" the last
level. Only levels with lessons take part: the questions of a level without lessons decide for the
next level that has some, and with fewer than two such levels there is no walk and no link to it.
Under them a plain key "Skip the questions: see all levels". Plain links only: no form, no
script, nothing stored, and the browser's Back button is the way back. No amber key: the learner
picks, nothing is pushed.

**Who is learning:** up to four tiles with a picture and a name. Adding: tap one of twelve pictures
(the chosen one is amber and ticked); the name is optional (input order: tap > type). Removing asks
first: "No, keep" comes first, "Yes, remove" is the only red-outlined key on the site. Stays on the device.

**Print:** each step with a box to tick by pen, the picture and the tips, black on white.

**Try it** (on one `do` step, right under its title where the picture goes, `practice.yaml`): the heading "Try it" with a pointing hand
(25px below 992px, so never bigger than the step's title above it) and "Task 1 of 3" on one row, then the task (what to do, in bold weight) **above** the screen, so
it is read first and the top of the screen is still on a phone's first screen. The one line about
the practice comes under the screen. The screen is ours: a browser window or a phone in a plain ink frame, its parts
drawn like the app they stand for (thin outlines, pill-shaped fields, underlined blue result
titles, an ad marked by its own word), not like our keys: no bottom edge, no amber. That is the
one place where a pressable thing does not look like our key, because it is a picture of another
app that the learner may press; every part is still a real button with a name and at least 48px.
The drawn browser's address bar always shows the whole address: on one line when it fits, else it
wraps after a dot or a slash (`accounts.` / `google.com`), never inside a piece that fits a line and
never cut to "…"; a pill on one line, a rounded box on two. It stays beside the browser's keys down
to a 16rem frame (a row of its own made the bar 127px tall at 412px and pushed the part to press
under Back / Next; outside review of round 3), so at 412 × 839 what the first task asks to press is
on the first screen (`tests/e2e/look.spec.ts`).
A drawn tick box is a 24px square with a firm edge, filled with the switch's "on" colour and a white
tick when ticked; a key of its own under a setting ("Turn off", "Delete") is outlined, as the apps
draw it, never filled like our keys (round 4). With the text twice as big on a phone (the screen
under 12rem) the drawn screen gives its words the room: a thin frame and narrow margins, titles a
little smaller, the settings title on a row of its own under Back, a row without its drawn icon (its
name says it), a switch under its name, a result's address broken after a dot or a slash. A word
breaks inside only where it is longer than most of the line (about 300 words broke at 320 to 412px,
10 now; `tests/e2e/look.spec.ts`).
Under the screen: the answer (green with a tick for right, grey for "not there yet", blue with a
lightbulb for the hint), our own field with an **Enter** key for typing, two to four answer keys
for a choice, and the plain key **Show me a hint**, which also rings the part with the marker
(amber with an ink line, as on the drawings). At the end: "Practice finished." and **Practise
again**.

**A missed task comes back once** (decision 010): a task answered wrong, whose hint was opened, or
whose part to hold was let go too soon, returns after the last one, in the order missed, before "Practice finished." and before the Open
key moves under it. The count over it reads "Once more: 1 of 2" (lt "Dar kartą: 1 iš 2"), counting
only the tasks that come back, and the task's words follow one plain line in the soft ink of the
count: "This task comes back once, so it sticks." (with a `variant:`, "This task comes back once,
with another example."). No blame and no number of mistakes. The screen is as it was when the task
was first asked (the switch off again, the search box empty), or the variant's own screen when it
changes the screen's words (the search practice: the ad second in the list); the hint is one press away and
rings nothing by itself. Missed again, it does not come back a third time. What the task done again
changed stays at the end (the recipe opened the second time). Kept in memory only.

What a task asks to press is whole on a phone's screen, above Back / Next, before the learner
presses it, with nothing scrolled by hand (review 2026-12-20: at 360 × 740 lesson 1's **Create
account** and lesson 4's answers were under the keys; `src/scripts/try-it.ts`, a test in
`tests/e2e/fold.spec.ts` presses every task of every Try it, on five phones, in every language):
- **A part of the screen**: when it would be under the keys, the screen shows its page scrolled
  down to it, as a phone does, under the browser's bar, with a dashed line at the top of the page
  for "there is more above". The line runs between two rows, never through one (round 4: half of
  "New chat" peeked over it). On the first iPhone SE the bar goes too: the screen is a window around
  the part, as a picture is around its marks.
- **The answers of a question** stand under the screen, after the answer to the task before. On a
  phone where they would be under the keys there, they move right under the question, above the
  screen (the screen is what the question is about, not what is pressed), and the answer to the
  task before follows them.
- **Nothing half under the keys**: as the step opens, the parts of the screen under Back / Next
  are not shown (nothing moves; unseen, they take no finger, but Tab still reaches them)
  until the page scrolls or the focus comes into the practice, so a finger meant for one never
  lands on Next. What the task asks to press always shows whole above them (the come-back card
  waits after the practice, so nothing stands over it; its keys under the keys wait unseen too,
  after every press). **Show me a hint** under
  answers placed above the screen moves down whole, just below the keys. The same after every
  press (look round 5: once a press grew the screen, a drawn row or **Show me a hint** stood half
  under the keys): the hint key's row moves down whole and the parts under the keys wait unseen
  until the page scrolls (`tests/e2e/refit.spec.ts`, every Try it task by task at 320, 360 and
  412px). The window a little lower after a press (a browser's bar shown), what the task asks to
  press is brought whole above the keys again once it settles; one the learner scrolled away stays.
  Back at its old height (the bar hidden again) it is the same, also while the learner types:
  **Show me a hint** moves down whole (look round 6: it stood half under the keys; checked at 320
  to 412px and on the 1024 and 1366 laptops).
- **The first task, as the step opens**: still nothing scrolled, on every phone from the first
  iPhone SE (320 × 568) up. When it does not fit, the head gives way as on a short phone ("Step 2
  of 7" left to the stones, a smaller title) and the question with its answers closes up, then the
  frame's bar goes; last, the lesson's name and "Task 1 of 2" are left to screen readers and the
  question and its answers take the smallest text (20px), the answers as 56px keys (review: lesson
  3's answers on the first iPhone SE).
- **Each next task**: the page scrolls as little as needed to show its words and what it asks to
  press (our field with its **Enter** key, for typing), the target first when both do not fit. A
  question whose answers do not fit under it gives way as the first task does (the head, then the
  smallest text), and stays so to the end of the practice (Try it round 4: lesson 4's second
  question at 320 × 568 lost its first line above the screen's top).
- **A try that is not right** (a wrong answer, wrong words typed, another part of the screen): the
  page scrolls as little as needed to show the answer to it whole above the keys (and a phone's
  keyboard), with the answers, our field or the part pressed when both fit (review: at 360 × 740
  it stood behind the keys, as if nothing happened).

A field being typed into shows a still caret; nothing blinks or slides. On a narrow frame
or with big text the address bar moves under the browser's keys. No amber key in the block. Until
the practice is finished nothing on the step is amber: Next waits as a plain key (pressing it goes on
and counts nothing), then turns amber, or the step's Copy or Open key does first (design council
2026-12-30: amber from the first paint walked learners past lesson 5's task and lesson 23's boxes).
Without JavaScript the practice is not shown and Next is amber.

**Check yourself** (`/lessons/<id>/check/`, the lesson's last stone: its last step's key opens it):
two or three questions, each with "Question 1 of 3", most with a picture, and the answers as
plain keys no wider than the reading column (on a laptop too) in a mixed order (the same in every language, so the right one is not
always first). It stands in the player's frame: the top bar (Lessons, "Stuck?", no site menu),
the lesson's name, its stones with one more for the test, last and "now", the intro "Press an
answer." and **Back** to the lesson's last step, on the learner's device (live review 2026-12-24:
as a page of the site it lost the stones and Back, and its first answer stood under the fold). A
key opens its verdict under it: a tick and "Right." in green, or a cross and "Not this one." in
grey, with one line why. The tick or the cross shows only once the key is open, and the picture
never carries one. The learner may open every answer; no score, nothing remembered. Its one key,
**Finish the lesson**, leads to the end page: plain until every question has an answer opened,
then amber (amber from the start, following amber skipped the test). Back and Finish stay stuck
to the bottom as on a step, and with the page at its top their edge never cuts an answer or a
zoom key in two: that one waits whole under them (`src/scripts/check-fit.ts`, as `fit.ts` does for
a step's blocks; text twice as big at 768 and 1024px cut "Liko atverta…" in two, review
2026-12-24), nor a question's words (its count goes with it; 1366 × 768, PR 292 review). On a laptop their bar runs
across the questions, the keys keeping the reading width: narrower, a question beside its picture ran
on beside it, its first words cut by the bar's end (PR 292 re-walk). The first
screen shows the question and at least its first answer: on a phone where they do not fit the gaps
close first, then the question and the answers take the body's size, 20px (320 × 568, PR 292
review: lessons 12, 26 and 38 moved the first answer under the keys and left an empty band, a page
that looked finished). While answers wait under the keys "↓ More below" stands over them as on a
step (the short words on a phone), and goes once the page is scrolled (`tests/e2e/check.spec.ts`
at 320 × 568 and 1366 × 768). On a laptop (from 992px) each question stands like a step, its picture left,
the question and its answers right, with a thin line between questions (without `:has()`, in old
browsers, one column; `tests/e2e/look.spec.ts`).

**Practise** (`/practice/`, [decision 010](decisions/DECISIONS.md#010-the-teaching-loop-not-the-retention-game)):
every lesson that has a Try it or questions, level by level in the walking order, right under the
title (no intro line: `practicePage.intro` is only the page's description). Each level is a
plain sheet like home's (thin line, no edge), a row per lesson with a thin line between rows: the
lesson's name, and right under it two plain links side by side, "Try it" (`pointer`, the step that
holds it; a lesson with steps per device asks for the device there) and "Check yourself"
(`list-checks`). On a laptop each level is one sheet across the page, its lessons in two columns
read down (look round 5: one long column left half the screen empty; then two sheets side by side
left one column ~5,000px longer, walk 2026-12-26, `tests/e2e/look.spec.ts`). Nothing is locked, numbered or marked done, and there is no amber key: it is a door
to each practice, not a list to finish. A static page that works without JavaScript, in the
sitemap; a lesson whose switch is off is left out, as in the lists. Reached from the row on top of
the lists ("Practise") and from My progress ("Practise what you learned", a plain key under the
lists), never a fourth tab of the menu. On the first iPhone SE (320 × 568) its title, the first
lesson and that lesson's first link are on the first screen, also in the made-up language whose
words are 40% longer (`tests/e2e/practice-page.spec.ts`).

**The quick look back** (decision 010, `src/lib/progress/look-back.ts`): recall after a gap, the
one Duolingo idea with evidence for older adults too, without a streak. A day after a learner
reached the end of a lesson, a week after the first look back and a month after the second, one
plain link with one line offers that lesson's questions again: "A 1-minute look back: Send an
email" (`rotate-ccw-clock`). It shows only while the learner is here anyway: on home under the
giant key's line (on a laptop in the key's column, close under the key's line, whole on a 1280 ×
800 first screen, the promises beside the title: look round 5, it stood beside the key and pushed
them to a row of their own), on My progress under "Continue
where you stopped", on top of the Practise page.
One lesson at a time: a Stay-safe lesson first, then the one that has waited longest. It opens the
lesson's Check yourself as it always is (no score, the answers in their mixed order), with the way
back first under the questions ("Back to home", "Back to My progress", "Back to Practise").
Opened, it goes until the next one; after the third, never again. **What it never shows:** amber
(Continue stays the one amber key), a number of lessons waiting, "overdue" or "missed", a date, an
empty box; nothing on a first visit, without JavaScript or inside the player
(`tests/e2e/look-back.spec.ts`, with the browser's clock). `features.lookBack: false` in
`site.config.yaml` switches it off: no link, nothing new written (what a browser kept before stays
until "Delete my progress"). What the device keeps:
[SECURITY-MODEL.md](SECURITY-MODEL.md#what-the-browser-stores-allow-list).

## Explain-simply illustrations

The pictures behind "Explain it simply": one idea from everyday life, for someone to whom the short
version is still too abstract. Wordless, and the same for every language. Two kinds, in one style:

- a **drawn scene** (most of them): one SVG per idea in `public/media/shared/explain/`;
- a **diagram of the kit** when the idea is an order, a comparison, a before and after, a
  sorting, layers or a cycle: a few lines of front matter, drawn by the site
  ([Diagram kit](#diagram-kit)).

They are not step pictures (those show a screen and where to press,
[docs/CAPTURE.md](CAPTURE.md)).

Three directions were drawn for the same idea ("what is AI": a helper who has read a whole library
answers at once, and is sometimes wrong) and compared at phone size, light and dark:

<img src="screenshots/explain-styles.png" alt="The same idea in three styles, each in the light and the dark theme and as a small phone-size picture: A, a flat scene at a counter with two people, bookshelves and three answer cards; B, a hand-drawn line sketch with one amber accent; C, isometric bookcases and a desk without people." width="800">

| Direction | Verdict |
|---|---|
| **A. Flat everyday scene**, ink outlines, people like game pieces | **Chosen.** At 170px you still see who asks, who answers and that one answer in three is wrong. Colour does jobs the site already teaches (green tick, red cross, amber = look here). 11 KB. |
| B. Hand-drawn line with one accent colour | Warm, but thin marks fade at phone size, one accent cannot say right and wrong, and the wobble comes from a filter that browsers draw differently. |
| C. Isometric objects | No people, so nobody stands in for the learner; many small lines turn to noise on a phone; the biggest file and the hardest style for a contributor to draw. |

**The rules of the chosen style**

- **A scene first.** A place every adult knows without a computer: a counter, a shelf, a door, a
  key, a lock. One idea per drawing, four to seven things in it, read in two seconds. No screens.
  Boxes and arrows only through the [diagram kit](#diagram-kit), and only when the idea is a path
  or a comparison that a scene could show only by small details.
- **Canvas:** 800 × 600 (4:3), the drawing's own background edge to edge, at most 20 KB.
- **Line:** ink outline 6 units wide with round joins on people and on what the drawing is about.
  Scenery (shelves, doors, walls) gets a soft grey line of 3 to 4 units, so it stays behind.
  Flat fills. No gradients, no shadows, and no thick bottom edge: that is the sign of a key.
- **People are game pieces:** a round head on a bell-shaped body, two dots for eyes, a short line
  for a mouth. No hair, skin colour, age, gender or clothes, so nobody is "not me".
  **You are blue.** **A program (AI) is amber with a rounded-square head:** a helper, not a
  person, and never a robot with antennas. Anyone else is grey; someone up to no good is dark
  grey with a cap and a straight mouth.
- **Amber is the one thing the explanation is about** (the AI helper, the keys, the second lock).
  The same job the marker has in the interface: look here.
- **A green tick or a red cross in a round badge** says right or safe, wrong or lost. Never by
  colour alone: the sign is inside the badge.
- **No letters and no digits.** A question mark in a speech bubble is a sign, not a word. Whatever
  needs words goes in `alt` and `lines`, per language.
- **A little dry humour is welcome** (the wrong answer is handed over as surely as the right
  ones). Not welcome: babies, animals, mascots, robots, faces that laugh or cry, sparkles, brains,
  light bulbs, magic wands; and nothing that is not the same everywhere: flags, money signs, hand
  gestures, national or religious symbols, a house or a uniform of one country.

**Colour roles.** The same Radix steps as the site, written out in the file (a picture cannot read
the page's tokens). Light colours are attributes on the shapes; one `<style>` block,
`@media screen and (prefers-color-scheme: dark)`, swaps them by class (`f-ink` = fill, `s-ink` =
stroke, and so on). A printer, or a browser that ignores the block, shows the light drawing.

| Role (class) | Light | Dark | Job |
|---|---|---|---|
| `plate` | sand-3 `#f1f0ef` | sand-3 `#222221` | the drawing's own background |
| `ink` | sand-12 `#21201c` | sand-12 `#eeeeec` | outline of people and of the subject; eyes |
| `line` | sand-9 `#8d8d86` | sand-10 `#7c7b74` | soft outline of scenery; a sign that is not lit |
| `paper` | sand-1 `#fdfdfc` | sand-6 `#3b3a37` | faces, hands, cards, speech bubbles |
| `tone1`, `tone2` | sand-5 `#e2e1de`, sand-7 `#cfceca` | sand-5 `#31312e`, sand-7 `#494844` | scenery: walls, shelves, doors, floors |
| `shade` | sand-11 `#63635e` | sand-1 `#111110` | a stranger's clothes, a dark opening |
| `amber` | amber-9 `#ffc53d` | the same | the one thing the explanation is about |
| `blue` | blue-8 `#5eb1ef` | blue-8 `#2870bd` | you |
| `green` | green-11 `#218358` | green-11 `#3dd68c` | right, safe (with a tick) |
| `red` | red-11 `#ce2c31` | red-10 `#ec5d5e` | wrong, lost (with a cross) |
| `mark` | sand-1 `#fdfdfc` | sand-1 `#111110` | the tick or the cross on a badge |
| `onamber` | sand-12 `#21201c` | sand-1 `#111110` | ink on amber that must stay dark in both themes: a diagram's icon on an amber card, the lines on an amber note |

Soft blue or green book spines in the scenery are `blue` / `green` at 40% opacity.

To add a drawing, copy one from the folder, keep its `<style>` block, and draw with these colours
and classes only. `tests/unit/explain-drawings.test.ts` fails on a letter, a colour outside the
table, a missing dark palette, a link to anywhere, or a file over 20 KB. The lesson side
(`explain:` in the front matter): [docs/LESSONS.md](LESSONS.md#explain-it-simply).

**The whole set.** Every lesson has a picture of its own (22), and nine steps with a hard idea have
seven more: 24 drawn scenes and 5 diagrams. All of them, light next to dark, at the width a small
phone shows them (`npm run shots` re-makes the sheet, so a new one is seen next to the others):

<img src="screenshots/explain-all.png" alt="Every Explain it simply picture in the order of the lessons, each in the light and in the dark theme: drawn scenes from stepping stones across a stream for lesson 0 to a helper who reads a newspaper at your desk for lesson 21, and five low diagrams of cards and arrows, among them the login code as a ticket and the first draft of a message." width="800">

What drawing the whole set added to the rules:

- **Blue is also what is yours:** the name plate on your letter box, your folder on the shelf,
  the line you wrote yourself, your shopping list.
- **A helper the explanation is not about is grey,** with the same rounded-square head. Lessons 15
  to 19 share one hall with four counters; each lesson lights one helper and the sign above it
  (four plain shapes, never a company's sign).
- **A comparison carries on in the next lesson.** A password is a key (lesson 3), so the scammer
  reaches for your key (4) and a permission is a key you hand over (20). The stranger at the door
  (4) is still outside while you ask someone else (12). The errand runner (14) meets a stranger's
  note on its way. A learner who has seen one reads the next one faster.

### Diagram kit

Some ideas are a path or a comparison: the code goes from the website to your email to the door;
one key for the worker, not every key. A scene can show that only through small details, so the
kit draws it plainly, in the same style: same canvas width, palette, ink line, people and badges.
An author writes a few lines in the lesson; nobody draws by hand
([docs/LESSONS.md](LESSONS.md#a-diagram-instead-of-a-drawing)). `src/lib/diagram.ts` draws it at build time,
inline in the page.

<img src="screenshots/explain-kit.png" alt="The six layouts of the diagram kit, each in the light and in the dark theme: a flow of four cards with arrows, a comparison of two panels with a tick and a cross, a before and after, a sorting of things to places, layers, and a cycle of four parts." width="800">

| Layout | For | Parts |
|---|---|---|
| `flow` | an order: A, then B, then C | 2 to 4, left to right, in one low row (800 × 340) |
| `compare` | two ways, usually the wrong one and the right one | `left` and `right`: 1 to 3 parts each, a tick or a cross per side |
| `before-after` | what it was and what it becomes | `before` and `after`, an arrow between |
| `what-goes-where` | this thing goes there (or not) | 2 or 3 `rows` of thing → place, a badge on the arrow |
| `layers` | one thing on top of another | 2 to 4 `layers` from the top, 1 to 3 parts each |
| `cycle` | something that comes round again | 3 or 4, clockwise from the top |

- **A part** is a person (`you` blue, `helper` amber, `someone` grey, `stranger` dark with a cap,
  drawn from the chest up on a card) or a Lucide icon (IC-01) from the kit's short list
  (`DIAGRAM_ICONS` in `src/lib/schema.ts`): one picture per thing, so a key is always the same
  key. An icon is drawn with the 6.5-unit ink line of the scenes, on a card at least 130 units
  wide (about 55 px on a small phone), never thin.
- **Look:** `amber` is what the explanation is about (it also stands a little bigger), `blue` is
  yours, `dashed` is not there (not kept, not sent). **Mark:** `tick` or `cross`, a badge as in the
  scenes. **`many: true`:** a small stack (every key of the house).
- **No words**, as everywhere: no labels on parts, the schema has no field for them. The lines
  under the picture say what the parts are.
- **Height:** 800 wide like the scenes; a layout is only as tall as its parts need (a flow is a
  strip), so the lines stay close on a phone.
- **Motion:** when the sheet opens, the parts build up once in reading order, 70 ms apart, each
  rising 16 units and fading in over 220 ms. Not on the print sheet, not with reduced motion.
- **Colour:** the light palette is written on the shapes; on a dark screen `player.css` swaps it by
  class, the same values the SVG files carry (`tests/unit/diagram.test.ts` keeps them equal).

When to choose which: a **scene** when the idea is a comparison with life (a password is a key, AI
is a helper who has read a library); a **diagram** when the idea is a path, a sorting or a
choice between two (where the code travels, where a temporary chat is not filed). Never both in one
explanation: one picture, one idea.

### The rubric

Every picture is judged at the width of a small phone (264 px), in light and in dark, on seven
points, each 0 (fails), 1 (partly) or 2 (clearly):

1. **One idea.** It shows the comparison of the lines and nothing beside it.
2. **Read in 3 seconds.** Someone who has not read the lines can say what happens.
3. **Real-world metaphor.** A thing every adult knows (counter, key, door, letter box, bookmark).
4. **Adult tone.** No cute faces, mascots, babies or jokes at the learner's cost.
5. **Consistent people and proportions.** Game pieces of the same size; nobody shrunk into a child.
6. **No clutter.** Four to seven things; scenery soft and behind.
7. **The subject in amber.** The one thing it is about is amber; nothing else is.

Lines under it: 2 to 4, plain and concrete, one thought each, at most 12 words where the facts
allow (at most 16, for a number of days or a key's exact name).

**Quality pass (2026-12-15).** All 29 pictures were scored (out of 14); the bottom third changed:

| Picture | Score | What changed |
|---|---|---|
| a temporary chat (lessons 16 to 18, step 7) | 7 | the idea sat in one small blue folder among many: now a `what-goes-where` diagram |
| the login code (lesson 2, step 5) | 9 | read as "hand a ticket to someone": now a `flow` (website, your email, the ticket, a door) |
| the well-read stranger (lesson 13) | 9 | the note-taker was half size and read as a child: redrawn at full size, with a pile of books |
| the same bookmark (lesson 2) | 10 | two small books on tables: redrawn, big books on stands, one amber bookmark in both, a dotted line between |
| the first draft (lesson 7) | 10 | a big white sheet, nothing amber: now a `flow` (the helper, its page, your edited page, sent) |
| the toolbox (lesson 20) | 10 | looked like a till: redrawn, your toolbox in blue, someone hands in one more tool |
| plain words (lesson 6) | 11 | small papers by a busy shelf: redrawn, the long letter and the short amber note fill the middle |
| the postcard (lesson 13, step 8) | 11 | the path of your words was the point: now a `flow` (you, an open letter, a reader, the filing box) |
| the key ring (lesson 20, step 6) | 12 | a scene for a choice between two: now a `compare` (one key, not every key) |

The rest scored 12 to 14 and stay as drawn (stepping stones and the interpreter: 14). Every
explanation's lines were tightened: English lines were mostly 15 to 20 words, now mostly 10 to 13.

## Email addresses

A `mailto:` link alone does nothing useful for many people: no mail app is set up, or a strange
app opens. So every email address on the site (the footer's contact, the legal pages, any address
in a lesson) comes as one piece (`src/lib/email-copy.ts`):

- **The address itself**, whole, as text you can select. It stays a `mailto:` link (what people
  expect from an address); a long one breaks inside the line at 320px, never sideways.
- **A "Copy" key** next to it (`copy` icon, `.button-secondary.button-small`, 56px). Pressed, the
  clipboard holds exactly the address, the key says **Copied** with a tick for two seconds, screen
  readers hear "Address copied…" (a polite status line) and focus stays on the key. Its name for
  screen readers is "Copy the email address …" (starts with its visible word). Old browsers get
  the old select-and-copy; when even that fails, the address is left selected and a line in bold
  says to copy it by hand.
- **One plain line under it**: "Press "Copy", then paste the address into the "To" box of your own
  email." It names the key by its word and the field by the word mail apps use.
- **Without JavaScript** the key stays hidden and the line says to select the address and copy it.

Where it comes from: `src/components/EmailAddress.astro` in a component (the footer), and the
Markdown renderer for page and lesson text: `[x](mailto:x)` or a bare address becomes the same
markup (the address is shown, whatever the link's words), and the line goes after the paragraph or
at the end of the list item the address stands in. Words: `locales/<lang>.json` › `email.*`.
`check-dist` fails on any `mailto:` link that does not stand in this markup with its key, and on
an address written as plain text in a page (a made-up one on a reserved name, `name@example.org`,
only shows what an address looks like and passes).

## Rules to keep when adding a screen

1. One amber key per screen. If two things look equally important, one of them is not.
2. A new control is a key (`.button`, `.choice`, `.lesson-card`, `.tick`, `.who-tile`) or an
   underlined link. Never a bare icon, never hover-only, never a hamburger, never a carousel.
   (The one exception: the parts of a "Try it" look-alike screen look like the app they copy.)
3. Words first: every icon has a label; every state has a word (Done, Your next lesson, Learning now).
4. Same thing, same place, same name. A key's label is the name the lesson text uses for it.
5. Sizes in `rem`, widths by `min-height` / `max-width`, never a fixed height around text.
   Check at 320px wide and with text twice as big (tests do).
6. Colours only through role tokens; both themes; no inline `style=""` (the CSP forbids it).
7. All text from `locales/<lang>.json` or `content/`; nothing about the country or operator in `src/`.
8. Works without JavaScript first; JavaScript only makes it nicer.
9. The answer first: a screen that teaches something starts with the short version, and the long
   way is one press away. Nothing is locked behind a question or an earlier lesson.
10. Written for an adult of any age: no word about age, no childish praise, no "easy".
11. An email address always comes with its "Copy" key and line ("Email addresses" above); never a
    bare `mailto:` link.

## Old devices

No `light-dark()`, no `color-mix()`; `:has()` and container queries are used (see "Oldest browsers" below). Dark theme is a media
query over custom properties. `<dialog>` is feature-tested: without it, help is a section on the
page and the picture link opens the file. `min()` and `dvh` have plain fallbacks before them.

**Oldest browsers we support:** the scripts need Safari and iOS 15.4, Chrome and Edge 98, Samsung
Internet 18, Firefox 94 (`structuredClone`, `Object.hasOwn`, `.at()`; Astro ships them as written).
No script the browser gets holds a regular expression lookbehind (`(?<=…)`, `(?<!…)`; Safari and iOS
read one only from 16.4): an older iPhone drops the whole script file that has one, and `check-dist`
fails on it. The stylesheets are built for the same browsers (`vite.build.cssTarget` in
`astro.config.ts`): left to its default the build writes `@media (max-width: …)` as `(width<=…)`,
which Safari and iOS before 16.4 and Chrome before 104 drop, and an old iPhone gets no phone layout;
`check-dist` fails on a media query in range syntax.
The layout also uses `:has()` and container queries (Safari and iOS 16, Chrome and Edge 105, Firefox
121); older browsers skip those rules (not tested). Checked automatically: only today's Chromium, as
a desktop and an emulated Pixel 7 (`tests/config/playwright.config.ts`), and lesson 12 without
JavaScript (`tests/e2e/keyboard-journey.spec.ts`). No WebKit, Firefox, old engine or real old phone
runs in the gate.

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

## Safe areas (iPhone clock, notch, home bar)

- The viewport keeps `viewport-fit=cover`: the page paints its own colour behind the home bar
  and a sideways notch, and the sticky Back / Next bar reaches the bottom edge instead of ending
  on a white strip. Without it iOS would keep the page out of those edges itself, but with blank
  bars of the browser's colour around it. The price: the page must keep its words and keys out
  of the unsafe edges. It does, through four names in `tokens.css`: `--safe-top`, `--safe-right`,
  `--safe-bottom`, `--safe-left` (= `env(safe-area-inset-*)`). Nothing else calls `env()`, so
  tests can fake a notch.
- **Top:** in a Safari tab the top inset is 0 (the page starts under the browser's own bar and
  slides under the clock only while scrolling, as every page does): no gap there. A home-screen web
  app gets the clock's height above the header, the player's top row, the bigger picture, a
  tall help sheet (in the middle of a wider screen, that room above and below it, so the key
  pinned to its top stays out from under the clock), a sticky picture (wide screens) and the
  skip link.
- **Sides:** gutters are `max(gutter, inset)` (`--gutter-left`, `--gutter-right`): held sideways,
  no words sit under the notch. `--gutter` is `clamp(min(1rem, 20px), 4vw, 2rem)`: at least 20px,
  not a whole 1rem, so the text twice as big on a 320px phone keeps 280px of its width, not 256
  (look round 6).
- **Bottom:** Back / Next, the Close keys of the sheets, the bigger picture's keys and the footer
  add `--safe-bottom`, so the last words clear the home bar and the iOS 26 floating address bar
  over it; the scroll padding under the sticky keys too.
- Checks: `tests/unit/safe-area.test.ts` (every `position: fixed | sticky` rule keeps the
  matching `--safe-*`, except a key pinned to the top of a sheet, which the sheet's own room
  keeps under the clock; dialogs and gutters too) and `tests/e2e/safe-area.spec.ts` (fakes 47px of
  clock, 34px of home bar, 47px of notch sideways; measures every kind of page in every language,
  the help sheet and the bigger picture). A real iPhone stays the proof: USER-TESTING.md asks.

<img src="review/safe-area-2026-12-18.webp" alt="Phone screens in dark mode, each before and after, with the iPhone's clock bar, island and home bar drawn in red over them: home as a web app from the home screen, whose header now starts below the clock; a lesson step whose top keys move below the clock and whose Back and Next keys move above the home bar; the same step held sideways, whose keys and text move out from under the notch." width="800">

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

**"Explain it simply" (2026-12-14):** the key, its dialog and the fallback without JavaScript went
through the same four lists. UX-03: the dialog checks WB-D1 to D7 pass (native `<dialog>` named by
its title, focus lands on the title, Escape and a Close key, focus returns to the key); without
JavaScript it is a native `<details>` (WB-X1 to X4). UX-02: axe is clean in light and dark with
the panel open on a lesson and on a step; it fits 320px, text twice as big and reduced motion.
UX-01: one point accepted on purpose: the open panel is not kept in the address (IR-14), because
it stays closed until asked for. UX-04: "simply" in the key's words is the plain meaning, not
filler (TL-22).

**A beginner's walk on a phone (2026-12-16):** ten points, all fixed, each with a test that keeps
it fixed. The first screen of a step showed only the title and the picture: now the first line of
the text (or the Try it task) is there too, at 393 × 727 and up, and a step to do ends in "I did
it, next". Real screenshots had 6 to 8px words on a phone: a window around the marks. The stones of
a long lesson took two rows, the menu three rows, the progress links were 31px tall, the "not
found" page under `/en/` was Lithuanian, a switched-off lesson was still listed, home had two
`h1`, the learner pictures were emoji, and on a laptop the keys cut the tick in two.
<img src="review/phone-first-screen-2026-12-16.webp" alt="Six phone screens, each before and after: two lesson steps whose first screen now holds the first line of the text and the key I did it, next; a Try it step with its task above the practice screen; My progress with whole cards as links and the menu as one row of tabs; the not-found page under /en/ in English; a screenshot step with a bigger window around its marks and the key Show the whole picture." width="800">

**Small phones and long words, round 2 (2026-12-16):** twelve points, all fixed, each with a
test. In Lithuanian the two top keys took two rows and Back / Next a 201px bar; now one row each
and a bar of at most 80px on five phones from 320 × 568 up, in every language and in a made-up one
with 40% longer words. The window around the marks was 96px tall on an iPhone SE and cut words and
arrow tails: it now takes the shape of its box, 140px and up, with whole marks and a margin. The
plain key under the tick is "Skip this step", My progress counts the ticks, Back shows the tick,
home's headline and "Start here" fit the first screen, the privacy table fits 320px.
<img src="review/small-phones-2026-12-16.webp" alt="Four phone screens in Lithuanian at 375 by 667, each before and after: two lesson steps whose top keys now share one row and whose picture and first line of text fit above Back and Next; home with the headline in four lines and the Start here key on the first screen; a screenshot window on an iPhone SE that grew from a thin strip to a big view around the mark and its whole arrow." width="800">

**Review round 4 (2026-12-17):** eight points, all fixed, each with a check that keeps it fixed.
The come-back card stands under the title, on the first screen (a fold test on every step with it,
five phones, every language and a 40% longer one). Lesson 0's new tab has a version per device with
its own numbered drawing, and the step asks for the device (rule `control`). Lesson 22 looks at each
part, practises, then does it for real (rule `recipe`); its back arrow and the address bar of
lessons 1 and 5 no longer say "at the top" (rule `position`, a hint); a picture numbered 1 and 3
now runs 1, 2, 3 (rule `numbers`). My progress starts with "Continue where you stopped" and lists
started, finished, not started. Home offers a first question to AI above its title (`featured:`).
<img src="review/review-round-4-2026-12-17.webp" alt="Nine phone screens, before with a grey frame, after with an amber one. Step 1 of the email lesson: the card Keep this lesson open was not on the first screen, now it stands under the title. Lesson 0 step 8: one drawing of three generic phones before; after, Chrome on Android with its square of tabs and Safari on an iPhone with its two squares, each numbered 1 to 4. My progress: before a list of lessons, after the key Continue where you stopped with the lesson and step, then the started lessons. Home in English: after, a short link Jump straight in: Your first question to AI above the headline, Start here still on the first screen." width="800">

**The learner never leaves the lesson tab (2026-12-17, a real learner's report):** a card said
"open google", the learner typed **google.com** into the lesson's own address bar, and the lesson
was gone. Now a step that sends the learner to a website has the key "Open google.com" under its
title: the site opens in a new tab, and one line says how to come back on this device. The come-back
card is left for other apps; typing an address is practised only on a Try it screen (rule `open`).
Lesson 0's way back is built around the key and Back, with the tabs as the fallback. The key, its
way back and the picture fit the first screen of every phone (fold test). A recording of the flow
on a phone: [open-key-flow-2026-12-17.mp4](review/open-key-flow-2026-12-17.mp4) (16 s; a
stand-in page plays the website).
<img src="review/open-key-2026-12-17.webp" alt="Six pairs of phone screens in Lithuanian, before with a grey frame, after with an amber one. Lesson 1 step 1 and lesson 22 step 7: before, the card Keep this lesson open filled the first screen; after, the key Open gmail.com or Open google.com stands under the title with one line on how to come back, then the picture. Lesson 5 step 1: before, the card pushed the Try it practice down; after, the practice starts right under the title. Lesson 0 step 8 on Android and on an iPhone: after, the key Open lt.wikipedia.org and a drawing numbered 1 to 4 for Back, the tabs, the lesson's tab and the app list. Lesson 22 step 2, about the address bar, is unchanged." width="800">

**Review round 5 (2026-12-17, a real learner lost the lesson):** one way back that always works.
After the Open key, Back walks through the site's pages and stops; the tabs never fail. So every
step that goes on in the opened tab says it under its title, for the device ("Back to this lesson:
press ⧉ at the top right, then its tab"; iPhone: ⋯, All Tabs, then its tab), found from the steps'
data (rule `way-back`). "Show me how to switch tabs" opens lesson 0's drawing over the step, the
address unchanged. The Open key is amber until pressed; after Try it it stands in the "Practice
finished" box, in sight above Back / Next at 320 px. A texted code is read in the notice. The tab
is named "Ir aš moku · 3/8 …". The fold test now reads the iPhone's words on the iPhone sizes.
<img src="review/way-back-2026-12-17.webp" alt="Three pairs of phone screens in Lithuanian, before with a grey frame, after with an amber one. Lesson 1 step 3 on Android and on an iPhone: after, a line under the title, Grįžti į pamoką, with the drawn tabs key and where it is, then the picture. Lesson 5 step 1 after the practice: before, the Open key was below the screen; after, it stands amber under Praktika baigta with the way back under it." width="800">
<img src="review/way-back-open-2026-12-17.webp" alt="Two pairs of phone screens in Lithuanian. Lesson 1 step 1: before, the Open gmail.com key was plain and I did it, next amber; after, the Open key is amber, the way back under it, and the next key plain. Lesson 1 step 3: after, the sheet Kaip grįžti į šią pamoką over the step, with the numbered Android drawing and its lines, and the key Atgal į žingsnį." width="800">

**Review round 6 (2026-12-17):** both ways between the tabs. The learner reads a step here and does
it on the site, so a step in the site's tab starts with both ways and the site's name: "**Perjunkite
į „Google“ skirtuką:** paspauskite ⧉ ir pasirinkite jį. Grįžkite taip pat – pasirinkite šią
pamoką." A step with another app says what to do first, then "**Jei atidarėte kitą programą:**
…" after its text. On a Try it step the Open key stays plain until the practice is finished.
<img src="review/both-ways-2026-12-17.webp" alt="Three pairs of phone screens in Lithuanian, before with a grey frame, after with an amber one. Lesson 1 step 2: before, the line said only the way back; after, Perjunkite į Google skirtuką with both ways. Lesson 1 step 7: before, the line from an app stood under the title; after, the text comes first, then Jei atidarėte kitą programėlę. Lesson 5 step 1: before, the Open key under the text was amber before the practice was done; after, it is a plain key until then." width="800">

**Look-and-feel round 1 (2026-12-18):** the site for adults of about 40 to 60 who never got on
with technology ("Who it is for"): a normal, modern, well-made site, not one built for the very
old. Every kind of page was shot at 360, 768 and 1280px (light and dark at 360 and 1280, Lithuanian,
English for home and a lesson) and scored 1 to 10 against UX-01, UX-02 and visual craft (one obvious
next action, spacing, type scale, the same component looks the same, colour used with restraint, no
empty half at 1280). Round 1 fixed what was not a matter of taste; the loop goes on until every
kind of page scores 9 or more two rounds in a row.

| Page | Before | After | What changed |
|---|---|---|---|
| Home | 6 | 8 | the lessons were a wall of underlined links: now a plain sheet per level, rows with a thin line, the whole row the link (IR-44, IR-45, IR-53); footer |
| "Where do I start?" | 7.5 | 8 | footer |
| A level's page, the lists | 7 | 8.5 | cards two by two on a laptop (half the screen stood empty); a card's facts have room on a phone |
| A lesson's first page | 6.5 | 8.5 | the list of steps beside the short version on a laptop; the short version's title keeps one line on a phone |
| A step with the Open key | 7.5 | 8 | the title beside the picture at 36px on a laptop |
| A step in the opened tab | 7 | 8.5 | on a laptop the title takes one line and "Show me how to switch tabs" is no longer cut by Back / Next; 10 steps had their first line under the keys at 1280 × 800, now none (a test) |
| Try it | 7 | 7.5 | title size on a laptop |
| End of a lesson, Check yourself | 7 | 7.5 | footer |
| My progress, the card | 6.5 | 8 | two amber keys broke the marker's one rule (IR-43): "Print my progress card" is plain (a test); footer |
| Stuck? sheet, footer | 6 | 8 | the footer was one narrow column of loud small print on every page (IR-35, IR-44): links left, contact right, small print last, in two columns on a laptop, page links two by two on a phone |
| Legal pages | 6.5 | 7.5 | footer |
| Not found | 7 | 8 | footer |

<img src="review/look-r1-overview.webp" alt="Five pairs of laptop screens in Lithuanian, before with a grey frame, after with an amber one. Home: the lessons, before a wall of underlined links, after one plain sheet per level with a line between lessons. A lesson's first page: after, the list of steps stands right of the short version. A level's page: after, the lesson cards two by two. A step in the opened tab: before, the title took two lines and a key was cut by Back and Next; after, the title is one line and the key is whole. The not-found page: after, the footer has its links left, the contact right and the small print in two columns." width="800">

Per page group, phone and laptop, before and after: [home](review/look-r1-home.webp),
[lists](review/look-r1-lists.webp), [a lesson's pages](review/look-r1-lesson.webp),
[steps](review/look-r1-steps.webp), [progress](review/look-r1-progress.webp),
[footer, legal, not found, Stuck?](review/look-r1-pages.webp).

Two taste calls are left to the maintainer, each shown as A (built) and B in light and dark:
the home lessons' links in blue or in ink with a grey underline
([look-r1-taste-home-links.png](review/look-r1-taste-home-links.png)), and the footer on the
page's paper or on a tinted band (`--sunken`; small print on it 5.3:1,
[look-r1-taste-footer.png](review/look-r1-taste-footer.png)).

**Look-and-feel round 2 (2026-12-19):** the same shots and scale as round 1 (before = round 1's
after). Fixed what scored under 9 and was not a matter of taste, each with a check in
`tests/e2e/look.spec.ts` or `fold.spec.ts`; the two taste calls of round 1 were settled by the
maintainer: the footer on a tinted band (B), home's lesson links stay blue (A).

| Page | Before | After | What changed |
|---|---|---|---|
| Home | 8 | 9 | the ways into the lessons in one row, the two links for some visitors with icons under a thin line (IR-44, IR-46); phone menu 172 → 137px; the giant key's words take two lines, not three |
| "Where do I start?" | 8 | 9 | phone menu, footer band |
| A level's page, the lists, the start question | 8.5 | 9 | phone menu, footer band; on a phone "I know this, skip" reads from the left, its arrow at the end |
| A lesson's first page | 8.5 | 9 | the giant key two lines on a phone; topic and level above the title are 48px rows |
| A step with the Open key | 8 | 9 | on a laptop the stones stand in the top bar between "Lessons" and "Stuck?", the words' column is a little wider than the picture (1 : 1.15) and the lesson's name shares a row with "Step 3 of 8": steps whose text runs under Back / Next at 1280 × 800 from 67 to 14 of 161 (10 once the come-back card is closed; in English 6 and 2) |
| A step in the opened tab | 8.5 | 9 | the same laptop layout |
| Try it | 7.5 | 9 | on a laptop the name and the count on one row over the practice; on a phone the heading is 25px, under the step's title (it was bigger; IR-42) |
| End of a lesson | 7.5 | 9 | on a laptop the result left, what comes next right (no empty half, IR-48); the next lesson's key says what it is about, its minutes and steps |
| Check yourself | 7.5 | 9 | on a laptop each picture left, its question and answers right, a thin line between questions |
| My progress, the card | 8 | 9 | the lessons not started on one plain sheet of rows, not twenty key-shaped cards (IR-43); "Continue" reads from the left on a phone |
| Stuck? sheet, footer | 8 | 9 | a band of its own; the page links two by two on every screen, none broken at 768px (IR-39), a two-line link starting on its neighbour's line on a phone; on a laptop the contact lines up with the small print (IR-47); the "not affiliated" note names each company once (phone small print 19 → 16 lines, all of it required: docs/LEGAL-CHECKLIST.md) |
| Legal pages | 7.5 | 9 | on a laptop the text two thirds, the site's four pages beside it (the current one marked) |
| Not found | 8 | 9 | "See all lessons" and "Where do I start?" under the home key |

<img src="review/look-r2-overview.webp" alt="Before with a grey frame, after with an amber one. Top row, three pairs of phone screens in Lithuanian: home, a lesson step and the end of a lesson, after each with a shorter menu at the top; the end of the lesson also has a smaller tick and the next lesson's key with what it is about. Then four pairs of laptop screens: Check yourself, before the picture above the answers, after the picture left and the answers right; the end of a lesson, before one narrow column, after the result left and the next lesson right; a legal page, after with the site's four pages listed beside the text; a step in English, after the stones stand in the top bar between Lessons and Stuck?, the words' column is wider and the lesson's name and Step 2 of 8 share a row." width="800">

Per page group, phone and laptop, before and after: [home](review/look-r2-home.webp),
[lists](review/look-r2-lists.webp), [a lesson's pages](review/look-r2-lesson.webp),
[steps](review/look-r2-steps.webp), [progress](review/look-r2-progress.webp),
[footer, legal, not found, Stuck?](review/look-r2-pages.webp).

Taste calls decided in this round (sources): the end of a lesson in two columns, the result and
what comes next ([GOV.UK confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages),
[NN/g peak-end rule](https://www.nngroup.com/articles/peak-end-rule/)); legal pages two thirds
and one third ([GOV.UK layout](https://design-system.service.gov.uk/styles/layout),
[Baymard line length](https://baymard.com/research-articles/line-length-readability)); a picture
beside its question, the answers still one column ([Baymard](https://baymard.com/research-articles/avoid-multi-column-forms),
[NN/g cognitive load](https://nngroup.com/articles/4-principles-reduce-cognitive-load)); "Step 3 of
8" stays in the words' column beside the lesson's name ([W3C multi-page forms](https://w3.org/WAI/tutorials/forms/multi-page/),
[Baymard progress indicators](https://baymard.com/blog/progress-indicator-ui-ux)).

**Look-and-feel round 3 (2026-12-20):** an outside review of round 2 scored it lower than we did
(Try it 7.5, My progress and the card 7.5, help and footer 7.5, legal pages 7) and looked the way a
reader with big text does: `html { font-size: 200% }`, the first screen at 320 × 568 to 1280 × 800.
Its seven fixes were confirmed on the built site first (shots and `a11y.spec`). Then every kind of
page was shot again (360, 768, 1280, light and dark, Lithuanian and English, the text twice as
big at 320, 768 and 1280, the first screen at 320 × 568 and 412 × 839) and scored; one control cut
in two by Back / Next caps a page at 8. Each fix has a check that fails on the build before it.

| Page | Outside, round 2 | Before | After | What changed |
|---|---|---|---|---|
| Home | 9 | 9 | 9 | nothing to fix (text twice as big checked at 320 to 1280px) |
| "Where do I start?" | 8.5 | 8 | 9 | on a phone the answers right under the question, its one line after them, the question a little smaller: the first answer is on a 320 × 568 phone's first screen for every question (it was under the fold), both answers on 360 × 740 |
| A level's page, the lists, the start question | 9 | 9 | 9 | nothing to fix |
| A lesson's first page | 9 | 9 | 9 | nothing to fix; topic and level stay two 48px rows at 360px (below) |
| A step with the Open key | 9 | 8 | 9 | with the text twice as big a laptop showed the step in two squeezed columns, the top keys on two rows and the way back cut by Back / Next: now one column, the top keys in one row; the Open key and the way back never cut in two, each waits whole under Back / Next when it does not fit above them; a ticked "I did it" made the page 445px wide at 320px ("Good." now takes a row of its own) |
| A step in the opened tab, the come-back card | 8.5 | 8 | 9 | the card's key cut by Back / Next at 320 × 568 (6 steps) and a link in the text at 768 × 1024: now whole (the picture gives way, or they wait under the keys); the card is tight on every screen (196 to 230px on a laptop, 160px now; across a page its keys right of its words, 94px) |
| Try it | 7.5 | 8 | 9 | the drawn address bar takes a row of its own under 400px: "accounts.google.com" on one line at 390 and 412px (it broke in two); with the text twice as big the zoom key never half under the keys |
| Check yourself | 9 | 9 | 9 | nothing to fix |
| End of a lesson | 9 | 9 | 9 | nothing to fix |
| My progress, the card, saving with a code | 7.5 | 8 | 9 | on the card "Print this page" reads from the left on a phone (it was centred on two lines); a key's sides at most 8% of the screen, so "Tęsti" no longer breaks in two at 320px with the text twice as big; the save-code steps checked with sync on |
| Stuck? sheet, footer | 7.5 | 9 | 9 | the outside review's fixes hold (768px with the text twice as big, two by two at 480px, the focus ring on a row) |
| Legal pages | 7 | 9 | 9 | the outside review's fix holds (the side list stacks with the text twice as big) |
| Not found | 9 | 9 | 9 | nothing to fix |

<img src="review/look-r3-overview.webp" alt="Before with a grey frame, after with an amber one. Top row, phones in Lithuanian: Where do I start? at 320 by 568, before only the question shows, after the first answer Taip shows under it; a step with the come-back card, before its key Kaip grįžti čia is cut by Back and Next, after it waits whole under them; the drawn address bar at 412px, before accounts.google.com breaks in two, after it stands whole on a row of its own. Then a laptop step with the text twice as big: before two squeezed columns, the top keys on two rows and the line about the Google tab cut by Back and Next; after one column, the top keys in one row and that line whole above Back and Next. Last, a laptop Try it step: before the come-back card's two keys run half the page each, after they stand right of its words in one short band." width="800">

Per page group, before and after: [steps](review/look-r3-steps.webp) (the card at 320 × 568, a
link at 768 × 1024, laptop steps with the text twice as big, the tick at 320px, the come-back card
on a laptop), ["Where do I start?", Try it's address bar, the card's print key](review/look-r3-pages.webp).

Decided in this round (taste calls, sources):
- "Where do I start?" on a phone: the answers first, the line about the questions after them. A
  question page is its question and its answers; a hint only when it helps
  ([GOV.UK question pages](https://design-system.service.gov.uk/patterns/question-pages),
  [DWP hint text](https://design-system.dwp.gov.uk/components/hint-text)).
- Try it's address bar: a row of its own rather than a shortened address, so the site's name is
  always whole, as browsers keep at least the registrable domain in sight
  ([Chromium URL display guidelines](https://chromium.googlesource.com/chromium/src/+/main/docs/security/url_display_guidelines/url_display_guidelines.md));
  one too long even for that row ends in "…".
- A lesson's topic and level stay two rows at 360px, not collapsed to one: they are two facts, each
  a 48px link, not a long trail ([GOV.UK breadcrumbs](https://design-system.service.gov.uk/components/breadcrumbs/)
  collapse only long trails on a phone).
- A short picture beside a long text on a laptop keeps its sticky column (empty under it while
  the text scrolls): the picture stays in sight while the learner reads its steps.
- A control Back / Next would cut waits whole under them (empty room above it on the first
  screen) rather than being half shown: a key half under them is too small to press (WCAG 2.5.8).

**Look-and-feel round 4 (2026-12-22):** the outside review of round 3 scored Try it 7, steps 8 and
My progress 8.5. Its fixes were checked on the built site first: the practice target on the first
phone screen held (every Try it, lt and en, 7 phones, 0 misses), but the fixes for the enlarged
address, the come-back keys and the refit after a small height change had not reached `main`; they
came back first. Then the same shots as round 3 (360, 768, 1280, 1366 × 768, light and dark, the
text twice as big at 320, 768 and 1280, the first screen at 320 × 568 and 412 × 839, each window
24 to 44px taller and lower) were scored the same way. Each fix has a check that fails on the build
before it.

| Page | Outside, round 3 | Before | After | What changed |
|---|---|---|---|---|
| Home | 9 | 8.5 | 9 | with the text twice as big on a phone, every word of the featured link broke in two: a key's words now break between words |
| "Where do I start?" | 9 | 9 | 9 | nothing to fix |
| A level's page, the lists, the start question | 9 | 9 | 9 | nothing to fix |
| A lesson's first page | 9 | 9 | 9 | nothing to fix |
| A step with the Open key | 8 | 8 | 9 | with the text twice as big on a laptop the Open key and a line of the way back stood under Back / Next: the step's head gives way (`is-snug`); "Atidaryt\|i", "Pagalb\|a" broke in keys; the warning came after "Explain it simply", under the keys at 1366 × 768 (03-passwords/5): now right after the step's words |
| A step in the opened tab, the come-back card | 8 | 8 | 9 | round 3's fixes back (keys 64px, refit after a small height change); the come-back keys on the first screen with the text twice as big on a laptop |
| Try it | 7 | 7 | 9 | on a laptop no empty band under the task and no part hidden beside Back / Next; with the text twice as big on a laptop the first target on the first screen (one column); a cut screen starts between two rows (28 pages had half a row over the dashed line); on a phone with the text twice as big the drawn screen gives its words the room (about 300 words broke inside, 10 now); a real tick box; "Turn off" outlined; the whole address in the drawn bar (round 3, back) |
| Check yourself | 9 | 9 | 9 | nothing to fix |
| End of a lesson | 9 | 8.5 | 9 | with the text twice as big at 1024px two columns 11rem wide broke "Pasitikrinkite" in its key: the columns follow the room in rem |
| My progress, the card, saving with a code | 8.5 | 8 | 9 | "Spausdin\|ti" in its key; the save page's keys with the text twice as big (round 3, back) |
| Stuck? sheet, footer | 9 | 9 | 9 | nothing to fix (an email address breaks after its @ or a dot) |
| Legal pages | 9 | 9 | 9 | nothing to fix |
| Not found | 9 | 9 | 9 | nothing to fix |

<img src="review/look-r4-overview.webp" alt="Before with a grey frame, after with an amber one. A laptop step at 1366 by 768: before the warning is under Back and Next, after its red box with Atsargiai stands whole above them. A laptop Try it: before the phone starts 100 pixels under its task and runs off the screen, after it stands right under the task, whole. A settings practice at 360 pixels: before half of the first row peeks over the dashed line, after the line runs between two rows. The same practice with the text twice as big at 320 pixels: before the row names break letter by letter, Nauj as pokal bis, after each name is whole on its row. A step with the text twice as big on a laptop: before the Open key stands under Back and Next, after it is on the first screen with the way back under it." width="800">

Per page group, before and after: [steps and keys](review/look-r4-steps.webp) (the warning, the
Open key with the text twice as big on a laptop, keys whose words broke on home and at a lesson's end),
[Try it](review/look-r4-try.webp) (the laptop band and hidden parts, the cut line, the drawn screen
with the text twice as big, the tick box and "Turn off").

Decided in this round (taste calls, sources):
- A step's warning right after its words, before "Explain it simply": a warning goes with the
  instruction it is about, read with it, not after the optional help
  ([GOV.UK warning text](https://design-system.service.gov.uk/components/warning-text),
  [DWP warning text](https://design-system.dwp.gov.uk/design-for/instruction/examples/warning-text)).
  The note itself keeps its look; a step's long warning may go on under Back / Next as its text does.
- Try it's tick box drawn as a box (an edge when empty, filled with a tick when ticked), as the
  apps draw one ([Material checkbox](https://material.io/components/checkboxes)); "Turn off" and
  "Delete" under a setting outlined, the medium-emphasis key of an app
  ([Android buttons](https://developer.android.com/develop/ui/compose/components/button)), so they
  never look like our own filled keys.
- With the text twice as big on a phone the drawn screen stacks rather than shrinks its words: a
  switch under its row's name, a row without its drawn icon, as apps stack side-by-side parts at the
  largest text sizes ([Apple, Get started with Dynamic Type, WWDC24](https://developer.apple.com/videos/play/wwdc2024/10074/),
  [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
  The words keep the size the reader chose.
- With the text twice as big a step's head may drop "Step 3 of 8" and shrink its stones and title
  so the one thing to press (the Open key) is on the first screen; the stones still say where you are.

**Look-and-feel round 5 (2026-12-22):** round 4 had no outside review yet, so its 9s were
not carried over. Its fixes were checked on the built site of `main` first (the warning above Back /
Next at 1366 × 768, Try it on a laptop with no empty band, the Open key with the text twice as big
on a laptop, the cut line between two rows: all held). Then the same shots as round 4, plus the new
Practise page, the quick look back and the start question, were scored the way an outside reviewer
would: one control half hidden caps a page at 8. Each fix has a check that fails on the build before it.

| Page | Outside, round 3 | Before | After | What changed |
|---|---|---|---|---|
| Home | 9 | 8.5 | 9 | on a laptop with a look back due, its link stood beside the giant key and pushed the promises to a row of their own: it stands under the key, in its column; with the text twice as big on a phone "Kompiuter\|is," broke in the title: titles come close to the text's size there; after the outside review, the first screen: at 1024 × 768 the title took five lines and the giant key stood half off it (the title now takes three, sized by its column), at 320 × 612 the featured link pushed the key down (it follows the hero up to 640px high), on a short laptop the look back's link ended under the window's foot (tighter rows up to 832px high) |
| "Where do I start?" | 9 | 9 | 9 | nothing to fix |
| The start question (new) | – | 9 | 9 | nothing to fix |
| A level's page, the lists | 9 | 8.5 | 9 | with the text twice as big at 320px a card's own sides took 96 of 280px ("Pradėkit\|e"): slim sides; at 768 to 1024px two columns broke "Nufotografuo\|kite", "Pažengusi\|ems" and the menu stood two and one: one column, the phone's row of three tabs |
| A lesson's first page | 9 | 9 | 9 | nothing to fix |
| A step with the Open key | 8 | 8.5 | 9 | a lesson for computers read on a phone (20.3, 21.2) said "press its tab at the top of the window" as if to the phone, while its Open key opened a tab on that phone: the line and **Show me how** give that phone's way |
| A step in the opened tab, the come-back card | 8 | 8.5 | 9 | "If you opened another app" (18.2, 19.2) waited in the Help fold, out of sight for a learner already in the mail app: it stands in sight after the step's words |
| Try it | 7 | 8 | 9 | on a phone a press grew the screen and a drawn row or **Show me a hint** stood half under Back / Next (9 of 18 pages and sizes sampled): the key's row moves down whole and the parts under the keys wait unseen until the page scrolls; checked for every Try it in every language, task by task at 320, 360 and 412px, and its first target with the window 24 or 44px taller or lower; after the outside review: a window 24 or 44px lower after a press (the page scrolled) brings the next target whole above the keys again, and the parts waiting unseen under the keys take no finger |
| Check yourself | 9 | 9 | 9 | nothing to fix |
| End of a lesson | 9 | 9 | 9 | nothing to fix |
| My progress, the card, saving with a code | 8.5 | 9 | 9 | nothing to fix (the look back's link under "Continue where you stopped" checked) |
| Practise (new) | – | 7 | 9 | one 42rem column of panels left half a laptop empty and a lesson's links stood as far from its name as from the next one: each level a sheet like home's, a row per lesson with a thin line, its links right under its name, two sheets side by side on a laptop |
| Stuck? sheet, footer | 9 | 9 | 9 | nothing to fix |
| Legal pages | 9 | 9 | 9 | nothing to fix |
| Not found | 9 | 9 | 9 | nothing to fix |

<img src="review/look-r5-overview.webp" alt="Before with a grey frame, after with an amber one. Home on a laptop with a look back due: before the link stands beside the giant key and the three promises drop below, after the link is under the key and the promises stand beside the title. The Practise page on a laptop: before one long column with the right half empty, after two sheets side by side with a thin line between lessons. A Try it on a 412 pixel phone after a press: before Show me a hint is cut in two by Back and Next, after it waits whole under them. A step for computers read on a phone: after, its way back started with kompiuteryje, on the computer (replaced after the outside review by the phone's own way). Home's title with the text twice as big at 320 pixels: before Kompiuter and is stand on two lines, after every word is whole. The menu with the text twice as big at 768 pixels: before two tabs and one under them, after the phone's row of three." width="800">

Per page group, before and after: [home and Practise](review/look-r5-home-practise.webp) (the look
back on a laptop, the Practise sheets), [steps and Try it](review/look-r5-steps.webp) (a press
in Try it on a phone, the app line in sight; the board's "on the computer," was replaced after the outside review by the phone's own way), [text twice as big](review/look-r5-big-text.webp)
(the lists' slim sides and titles at 320px, one column and the menu at 768px).

Decided in this round (taste calls, sources):
- "If you opened another app" in sight after the step's words, not in the Help fold (decision
  008's "watch" item): a fold is for what only some readers need, not for the way back a reader
  already in another app needs to finish the step ([GOV.UK details](https://design-system.service.gov.uk/components/details),
  [NN/g progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/): what the
  first display shows tells the reader it matters).
- A lesson for computers read on a phone gives the phone's way back, not the computer's (first
  "on the computer," led the computer's words; the outside review found it no help): the Open key
  opens its tab on the device in hand, so the way back is that device's, as every other lesson
  already does ([Microsoft Style Guide, procedures](https://learn.microsoft.com/style-guide/checklists/procedures-and-instructions-checklist):
  instructions for the input the reader really uses).
- Practise: rows in a sheet per level, not a card per lesson: a list is quicker to scan for one
  lesson, the sheet groups a level ([NN/g cards](https://www.nngroup.com/articles/cards-component/),
  [NN/g card view vs list view](https://www.nngroup.com/videos/card-view-vs-list-view/)).
- The quick look back under the giant key, as a plain link: one main action, the second one with
  it but quieter ([GOV.UK button](https://design-system.service.gov.uk/components/button/),
  [Scottish Government button groups](https://designsystem.gov.scot/components/button)).
- With the text twice as big on a phone titles come close to the text's size rather than breaking
  their words, as an app's titles do at its largest sizes
  ([Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).
  Nothing of Try it half under Back / Next is no taste call: a key half hidden under a bar that
  stays put is what [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
  and [F110](https://www.w3.org/WAI/WCAG22/Techniques/failures/F110.html) are about.

**Look-and-feel round 6 (2026-12-22):** round 5's outside review did not pass it (five findings,
no scores per page); the findings were fixed after it, but nobody outside looked again. So first
each finding was checked on the built site of `main`: Try it pressed task by task with the window
24 or 44px lower and back, at 320 to 412px, 768, 1024 and 1366 (2 × 2076 checks, every Try it in
both languages); lessons 20.3 and 21.2 read on Android, iPhone Safari and Chrome on an iPhone; home's
first screen at 1024 × 768, 320 × 612 and 1366 × 768; the app-return tests run on the build and on
one with the app lines taken out; and a tap on every hidden practice part. Four of five held; one
case of the first was still open (below), and one test still skipped instead of failing. Then every
page type was scored again from the same shots as round 5, the new practices of lessons 10 and 12
included. Each fix has a check that fails on the build before it.

| Page | Outside, round 5 | Before | After | What changed |
|---|---|---|---|---|
| Home | finding 3 (held) | 8.5 | 9 | with the text twice as big at 320 × 568 the header took 415px: the site's name on two lines, the three tabs one a row, the title from 447px down; now the name keeps one line beside a smaller logo, the tabs stand two and one and the sides keep 20px, not 32: 280px, the title on the first screen |
| "Where do I start?", the start question | – | 8.5 | 9 | the same header |
| A level's page, the lists | – | 8.5 | 9 | the same header |
| A lesson's first page | – | 8.5 | 9 | the same header |
| A step with the Open key | finding 2 (held) | 8.5 | 9 | text twice as big at 320px: seven stones on two rows pushed the Open key to the screen's foot: the stones keep one row at about their usual size, the title comes close to the text's size |
| A step in the opened tab, the come-back card | finding 4 (one test still skipped) | 8.5 | 9 | the per-browser way-back test skipped its "If you opened another app" part when no page had the line: it fails now; at 320px with the text twice as big the card's title stood a word a line beside its icon ("kompiuter\|yje?"): the icon goes into the line |
| Try it | findings 1 and 5 (1 not quite) | 8 | 9 | while the learner types, the window lower and then back as it was left **Show me a hint** half under Back / Next (40 of 2076 checks at 320 to 412px; laptops none): it moves down whole; the check runs at 320 to 412px and on the 1024 and 1366 laptops; no hidden part took a tap anywhere; with the text twice as big at 320px the step's title broke words inside ("Nukopijuokit\|e", "Išsisaugokit\|e"): it comes close to the text's size |
| Check yourself | – | 9 | 9 | nothing to fix |
| End of a lesson | – | 8.5 | 9 | the same header |
| My progress, the card, saving with a code | – | 8.5 | 9 | the same header |
| Practise | – | 8.5 | 9 | the same header |
| Stuck? sheet, footer | – | 9 | 9 | nothing to fix |
| Legal pages | – | 8.5 | 9 | the same header |
| Not found | – | 8.5 | 9 | the same header |

<img src="review/look-r6-overview.webp" alt="Before with a grey frame, after with an amber one. A Try it at 412 by 839 pixels after a press, the window lower and back while typing: before Show me a hint is cut in two by Back and Next, after it waits whole under them. With the text twice as big at 320 by 568: home, before the site's name on two lines and the three tabs one under another fill the screen, after the name on one line, two tabs and one, and the title on the first screen; a step with the Open key, before seven stones on two rows, after one row and the key whole; Try it under the come-back card in lesson 10, before Nukopijuokit and e on two lines and the card's title a word a line, after the title's words whole; My progress, before only the header and the title, after the header in two rows and the Continue key on the first screen." width="800">

Per page group, before and after: [the site's pages](review/look-r6-site.webp) (the header with the
text twice as big at 320 × 568), [steps and Try it](review/look-r6-steps.webp) (the hint key at 320
and 412px, the stones, titles and the come-back card with the text twice as big).

Decided in this round (taste calls, sources):
- The header on a small phone with the text twice as big keeps its three tabs in sight, two and
  one, rather than behind a "Menu" key: hidden navigation is found and used less
  ([NN/g, hidden navigation](https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/)).
- The sides keep at least 20px, not a whole `1rem`: margins hold the content off the edge and do not
  need to grow with the text, as an app's layout margins stay put at any text size
  ([Apple HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout),
  [WCAG 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html): the room goes to
  the words).
- The path of stones keeps one row at about its usual size rather than growing onto two rows: it
  is a picture of the path ("Step 3 of 8" says it in words), and on two rows it read as two paths;
  titles come close to the text's size, as in round 5
  ([Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography)).

Next round should look at: on a phone, a Try it step with the come-back card (lessons 4, 6, 10 and
12) shows the card first and only the empty dashed top of the practice's frame above Back / Next
until **Got it** (decided earlier, see Try it above; the card after the practice would put the
practice first, as "Start here" does); with the text twice as big on a 1280 × 800 laptop an after-Open step's picture
shrinks to a strip about 40px tall above the keys; with the text twice as big on the 1024 and 1366
laptops the first target of 03.2, 04.4 and 06.1 waits whole under the keys (decided); the card's
title at 320px with the text twice as big takes four lines; "Pasipraktikuokite" is longer than any
line there and still breaks (as "Nufotografuokite", accepted in round 5).

## Library candidates (reusable patterns from this project)

- **Atkinson Hyperlegible Next** (Braille Institute, OFL-1.1, `@fontsource-variable/atkinson-hyperlegible-next` 5.3.1,
  https://www.brailleinstitute.org/freefont/): the typeface for low-vision readers and first-time users.
- **Lucide names** for the vocabulary: `zoom-in`, `zoom-out`, `printer`, `rotate-ccw`, `lightbulb`, `footprints`,
  `languages`, `clipboard-list`, `hourglass`, `door-open`, `wrench`, `shield-check`.
- **"Keys, marker, stones"** as a pattern set for first-time users of any age (own work, this file).
- **"Short version first"** as a content pattern: 3 to 5 useful lines, then one key to the full steps.
- **"Counter scenes"**: the explain-simply illustration style above (own work, CC BY 4.0 with the
  lesson content): game-piece people, ink outline on the subject, soft line on scenery, colour by
  role, light and dark in one SVG; with its 29 drawings in `public/media/shared/explain/`.
- **"Explain it simply"** as a content pattern: one plain key, one wordless drawing, 2 to 4 lines
  of everyday comparison, closed until asked for.
- **Diagram kit** (own work, `src/lib/diagram.ts`): six wordless layouts (flow, compare,
  before-after, what-goes-where, layers, cycle) from a few lines of data, Lucide icons on cards at
  the illustration's ink weight, game-piece people, tick and cross badges, light and dark, built up
  once in reading order when shown. A candidate for any "explain it" panel.
- **The picture rubric** above (seven points, 0 to 2, judged at phone size in both themes).
- **Lucide name** for the vocabulary: `shapes` (explain simply).
