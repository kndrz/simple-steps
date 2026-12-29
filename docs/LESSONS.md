# Lessons: from an idea to a live page

Every lesson has one shape, **[See, Do, Your own, Test](#see-do-your-own-test)**: the learner sees
it done once, does the same, then does it with something of their own, and answers 2 or 3
questions. `npm run new-lesson` writes that shape for you.

A lesson is one folder with one Markdown file. It moves through three states, and only the last
one is on the public site.

<img src="screenshots/architecture-flow.png" alt="How a lesson and a country site go live: draft, check, review, published, gate and deploy, live; and fork, new language, setup, gate, push." width="800">

```mermaid
flowchart LR
  I([Idea<br/>issue: Lesson idea]) --> D
  D["<b>draft</b><br/>npm run new-lesson<br/>write steps, capture pictures"] -->|npm run lessons:check<br/>no errors left| R
  R["<b>review</b><br/>pull request<br/>native speaker + maintainer"] -->|approved| P
  P["<b>published</b><br/>merge to main"] -->|gate green| L([Live<br/>Deploy workflow])
  R -->|changes asked| D
```

| Status | Where it shows | Who moves it on |
|---|---|---|
| `draft` | `npm run dev` only, with a striped **Not published yet** band | the author, when `lessons:check` shows no errors |
| `review` | the same; and preview builds (`SHOW_DRAFTS=true npm run build`) for reviewers. On the public site: only its **short version**, with the note "the step-by-step version is still being written" | a maintainer, after a native speaker read it and no "picture coming" card is left |
| `published` | the public site, after merge + gate + deploy | nobody: it is live |

A draft or review **translation** never hides a lesson: learners of that language see the
published default-language version (with a "not translated yet" note) until the translation is
published. The short version of a lesson in review is shown only while **no** language has that
lesson published, so the lessons list stays whole while steps and pictures are being finished.

Two more lines in the front matter decide whether the steps are shown:

| Line | Meaning |
|---|---|
| `draft: true` | The steps are not written yet: only the short version is shown, everywhere. |
| `needs: emailCodeLogin` | The steps need a part of the site that a deployment can switch off (`site.config.yaml` › `features`). While it is off, only the short version is shown. Lesson 2 (logging in on this website) has it. |

And one line is for facts that go stale:

| Line | Meaning |
|---|---|
| `unverified: the sign-up words come from a help page` | The words of the lesson are not yet read off the real screen (nobody could sign up, the buttons come from a help page). Its steps go live only where `site.config.yaml` has `allowUnverified:` set to the site's own url (or `true`); then its first page says "Not yet checked on a real screen". Elsewhere (a new site starts with `false`, and a config copied to another address counts as `false`) the site shows only its short version, and `lessons:check` lists it as a hint. Drop the line once somebody has checked every name in bold on the real screen. |
| `reviewed: 2026-12-14` | The day somebody last checked the lesson against the real thing. For lessons about other companies' apps (their menus, free plans, age rules, privacy switches change every few months); leave it out elsewhere. Missing in such a lesson, or over 6 months old: `lessons:check` gives a hint ([Keeping facts fresh](#keeping-facts-fresh)). |

## See, Do, Your own, Test

Every new or rewritten lesson has this one shape. Lesson 12 is the model to copy (lessons 16 and 25
too; lesson 5 left the shape on purpose: it is the first task "Start here" opens, a practice before anything to read, [decision 013](decisions/DECISIONS.md#013-say-what-the-site-is-before-the-first-task)), and `npm run new-lesson` writes it for you ([start](#1-start-npm-run-new-lesson)).

1. **See** it done once, with real words in the page, never a grey drawing:
   - `example:` a chat (`got:` what was received, `turns:` with `me:` and `ai:`, and `app:`), a
     message or ad alone (`got:` with its two or three give-away spots in **bold**: drawn marked),
     or a phone call (`call:` lines of `them:` and `me:`);
   - or `compare:` two or three things side by side, each with `why:` and `good:` true or false
     (passwords, search results, requests).
   One of `example:`, `compare:` or a picture per step. A step for some devices only (`only:`) shows
   that device's screen in a picture of its own and may keep its `example:` next to it (lesson 25:
   the message to copy, and how each device copies it).
2. **Do** the same, with the Do block, the same on every Do step:
   `prompt:` (box + **1. Copy**), `open:` (**2. Open „ChatGPT“**, named by `{name:}`), `there:` (3. what
   to do there, in one line: "Hold a finger in the box, press **Paste**, then the arrow."), and the
   player adds 4. the way back and the cookie line. The step's text is at most one short line.
   For practising paste on the page itself, `field:` puts a real box to paste into; `fieldText:`
   puts words in it already, for a step that has the learner fix them (lesson 23). `proof: true`
   puts a box that shows the learner's own screenshot (picked from the phone's photos or pasted on a
   computer): the proof that it worked, shown in the browser only, never sent (lesson 31).
3. **Your own** case: one case, one short preparation line, then the Do block. No second or third
   case ("no message? call?"): the rest waits in **Stuck?**.
4. **Test**: `check:` in practice.yaml, 2 or 3 questions that each give a new example to judge, never
   "which button did the lesson name". Every answer has its why. No answer gives itself away: the
   right one is not much longer than the wrong ones, nor the only one with a key in **bold** (a hint
   of `lessons:check`); the page mixes the order itself. The last step's key opens the test,
   the lesson's last stone in the player's frame ("Press an answer.", **Back** to the last step);
   the test's one key, **Finish the lesson**, ends it, amber once every question has an answer
   opened. No `own:` on the done page.

One key on every step: **Continue** (the last: **Finish**). The amber walks the Do block: Copy,
then Open, then Continue. The first screen of a 360 x 640 phone shows the action: the text, the
copy box and the Open key above the bottom bar.

3 to 5 steps, about 5 minutes, about 40 words a step, one action a step. Words and pictures for
the learner's own device only (`only:`). Rare cases (no message, another device, a computer's
keys) go in "Stuck?", never in the step's text. The cookie window of a site in
`meta.cookieWindows` is named by the Open key itself; the step need not. "Stuck?" on every step
holds the step's tip first, then the same move: a screenshot, the AI app of `site.config.yaml ›
askAi` with the screenshot added, then a ready question that names the lesson and the step
(`help.askText`; `help.askTextRead` on a step to read), pasted and sent. The picture goes in before
the question is copied on a computer, whose screenshot keys put it on the clipboard. A phone (an
iPad too) copies the question first, before the AI app opens, so the learner need not come back
from the app for it; without JavaScript the sheet shows the computer's order, which works on either.

A step whose screen holds a secret (a password, a PIN, a code to confirm with, a bank, a card) says
`sensitive: true` (or the whole lesson does; a step of such a lesson may say `false`). "Stuck?"
then has no screenshot and no AI app: a line says why, and it offers a person the learner trusts.
`lessons:check` (rule `sensitive`) stops a step to do that names a secret (`meta.secretWords`)
without either. On a step done in another app (`away: true`, no site's tab open) "Stuck?" shows
"How to come back to this lesson", the way from an app, then the lesson's tab.

**Three rules for authors** (live review 2026-12-24; `lessons:check` hints where a machine can tell):

1. **Line 3 at most 90 characters as read** (rule `there`): three lines on a phone. Where a device's
   way differs (a computer has no finger to hold, an iPhone's menu is not Android's), that device
   gets its own step (`only:`), as lessons 12 and 26 do.
2. **A Do step is a one-line title, one line of text, the question to copy and line 3.** The text
   holds at most 100 characters before Copy, the Open key or the box (rule `do-step`), so the Do
   block stands on the first screen of a 360 × 640 phone, and after Copy the Open key, line 3 and
   line 4 come into sight: `tests/e2e/fold.spec.ts` proves both on every such step.
3. **No `own:`, 3 to 5 steps on a device's way, the Test last** (rule `pattern`, below). A step that
   needs a screenshot declares the detour to the lesson that teaches it (`detour:`): which step
   needs one is the author's call, so no rule checks it.

Words: **ekrano kopija** (screenshot) everywhere, never "ekrano nuotrauka" or "nufotografuokite
ekraną" (Android says „Ekrano kopija“; lessons 26, 28 and 31 use it); one Mac shortcut, Control, Shift, Cmd and 3 (to the clipboard, ready to paste); name apps as people know them („Smart-ID“, not „programėlė telefone“).

**What `lessons:check` holds a lesson to** (rule `pattern`, hints for now): 3 to 5 steps as a
learner walks them (a step written once per device counts once); about 40 words of instruction a
step (its text and `there:`; the example, the copy box, the tip and the warning do not count); at
most one question in a step's text that opens a case of its own ("No message? …"); no
`practiceFirst`; no Try it but the `ask-ai` practice (lesson 26); no `own:`; 2 or 3 questions in
the Test. Where a language's `meta.patternStrict` is `"true"` they are errors
([TRANSLATING.md](TRANSLATING.md#the-sites-own-words)); every language has `"false"` until the
lessons being rewritten are in.

**Old format, removed after the batches.** The recipes' step shapes, Try it first
(`practiceFirst`), Try it screens other than `ask-ai`, and a task on the done page (`own:`) are how
lessons were written before. The lessons still being rewritten (the batches) use them, so the
sections about them stay below, marked. A new lesson uses none of them.

## The four layers

A lesson is good by construction, not by everybody remembering every rule. Each step says what it
asks of the learner ([its kind](#step-kinds)), each lesson follows one shape
([See, Do, Your own, Test](#see-do-your-own-test)), and four layers check it before it is published:

| Layer | Who | What it catches | In the gate? |
|---|---|---|---|
| **A. Machine rules** | `npm run lessons:check`, `npm run i18n:status -- --strict` | Kinds and what each demands (a `do` step's picture marks the spot), the lesson pattern and the recipe's shape (hints), sentence length, alt text, the same structure in every language, stale facts; country facts left as the template's or copied, quotation marks of the language, screenshots copied from the source language, words not read off a real screen (`unverified:`), Try it targets not on view, steps that drifted between languages, drawings that label none of their controls, a real website not opened with the Open key (in a step, the short version, a tip or a page; a link passes), a translation without its source | yes (errors); hints are listed |
| **B. A reader** | a maintainer, a native speaker, or an AI assistant with [the review prompt](../scripts/lesson-review-prompt.md) | Can a beginner tell from the picture and the words where to look and what to press? Every "press X" names X as the screen shows it. Plain words, adult tone, one idea per step ([the rubric](review/LESSON-RUBRIC.md)) | never: advice |
| **C. The sheet** | `npm run lesson:sheet -- <id>` | Every page of the lesson on a phone, light and dark, with each step's kind and the first screen marked: one look shows a tick in the wrong place, a picture below the fold | no: attached to the pull request |
| **D. Real people** | five beginners, now and then ([USER-TESTING.md](USER-TESTING.md)) | Where they really get stuck. Their notes become new rules in A or B, so a mistake is fixed for every lesson after it | no |

### Definition of done

A lesson moves to `status: published` when:

- [ ] It follows [See, Do, Your own, Test](#see-do-your-own-test) and every step has its kind;
  `npm run lessons:check -- --lesson <id>` shows no errors (and a new lesson no `pattern` hint),
  and each hint is fixed or explained in the pull request.
- [ ] Every `do` step's picture shows the real screen with the spot marked; every `spot` step's
  picture numbers its signs.
- [ ] The sheet (`npm run lesson:sheet -- <id> --lang <code> --build`) is attached to the pull
  request, for every language, and nobody found a tick, a picture or a practice screen in the wrong
  place on it.
- [ ] A reader went through [the rubric](review/LESSON-RUBRIC.md) (a person, or an AI assistant
  with the review prompt); its FAIL lines are fixed or answered in the pull request.
- [ ] It ends with two or three Check yourself questions, a reason on every answer
  ([Try it and Check yourself](#try-it-and-check-yourself), rubric point 13).
- [ ] A native speaker read it aloud ([review](#4-review-pull-request)), and the
  [translation-ready checklist](#translation-ready-checklist) holds.
- [ ] A lesson about another company's app has `reviewed:` and its sources.

## 1. Start: `npm run new-lesson`

```bash
npm run new-lesson -- --lang lt --slug send-a-photo --title "Nusiųskite nuotrauką"
```

It writes a lesson in [the pattern](#see-do-your-own-test), lesson 12's shape, with a TODO in every
line to write:

```
content/lt/lessons/13-send-a-photo/index.md       See (an example chat), Do and Your own (each with the Do block)
content/lt/lessons/13-send-a-photo/practice.yaml  the Test: three questions (keep two or three), a why on every answer
public/media/lt/13-send-a-photo/                  its pictures, clips, captions
```

A fresh lesson gets no `pattern` hint. The comments in the file say what each line is for and what
can stand instead: a message, a call or `compare:` for the example; `field:` or `proof: true` on the
page itself; `away: true` for another app. `--steps 4` or `5` adds one or two more actions in the
same place between Do and Your own (lesson 5's "Write: Shorter"). `recipe:` starts as `how-to`, a
label: change it in the file (`stay-safe` for a danger).

The number is the next free one across every language: a lesson keeps the **same id in every
language** (`13-send-a-photo`), only the text inside changes. From the hundredth lesson on the
number has three digits (`100-…`, up to `9999-…`); the first hundred keep their two, so no address
of an older lesson changes. No two lessons share a number: the printed progress card names a
lesson by it.

## 2. Write

Open `index.md`. The front matter holds everything (see `src/lib/schema.ts` for every field):

```yaml
id: 13-send-a-photo        # = folder name, same in every language
status: draft              # draft | review | published
order: 13                  # place among lessons of the same level; one lesson per number in a language (npm run lessons:orders)
group: talk                # the topic: an id from content/<lang>/groups.yaml
reviewed: 2026-12-14       # optional: the day the facts were last checked (lessons about other companies' apps)
title: Send a photo
summary: You send a photo from your phone to someone else.
minutes: 10
recipe: how-to             # a label: how-to, stay-safe, understand or app-tour (the shape is See, Do, Your own, Test)
level: everyday            # how far along: an id from content/<lang>/levels.yaml
ai-stage: ask              # optional, lessons that use AI: understand, ask, check, create or delegate
teaches: [send-photo]      # skills a learner has afterwards (ids from content/skills.yaml)
# skills: {send-photo: Send a photo}  # only a skill no lesson teaches yet: its name in this language
uses: [email-address]      # optional: skills it builds on ("Good to know first")
platforms: [android, iphone] # optional: only for these devices; left out = any device
replaces: [47-photo-by-mail] # optional: lessons folded into this one; their old addresses lead here
short:                     # the short version, 3 to 5 lines, useful on its own
  - Open **Photos**, choose the picture, press **Share**.
  - Pick the app and the person, then press **Send**.
  - Check the name before you send. A sent photo cannot be taken back.
steps:
  - title: Open the photos
    kind: do                                 # do, read or spot: what the step asks of the learner
    text: |
      Press **Photos** on the home screen.
    image:
      src: media/en/13-send-a-photo/1.webp
      alt: The phone's home screen. The Photos app is circled in yellow.
      marked: [Photos]                       # what the marks are on, in the text's bold words
    tip: You can't break anything.          # optional
    warning: Never send a photo of your ID.  # optional
```

`explain:` (optional, on the lesson and on any step) adds the "Explain it simply" key:
[Explain it simply](#explain-it-simply). Level, topic, skills and devices:
[Levels, tracks and skills](#levels-tracks-and-skills). A step for some devices only has
`only: [iphone]`: [One lesson, several devices](#one-lesson-several-devices). `replaces:`:
[Two lessons that teach the same thing](#two-lessons-that-teach-the-same-thing).

- **A step picture shows exactly what the learner does on that step**: the real web address, the
  real page, the real button or icon, the spot marked. Could a beginner tell from the picture alone
  where to look and what to press? If not, it is the wrong picture
  ([the rule](CAPTURE.md#what-a-step-picture-shows)).
- **Pictures and clips:** `npm run capture` makes them from real pages ([CAPTURE.md](CAPTURE.md)).
  Other companies' screenshots go in `public/third-party/<lang>/<id>/` with a `.license` file and
  a `credit:` line. Size budget: pictures ≤ 120 KB, clips ≤ 2 MB per 30 s.
- **A step with no screen a script can reach** (an idea, a screen behind an account, a site that
  turns scripts away, a code sent to a phone) shows a drawing shared by every language:
  `src: media/shared/claude/open.svg` ([the list and the rules](CAPTURE.md#drawings-without-words)).
  A drawing of one app's screen carries the real address and the app's name, and follows where its
  buttons really sit. No test account is needed, so such a lesson can be published at once.
- **Several things to press in one picture** get numbers, and the step text carries the same
  numbers: "Press your name (1), then **Settings** (2)" ([numbers in pictures](#numbers-in-pictures)).
- **Videos** need `captions:` (WebVTT) and a `poster:`.
- **Links to other lessons or pages:** `[the passwords lesson](lesson:03-passwords)`,
  `[step 3](lesson:03-passwords/3)`, `[privacy](page:privacy)`. Never `/lessons/…` or `/en/lessons/…`:
  that breaks in forks and other languages. A step that sends the learner to one of the site's own
  screens while they still need the lesson opens it in a new tab: `[**My progress**](tab:progress)`
  (`SITE_SCREENS` in src/lib/links.ts), so the lesson keeps its own tab, as with an Open key.
  When a key there opens another of the site's pages in that tab, the step after it says the
  tab's new title, `inTab: Save my progress`, so the way-back lines name the tab the learner sees
  (lesson 2 step 4). The same goes for another site's tab: an Open key to a search page from which
  the learner opens the real page says that page's name on the first step there, `inTab: clinic`
  (en lesson 32 step 3), not "the Google tab"; short, like `name:`, so the line under the title fits. Don't link to another lesson (`lesson:`) in the middle of a task: the link
  replaces the lesson's tab; name the lesson in words instead, “Create an email address” (rule
  `link-mid-task`: from the first step that sends the learner out to each device's last step).
  Nothing is locked, so a step never leaves its "how" to another lesson ("open Notepad, as in the
  lesson about typing"): say the presses in a few words ("press Start, type Notepad, then Enter").
- **Placeholders** from the config: `{{site.name}}`, `{{operator.email}}` … ([TRANSLATING.md](TRANSLATING.md#placeholders)).
- **Plain language:** one action per step, sentences under ~20 words, the button word in **bold**
  exactly as on screen ([TRANSLATING.md](TRANSLATING.md#writing-for-beginners-of-any-age)).
- **Say where a browser control is only where it is true.** "The address bar at the top" is wrong
  on a phone that shows it at the bottom, "the back arrow at the top left" in another browser. In
  a step for every device (and in the short version, and the tasks of a Try it), say what it looks
  like or point at the picture: "Press the address bar in the picture below". A step for one device
  (`only:`) and a lesson for computers only may say the place (`lessons:check` rule `position`, a
  hint; each language's place words and control words are in `locales/<lang>.json` › `meta`:
  `positionWords`, `controlWords`, a `*` ends a stem, a word in `**…**` counts only in bold).
  It stays a warning in a published lesson on purpose: it matches words, not meaning, and "at the
  top" beside "tab" may well be a website's own tab or menu, which only a person can tell apart.
- **Every "press X" names X as the screen shows it**, read off a real screen: "press **Log in**",
  never "press the link that lets you carry on". Words nobody could read off a screen (a sign-up
  nobody went through) make the lesson `unverified:`. A drawing that shows several of the named
  controls numbers them, and the text puts each number after its name: "**Settings** (2)"
  (rubric point 1 and 4; `lessons:check` rule `label`, an error in a published lesson).
- **The picture marks the control the text names, and says so** (rule `mark-on`, review
  2026-12-20 finding 6: "press **2-Step Verification**" beside a drawing of a password and a
  phone). A `do` step whose text names a control in bold has a picture with a mark (a screenshot:
  its marks in `capture/picture-marks.json`; a drawing: the amber marker) and, beside `alt:`,
  `marked:` with the bold words of the controls the marks are on: `marked: [Photos]`. Look at the
  picture, not the text, to fill it in. Every word in `marked:` must be a bold name of the text, or
  the words the text gives an icon without a word ("the button with sound waves": `marked: [sound
  waves]`), so a picture that marks another control, or a text that renames it, fails the check.
  Not counted: the step's own **Open …** key, a cookie window's keys (`meta.cookieWindows`), the
  clip player's own keys on a step with a clip (**Play**), words to type (a sentence, or over five
  words). A step with device versions (`only:`) says it on each version. An error in a published
  lesson.
- **Every control the text names is marked, or says why not** (rule `mark-on`, review of round 3:
  lesson 17 step 5 marked only the plus sign, and **Photos** and **Upload files** went unshown).
  A control the picture cannot show goes in `unmarked:` beside `marked:`, with the reason, and the
  check holds the reason: `earlier` (pressed before the screen the picture shows: the text names it
  before every marked control), `later` (on a screen after it: named after every marked control),
  `device` (another device's route, in a paragraph that says which: "On a computer: **Add
  photos**", `meta.computerWords`, `meta.phoneWords` or a device name), `shown` (on a screenshot,
  not ringed: a field filled in as the text says; never on a drawing, which has no words to find).
  A control named between two marked ones is on the picture, so it is marked. `unmarked: {Next: later, Add photos: device}`.
  A screenshot that `capture/picture-marks.json` does not list at all (new or changed since `npm
  run marks`) fails too: run `npm run marks`, then look at what it found.
- **A switch to switch off is drawn on** (rule `switch-state`): a step, to do or to read, whose
  text switches something off (`meta.offWords`: "switch off", "untick", "išjunk*") shows the switch as the
  learner finds it, still on, with the ring on it. A drawing whose ringed switch is off fails
  ([CAPTURE.md](CAPTURE.md#drawings-without-words)).

### Simple first

The owner, 2026-12-21, on a step that had learners cover their name and numbers with slips of
paper before a photo: "Its like easy lessons, not hyper paranoid doomsday scenario conspiracy
theorist hand workshop. Re-review all information for lessons, they need to be simple, quick, good
easy results." So every lesson:

- **Gets a good result quickly.** Every step, sentence, tip and warning earns its place: the
  learner needs it to get the result. Read it as a 45 to 55-year-old who wants it done; what they
  would skip goes.
- **Safety only where an action is truly risky**, as one calm line (never tell anyone the SMS code;
  "There is no need to send AI your passwords or card PINs"). Where a whole letter, document or
  message goes to AI, one calm sentence in sight in that step's text says to send only what is
  needed ("Share only the lines you need, without names, addresses or account numbers.": lessons 6,
  10 and 11). Never a step of its own, never a ritual repeated on every screen. Scams, codes and
  passwords are taught in the Stay-safe lessons (track `safe`, recipe `stay-safe`).
- **No busywork.** No paper to cut or write on, no copies to clean, no made-up letters to
  prepare, no checks "just in case". If a step only makes the learner feel watched, it goes.

`lessons:check` rule `one-warning` (an error): outside the Stay-safe lessons a learner meets at most
one `warning:` per lesson (counted per device). The reviewers' rubric asks the same question for
everything else ([LESSON-RUBRIC.md](review/LESSON-RUBRIC.md), point 12).

### Less to read

A step shows one action. In sight on the page: its title, its picture, its text, its Open key, its
warning and "I did it, next". The tip, both ways between the tabs and "If you opened another app"
wait folded under one key, "Help: tabs and tip" ([DESIGN.md](DESIGN.md#screens), decision
[008](decisions/DECISIONS.md#008-less-reading-a-clear-win)). So:

- **The text says the one action**, where first, then what to press or type. What the picture
  shows needs no words; a reason, an aside or "if it looks different" goes into the `tip:`.
- **`warning:` only where the step can cost something** (money, an account, a code given away):
  it stays in sight on every phone.
- **A cut leaves the rest readable.** After cutting a sentence, read the next one again: an "it"
  that could point at two things names the thing again. A button the learner must not press
  ("Download the app") is named in quotes, not in bold: bold means "press this". An icon with no
  word on it is named by its look ("the microphone", "the square"); the word of its tooltip may
  follow in the tip (review round clear-r2).
- **A budget in letters, per language** (`lessons:check` rule `text-budget`): a step's text and
  warning together may hold `meta.textBudget` letters of `locales/<lang>.json` (Lithuanian 240,
  English 220: the middle step of each language on 2026-12-18; letters, because languages differ
  in words). Over it is a hint while the Clarity loop trims the lessons to it; once the count is
  zero, `meta.textBudgetStrict: "true"` makes it an error, and the build refuses a published
  lesson over it.

### Numbers in pictures

A number on a picture tells the learner "this one first, then that one". It only helps when the
text says which is which, so every number on a picture is in the step text and every "(n)" of
the text is on the picture (`lessons:check` rule `numbers`, an error in a published lesson):

- Write the number right after the thing it marks: "In the field **First name** (1), type your
  first name", "Write your question (1). Press the arrow (2)". A group works too: "(1, 2)".
- A step that lists the numbered things may be a numbered list instead: "1. They hurry you."
- The numbers run 1, 2, 3 in the order the learner presses, with none left out: a picture marked
  1 and 3 makes the learner look for a 2, and one that starts at 3 sends them to the wrong place.
- A drawing's numbers are the ones in yellow badges; a number in a white circle is part of the
  drawing (the numbered lines of a recipe). A screenshot's numbers are written by the capture tool
  to `capture/picture-numbers.json`; a picture made by hand gets its line there by hand.

### Step kinds

Every step says what it asks of the learner, with `kind:`. The kind decides what the page shows and
what `lessons:check` demands, so nobody has to remember a rule per step.

| `kind:` | The step | The page shows | `lessons:check` demands |
|---|---|---|---|
| `do` | The learner acts **now**, on their phone, computer or paper: press, type, open, write down, call | the **I did it** tick | a picture or clip (or the [Try it](#try-it-and-check-yourself) screen); a drawing must mark the spot (ring, arrow, number, tick or cross) |
| `read` | An idea, a fact, or advice for later ("if this happens, do that") | no tick, only **Next** | at most 100 words with its tip and warning (hint); one idea |
| `spot` | An example to recognise: a scam message, a fake app, an ad among results | no tick | a picture whose drawing marks each sign, with numbers when there are several, and the text uses the same numbers |

- **Ask: does the learner do something on this screen, now?** Yes: `do`. "If a bank calls, end the
  call" is advice for later: `read`. "This message is fake, see the three signs" is `spot`.
- **One key, Toliau.** Every step ends with the same key, **Continue** (the last: **Finish**). Leaving a
  step with it counts the step as done; there is no tick and no skip.
- **Speak to this learner only.** Words and pictures are for the learner's own device (`only:`).
  A learner with nothing to do here (no message, no photo, no microphone) is not given a line of
  their own: the step's example stands in, and the rest waits in **Stuck?**.
- **A phone's first screen** holds the title, the top of the picture and the first line of the
  text (the picture shrinks to make room, [DESIGN.md](DESIGN.md#screens)): a long title or a long
  first sentence costs picture, so keep both short.
- **A Try it screen sits on a `do` step**: practising is doing ([Try it](#try-it-and-check-yourself)).
- **A `do` step with nothing to press on screen** (write in a notebook, cover a line on a letter)
  still marks the spot in its drawing: the notebook's lines, the strip of paper. `data-mark="none"`
  is for drawings of `read` steps only.
- **A `do` step that acts on its own `example:`** (take a screenshot of the shop page in it, lesson 28)
  says `away: none`: the example on the page is where to act, so it needs no picture.
- **Kinds are ids**, the same in every language: a translator never changes them
  (`lessons:check`, rule `structure`).
- A branch or fork from before kinds (with `confirm: false` lines): run `npm run migrate -- step-kinds`
  once ([FORKING.md](FORKING.md#upgrading-a-fork-from-before-step-kinds)).

### Doing it on the same device

Most lessons send the learner to another website or app, and many learners read the lesson on the
phone they do it on. Typed into the lesson's own address bar, **gmail.com** takes the lesson away,
and the learner has to find the way back. So **a learner never leaves the lesson tab: real sites
open with the Open button; addresses are practised in Try it.**

- **A real website: `open:`.** The step to do that sends the learner to a website says so in its
  data, and the player shows a big key under the title, "Open gmail.com", that opens the site in a
  new tab (`target="_blank" rel="noopener"`); the lesson keeps its own tab.

  ```yaml
  - title: Open Gmail
    kind: do
    open: https://gmail.com                 # the key says "Open gmail.com"
    text: Press **Open gmail.com**: Google's sign-in page opens in a new tab.
  ```

  `open: {url: https://lt.wikipedia.org, label: wikipedia.org}` shows another address on the key;
  `name: Google` is the site's name as its tab shows it, for the steps after the key (below).
  `site: doctorBooking` names one of the country's own websites (`countrySites:` in
  `site.config.yaml`): where the site has it, the build opens that website, with its address and
  name, in place of `url` (the general one, a search engine), and the text says its name with
  `{{countrySites.doctorBooking.name}}` inside `{{#if countrySites.doctorBooking.url}}…{{else}}…{{/if}}`
  (lesson 32). The lesson file and `lessons:check` keep the general site.
  The key's words are a UI string with the address in it (`open.button` in `locales/<lang>.json`,
  "Open {address}"), so a fork's language gets them without touching a lesson; the step's text
  names the key in bold, as the screen shows it, and says the site opens in a new tab. Under the
  key stands the one way back (below). Until it is pressed the key is the amber one and the
  step's "I did it, next" waits as a plain key ([DESIGN.md](DESIGN.md#three-ideas-that-carry-the-design), the marker).
- **The short version has its own key: `open:` on the lesson.** Someone may read only the short
  version (a lesson marked `unverified:` shows nothing else on most sites). A lesson whose short
  version sends the learner to its main website has `open:` next to `short:`, the same field as a
  step's: the same key and way back stand under the short version, and a line of it names the key
  in bold. "Paste it into AI" counts: lessons 5 to 12 each open chatgpt.com from the short version.

  ```yaml
  short:
    - ChatGPT is an AI app from the company OpenAI. Asking by typing is free. Press **Open chatgpt.com** below.
    - …
  open: https://chatgpt.com
  ```
- **Every outside link opens in a new tab**, with no work per link: the Markdown renderer marks each
  `https://` link in a lesson's or a page's text `target="_blank" rel="noopener"`, adds the key's
  small new-tab icon and, for screen readers, "(opens in a new tab)" (`open.newTab` in
  `locales/<lang>.json`). So a tip that sends the learner to a page links to it:
  `open [claude.ai/recents](https://claude.ai/recents)`. `check:dist` fails on any built page with
  a link to another website that stays in the tab. **A link, or an Open key's `label:`, that names a
  site opens that site**, whole or without its first part (wikipedia.org for lt.wikipedia.org): words
  that name one address over a link to another are how a scam works (rules `link`, `open`).
- **Typing an address is practised only in Try it**, on the look-alike browser
  ([Try it](#try-it-and-check-yourself)). The same step then has `open:` for the real visit, and the
  end text of the Try it hands over to the key ("Now do it for real: press **Open chatgpt.com**"):
  once the practice is finished the key moves into the "Practice finished" box, in sight above
  Back / Next, with the focus. A tip never sends the learner to type an address either: "next time,
  press **Open gmail.com** in [step 1](lesson:01-email/1)", or a bookmark, or the app. What to type
  is asked by the practice on its screen, never by the Try it step's own text ("First finish the
  practice", then the key), and a step to read describes the address bar without asking for typing
  ("What you look for goes in the address bar"): rule `open` (review round clear-r2).
- **The first visit.** A stranger to a site sees more than its regulars: Google, signed out in the
  EU, first covers its page with a window about cookies („Prieš pereinant į „Google““, "Before you
  continue to Google"). The Open key to such a site names the window's key itself ("A window about
  cookies? Press **Reject all**"; the sites and their keys are `meta.cookieWindows` of
  `locales/<lang>.json`), so the step need not. A regular sees something else again: a phone
  already signed in to Google opens the inbox at **Open gmail.com**, an account page
  (myaccount.google.com) asks for the password first; such rare cases go in **Stuck?**. A sign-up
  step says, in sight, where its code or link arrives (the mailbox, a text message) before the next
  thing to type.
- **Another app** (the email app, WhatsApp, the phone's camera, a texted code): `away: true` on the
  step. The player shows a card once, on the first step of a lesson that sends the learner out:
  "Keep this lesson open: do it in a new tab or in the app, then come back here"
  ([DESIGN.md](DESIGN.md#screens)); on a Try it step it follows the practice, before the step's
  words. A lesson whose first step out has `open:` gets no card: the key
  and its way back say it. A code sent by text message or shown in a notice is read in the notice
  at the top of the screen, without opening it ("On this phone, read the code in the notice at the
  top of the screen, without opening it"): the lesson stays in front. Such a step, done on the
  site with a notice from another app, says `away: notice` (below).
- **On a phone, in a lesson for every device** (the Phone app: save a number): `onPhone: true` next
  to `away: true`. Read on a computer, the step opens with "Do this on your phone." (the come-back
  card says to leave the lesson open) and no line about a computer's programs follows. A lesson for phones only
  (`platforms`) needs none: every step is on the phone.
- **A code to scan, read on a computer** (lesson 44, scan a QR code): `practiceCode: true` on a step
  done on a phone. On a computer, after the step's words, the player shows a real QR code that opens
  the lesson's next step on this site (`url` of `site.config.yaml`), with "Or practise here: point
  your phone's camera at this code." A phone never sees it. A fork gets a code for its own domain.
- **On paper or by hand** (make up a password, cover a line of a letter, clean a label, write
  notes, check a number in a catalogue): `away: none`. The learner stays with the lesson, so no
  card and no line about tabs or apps, whatever the step's drawing shows; after an Open key the
  site's part goes on past it, like a step to read. Without it a `do` step with a drawing counts
  as "another app" (the card stood on "make up a password", review round clear-r1). A drawing that
  shows no screen says so itself, `<svg … data-screen="none">` ([CAPTURE.md](CAPTURE.md#drawings-without-words)),
  and a step that shows one without `away: none` is an error (rule `come-back`).
- **In the browser's own menu or settings** (switch off the browser's AI, find its extensions):
  `away: browser`. Any tab opens them, this lesson's too, so the step is not "in the Wikipedia
  tab" that an earlier Open key opened: no card and no line about tabs, and the site's part ends
  there (lesson 21, switch it off).
- **A step only a phone can do** ("hold a finger on the text", "choose the camera") is written for
  the phones (`only:`), with the computer's own version beside it; the computer's keys never stand
  in a phone's step ([One lesson, several devices](#one-lesson-several-devices)).
- **Ctrl on a Mac is Cmd.** Give the Mac its own version of the step (`only: [mac]`) so each
  learner reads their own keys.

**Both ways between the tabs, on every step.** Back is never a way back. On a phone, Back on the
first page of a tab a link opened closes that tab (table below): the lesson shows, but the next
step says "switch to the Google tab", which is gone. After a page or two on the site, Back walks
through those pages and stops. What always works is the browser's tabs key. And the learner reads
each step here, then does it on the site. So every
step that goes on in the tab the Open key opened says first, under its title, both ways for the
learner's device, with the site's name:

| Device | "Switch to the Google tab: …" (`wayBack.site.<device>`) |
|---|---|
| Android (Chrome) | press the square with a number and choose it; come back the same way: choose this lesson |
| iPhone (Safari) | press More (⋯), "All Tabs", and choose it; come back the same way |
| iPhone (Chrome, Firefox, Edge) | press the square with a number at the bottom (`wayBack.site.iphoneOther`) |
| a computer | press its tab at the top of the window; come back: press this lesson's tab |
| no JavaScript | choose it among the browser's tabs; come back the same way |

The site's name is `open:`'s `name:` (as the site's tab shows it: Google's sign-up pages say
"Google"), else the address on the key. The key's step says that name in its title or text
("Google's sign-in page opens"), so the learner knows which tab it is. The Open key's own line
says one way, "Back to this lesson: …" (`wayBack.tab.<device>`): pressing the key is the way there.

A step that involves another app says first what to do, then, after its text, "If you opened
another app: …" (`wayBack.app.<device>`: the app switcher, then the browser). `away: true` is a
step done in another app (that line only); `away: notice` a step done on the site with a notice
from another app, such as a code sent by text message: the site's line under the title, the app's
after the text, for the learner who opened the message anyway. Which steps get which line is found
from the steps' data, not written by hand (`src/lib/come-back.ts` › `wayBackLines`): after the
Open key's step, every `do` step that goes on in that tab gets the site's line; a step with its
own picture of this site (or none: a how-to's Try it screen) or one in the browser's own settings
(`away: browser`) ends the run, and `read` or `spot` steps leave it going. A Try it on a step that
shows the site (an app tour's privacy switch, [decision 009](decisions/DECISIONS.md)) keeps the
line: the practice comes first, then the line moves to the top of the step's text, for the real
task in that tab. The site's line ends
with a link, "Tab gone? Open Google again" (`wayBack.site.reopen`): the Open key's address once
more, in a new tab, for the learner whose tab Back closed (on the shortest phones, 568px, it
follows the step's text, so the picture keeps its room).
So a step done in that tab never says `away: none` (paper, this page or its example): with it the
step gets no site's line and no way back to the tab. After an Open key with `there:` (the learner
works in the site) `lessons:check` stops it (rule `come-back`; lessons 51 and 114 had it). An Open
key without `there:` may send the learner back here (lesson 103 closes the site and presses the
keys on this page), so its next steps may keep `away: none`.
Under the text, **Show me how to switch tabs** opens lesson 0's drawing of both ways on the
learner's device over the step (`wayBack.how.<device>.<n>`, numbered like the drawing): the
lesson's address stays. The page's tab is named after the site and the step first ("Ir aš moku ·
3/8 …", `player.tabTitle`), so it is easy to find among the tabs.

A way back names the exact control and its place, as the screen shows it: "the square with a
number at the top right", "swipe in from the left or right edge", "its tab at the top of the
window"; never "go back" or "switch tabs" alone ([the rubric](review/LESSON-RUBRIC.md), point 8).

**Back on the new tab's first page closes it** (checked 2026-12-17; notes in the project's research):

| Browser | Back on the new tab's first page | `rel="noopener"` |
|---|---|---|
| Chrome on Android | closes the tab; the lesson shows | no change: both ways open the tab as one Back closes ([`TabLaunchTypeUtils.shouldCloseTabOnBackPress`](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/chrome/browser/tab/java/src/org/chromium/chrome/browser/tab/TabLaunchTypeUtils.java), [`TabModelJniBridge.openNewTab`](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/chrome/browser/tabmodel/android/java/src/org/chromium/chrome/browser/tabmodel/TabModelJniBridge.java), [`ChromeTabbedActivity`](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/chrome/android/java/src/org/chromium/chrome/browser/ChromeTabbedActivity.java), [review 2165053002](https://codereview.chromium.org/2165053002)) |
| Safari on an iPhone | "back to close tab": closes it; the lesson shows ([WebKit 221547](https://bugs.webkit.org/show_bug.cgi?id=221547), [221546](https://bugs.webkit.org/show_bug.cgi?id=221546), [Apple forum](https://developer.apple.com/forums/thread/720146)) | none known; WebKit treats every `_blank` link as noopener anyway |
| Firefox on Android | closes the tab ([Bugzilla 1202803](https://bugzilla.mozilla.org/show_bug.cgi?id=1202803)) | not checked |
| Samsung Internet | not verified (no source found; built on Chromium) | not verified |
| a computer | no Back to close: the lesson stays in its tab at the top | |

`noreferrer` adds nothing: the site already sends `Referrer-Policy: no-referrer`. When Back does not
bring the lesson (a browser not in the table, or after a few pages on the site), the tabs key
does: that is why the tabs are the one way back, and no line names Back. Samsung Internet and
the phone opening the site's own app instead (Gmail, ChatGPT) are checked by hand
([USER-TESTING.md](USER-TESTING.md)).

`lessons:check` rule `open` (an error in a published lesson):
- a step to do whose text names a real web address (**gmail.com**; not a made-up `shop.example`)
  without `open:` on it; a link's own address does not count;
- a step that tells the learner to type into the address bar or press it (a sentence with an
  address word and a typing word, from `meta.addressWords` and `meta.typeWords` in
  `locales/<lang>.json`, `*` ends a word stem), except on the Try it step;
- every other text a learner reads (title, summary, short version, introduction, explanations, tips
  and warnings, Check yourself, the end text of Try it, and the pages in `content/<lang>/pages/`):
  a sentence that sends the learner to a real web address as plain words, the address with a
  typing or going word (`meta.typeWords`, `meta.goWords`: "open, go to, visit"), as in "Open
  **chatgpt.com**"; or one that tells them to type into the address bar. Fine: a link (it opens in
  a new tab), the name of a key (**Open chatgpt.com**), an address only named ("the address then
  changes to **copilot.com**"), and the tip of a step with `open:` or the short version of a lesson
  with `open:` (read beside the key: the typing happens in the new tab). Try it's own screen
  (where typing is practised) and alt texts (they describe a screen) are not read;
- `open:` on a step that is not `do`, an address that is not a whole `https://` website, or a text
  that does not name the key (**Open gmail.com**); a lesson's `open:` whose short version does not
  name its key.

`lessons:check` rule `way-back` (an error in a published lesson): a `do` step after an Open key
whose place the steps' data cannot tell, so no way back can be derived for it: no picture or clip
of its own, no web address, no `away:`. Give it its picture, its address or `away:`. And the
site's name the lines use: the key's step must say it (in its title or text, in any case, with or
without quotation marks); give `open:` the `name:` the step does use. A step that names a text
message or a notice (`meta.appWords`) without `away:` is an error of rule `come-back`.
Rule `away`: a `do` step whose text names a text message, a notification or another app's code
(`meta.appWords` in `locales/<lang>.json`, `*` ends a word stem) needs `away: true`. `away: none`
stands only on a `do` step, without `open:` or a web address, and a step whose drawing shows no
screen (`data-screen="none"`) has it (rule `come-back`); so does `away: browser`, without the
drawing rule. A `do` step whose text names work done by hand (`meta.handWords`: "pack", "the lid")
while its drawing is not marked `data-screen="none"` and it is not `away: none` gets a hint: mark
the drawing and say `away: none`, or the player shows the come-back card on a step with no screen.
The list can't know every task: a step at a machine (a parcel locker, a ticket machine) is checked by eye.

Write web addresses in small letters, as the address bar shows them (rule `come-back`).
`away: true` marks a step done in another app, also one that shows a capture of this site (the
email this website sends, read in the learner's own email app). `open:`, `away:`, `comeBack:` and `control:`
are on the same steps in every language, and a lesson's own `open:` is in every language or in
none (rule `structure`); the address on the key may differ (`lt.wikipedia.org`, `www.wikipedia.org`).

The tabs, the back key and the address bar are in another place on each device: a square with a
number in Chrome on Android, More (⋯) then All Tabs in Safari on an iPhone (iOS 26's compact bar;
two squares in its Bottom and Top layouts), a row of tabs on a computer. The site's own lines also
follow the browser on a phone (`src/lib/open-link.ts` › `BROWSER_WAYS`): Chrome, Firefox and Edge
on an iPhone have the square with a number at the bottom (Chrome calls it "Switch tabs", [Google's
help](https://support.google.com/chrome/answer/2391819?co=GENIE.Platform%3DiOS)), Samsung
Internet has it at the bottom too. A
step that teaches one of them (`comeBack: true`, or `control: tabs`, `back` or `address-bar`) is
written once per device, each with its own drawing ([several devices](#one-lesson-several-devices)),
so the picture shows exactly the learner's screen (`lessons:check` rule `control`, an error in a
published lesson). Lesson 0's way back is three steps: `only: [android]`, `only: [iphone]`,
`only: [windows, mac, chromebook]`, each built around the tabs key, with the app switcher; their
drawings are the ones **Show me how** shows.

### Recipes

> **Old format, removed after the batches.** `recipe:` stays as a label (`stay-safe` lets a lesson
> carry more than one warning); the step shapes, Try it first and the order rule below are how the
> lessons still being rewritten were written. A new lesson follows
> [See, Do, Your own, Test](#see-do-your-own-test).

A new lesson starts from a proven shape. `recipe:` in the front matter names it (`npm run
new-lesson` writes `how-to`, a label to change). `lessons:check` compares the lesson's steps
with its recipe and gives **hints** while the shapes are young (they come from the first 23
lessons). One order is an error in a published lesson: nobody does a task for real before
practising that task (decision [009](decisions/DECISIONS.md#009-a-try-it-on-the-step-it-practises)).
A `how-to` is one task: with a Try it screen, the learner first looks at each part (`read`,
`spot`), then practises on the look-alike screen, then does it for real, so a `do` step before the
practice would have them do the real task first (an error; also for `understand` and a lesson
without a recipe). In an `app-tour` or a `stay-safe` lesson every `do` step is a task of its own
(open the app, switch off training; save the bank's number): the Try it may sit on any `do` step
and practises that step, and the same step is then done for real. Steps for some devices only
(`only:`) count along each device's own steps.

| `recipe:` | For | Its steps | Hints when |
|---|---|---|---|
| `how-to` | One task from start to end: create an email address, find a recipe | why it helps (`read`), then 3 to 8 `do` steps; a Try it screen and "do it for real" when they help | more than 8 `do` steps, or `do` steps are not most of them (with steps per device, counted on the device with the most steps) |
| `stay-safe` | A danger: scams, passwords, extensions | the danger (`read`), examples to recognise (`spot` ×3-5), what to do (`do`); a Try it on the `do` step it practises | the first step is a `do` step |
| `understand` | An idea: what AI is, which AI to choose | its [Explain it simply](#explain-it-simply) comparison, `read` ×3-6, one `do` step that tests it | no `explain:`, or `read` steps are not most of them |
| `app-tour` | The main places of one app: start with ChatGPT | open it, sign in, use it, its privacy settings (`do` each); a Try it on the `do` step it practises (the privacy switch), done for real on that step | none |

Every lesson but an `understand` one needs at least one `do` step: something the learner tries on
their own phone, computer or paper (hint). A lesson without `recipe:` gets a hint asking for one.
Like kinds, recipes are ids, the same in every language.

**Try it first** (`practiceFirst: true`, a pilot on lessons 5 and 22, decision
[008](decisions/DECISIONS.md#008-less-reading-a-clear-win)): the lesson opens with its practice,
step 1, before any step to read; the steps to look at come after it, then "do it for real". The
first page's key says "Try it right away". The order rule above still holds (the task is not done
for real before the practice). `lessons:check` accepts the flag only with a `practice.yaml` whose
`try:` is on step 1 (rule `practice`, an error), and every language has the same. **A new lesson
for the first level** that can practise on a look-alike screen opened this way.

### Explain it simply

Some ideas stay abstract even in the short version: what AI is, why every account needs its own
password. So every lesson carries one everyday comparison for its main idea. The learner sees a
plain key, **Explain it simply**, under the short version; it opens a drawing and a few lines. It
is closed until they ask, and nothing remembers that they did.

<img src="screenshots/explain-panel-phone-light.png" alt="A phone with the explanation open: the heading Put simply, a drawing of a person asking a helper who stands in front of bookshelves and hands over three answers, one of them wrong, then four short lines and the Close the explanation key." width="260">

```yaml
short:
  - …
explain:                                     # optional
  image: media/shared/explain/ai-helper.svg  # a wordless drawing, the same file in every language
  alt: A person asks a question at a counter. A helper in front of full bookshelves hands over three answers. Two have a green tick, one has a red cross.
  lines:                                     # 2 to 4 short sentences
    - AI is like a helper who has read a whole library.
    - You ask in your own words. It answers at once, in plain words too.
    - It answers from what it remembers. Now and then an answer is wrong, and it sounds just as sure.
    - So check anything that matters in a second place.
steps:
  - title: Make your own password
    text: |
      …
    explain:                                 # the same three lines on a step: the key sits under its text
      image: media/shared/explain/own-keys.svg
      alt: …
      lines:
        - …
```

- **Compare, do not repeat.** The lines name one thing from everyday life (a counter, a key, a
  door) and say what follows from it. They are not the short version in smaller words.
- **One comparison, all the way.** If a password is a key, the account is a door and the thief
  copies the key. Do not switch pictures halfway.
- **True where it matters.** A comparison leaves things out; it must not teach something false.
  Say where the comparison stops if that is the part people get hurt by ("it can be wrong").
- **Same voice as the rest:** adult, plain, no "easy", no "don't worry". One thought per line, at
  most 12 words where the facts allow; the picture carries the rest.
- **The drawing** is an SVG in `public/media/shared/explain/`, drawn in the style, colours and
  size written down in [DESIGN.md](DESIGN.md#explain-simply-illustrations): an everyday scene
  with no letters in it, light and dark in one file. Use one that is there, or add one (copy a
  file from the folder and redraw it); a unit test checks the rules a machine can check.
- **`alt`** says what the drawing shows, for someone who cannot see it, in every language.
- **One per lesson, a few on steps.** Every lesson of this site has one on its first page: even
  "press here, then there" has an idea behind it (an email address is a letter box with your
  name). Write one for a new lesson before `review`. A step gets its own only where it holds a
  hard idea (a code that works once, a temporary chat, a permission): nine steps in the whole site.
- **A fresh comparison each time.** Look at the ones that are there before you write a new one:
  [all pictures on one sheet](screenshots/explain-all.png) (`npm run shots` re-makes it). Lessons
  that belong together can share a scene (the four AI apps are four counters in one hall, with a
  different helper lit in each) or a world (a password is a key, so a permission is a key you
  hand over).

#### A diagram instead of a drawing

When the idea is a path or a choice (where a code travels, what goes where, one way or the other),
write a diagram of the kit instead of `image:`. Nobody draws: the site draws it in the same style
([DESIGN.md, Diagram kit](DESIGN.md#diagram-kit)).

```yaml
explain:
  diagram: flow                      # flow, compare, before-after, what-goes-where, layers, cycle
  parts:                             # flow: 2 to 4, left to right
    - globe                          # a thing: an icon of the kit, by its Lucide name
    - {show: mail, look: blue}       # blue: yours
    - {show: ticket, look: amber}    # amber: what the explanation is about
    - {show: door-open, mark: tick}  # a green tick (or a red cross: mark: cross)
  alt: 'From left to right: a globe for the website, your envelope in blue, a yellow ticket, and an open door with a green tick.'
  lines:
    - The code is a ticket for one entry.
    - …
```

The other layouts read other fields (the schema says which, and stops a field of another layout):

```yaml
  diagram: compare                   # two sides, a badge on each
  left: {parts: [someone, {show: key, look: amber}], mark: tick}
  right: {parts: [someone, {show: key, look: amber, many: true}], mark: cross}

  diagram: before-after              # what it was → what it becomes
  before: [scroll-text]
  after: [{show: sticky-note, look: amber}]

  diagram: what-goes-where           # 2 or 3 rows: thing → place
  rows:
    - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
    - {thing: {show: message-square, look: amber}, place: building}

  diagram: layers                    # 2 to 4 layers from the top, 1 to 3 parts each
  layers: [[{show: lock, look: amber}, smartphone], [door-closed]]

  diagram: cycle                     # 3 or 4 parts, clockwise from the top
  parts: [you, message-square, helper, search]
```

- **People:** `you` (blue), `helper` (amber; `look: plain` makes it grey), `someone`, `stranger`.
- **Things:** the icons in `DIAGRAM_ICONS` (`src/lib/schema.ts`), plain objects only. A thing
  that is missing? Add its Lucide name there (never a logo, a flag, money or a hand gesture).
- **Looks:** `amber` (one thing, the subject), `blue` (yours), `dashed` (not there, not kept);
  `many: true` draws a small stack.
- **No words** in the picture: say what the parts are in `alt` and in the lines.

See it while you write: `npm run dev` → `http://localhost:4321/lessons/<id>/` (default language) or
`http://localhost:4321/<lang>/lessons/<id>/` (any other).

<img src="screenshots/draft-lesson-phone.png" alt="A draft lesson step on a phone, with a striped band at the top: Not published yet: draft." width="260">

### Levels, tracks and skills

Every lesson has a place in the curriculum: one level, one topic, and the skills it teaches and
uses. The whole model, with a diagram: [CURRICULUM.md](CURRICULUM.md).

| Line | Needed | Meaning |
|---|---|---|
| `level: everyday` | yes | How far along a learner is: an id from `content/<lang>/levels.yaml`, from the first rung to the last: `start`, `everyday`, `confident`, `advanced`. |
| `group: talk` | yes | The topic: an id from `content/<lang>/groups.yaml` (`device`, `internet`, `talk`, `ai`, `life`, `work`, `services`, `safe`). The field keeps its old name. |
| `ai-stage: ask` | lessons that use AI | Its rung on the AI ladder (`aiStages` in `levels.yaml`): `understand`, `ask`, `check`, `create`, `delegate`. |
| `teaches: [email-address]` | yes, at least one | What a learner can do after it: ids from `content/skills.yaml`. Only what its steps really do. Its end page says "You can now:" with their names (`content/<lang>/skills.yaml`), so it is never empty (`lessons:check` rule `teaches`). |
| `skills: {set-alarm: Set an alarm on the phone}` | a lesson with a new skill | The new skill it teaches, named in this language (each id is in `teaches:`). It counts as a skill of `content/skills.yaml`, so a lesson pull request touches no shared skill file. An id lives here or in `content/skills.yaml`, never both, in one lesson only, and that lesson names it in every language it is in (`lessons:check` errors otherwise). |
| `uses: [email-address]` | no | What it builds on. A skill it also teaches itself does not count. |
| `platforms: [windows, mac]` | no | The devices it is for; left out, it works on any device (it happens in a web page). Ids: `android`, `iphone`, `windows`, `mac`, `chromebook`. |
| `phone: 110-reopen-tab-phone` | no | A lesson for computers only: the lesson that does the same on a phone. Opened on a phone or tablet, the lesson says it is done on a computer and links to it (rule `phone`). The same in every language. |
| `only: [iphone]` on a step | no | The step is for these devices only ([below](#one-lesson-several-devices)). |
| `control: tabs` on a step | no | The step teaches a control of the browser or the phone that sits in another place on each device: `tabs`, `back`, `address-bar` ([same device](#doing-it-on-the-same-device)). |

What the site makes of them, at build time:

- **The teacher of a skill** is the lesson that teaches it first: the lowest level, then the lowest
  `order`.
- **"Good to know first"** on a lesson's first page lists, for each skill in `uses:`, its teacher as
  a plain link, with the skill's name as the reason. A lesson is never offered for itself, and
  each only once.
- **The suggested order of a level** is `order`, except that a lesson moves after the lessons of
  the same level that teach what it uses. The levels from first to last, each in this order, make
  the walking order of the site: home, the lessons list, "Next lesson" and "next for you" follow it.
- **Nothing is ever locked.** "Good to know first" is a suggestion; every lesson opens at once.

Two more rules of thumb: every level has its own lesson in the topic `safe`, and "Where do I
start?" asks 5 to 7 questions in all (`questions:` of the levels in `levels.yaml`). `lessons:check`
gives a hint when either is not so.

These lines are ids, the same in every language: a translator never changes them, and changing them
never marks a translation outdated. `npm run lessons:check` checks them (below), and the build
refuses a published lesson with an unknown level, stage, topic or skill. A branch or fork from
before these fields: `npm run migrate -- curriculum` adds them (this project's lessons get theirs; a
fork's own lessons get `beginner` → `everyday`, `intermediate` → `confident`, `teaches: []`, and
the retired `start` group becomes `internet`; [FORKING.md](FORKING.md#upgrading-a-fork-from-before-levels)).

### One lesson, several devices

When the way differs a little from one device to another (the setting is in another place on an
iPhone than on an Android phone), keep one lesson and write the step that differs once per device:

```yaml
platforms: [android, iphone]   # the devices of this lesson, ids from locales/<lang>.json › platforms
steps:
  - title: Open Settings       # 1: for every device (no only: line)
  - title: Find Display        # 2: for every device
  - title: Open Text size      # 3: for every device
  - title: Press Display & Brightness
    only: [iphone]             # 4: on an iPhone only
    image: { src: media/en/<id>/4.webp, alt: … }
  - title: Press Display
    only: [android]            # 5: on an Android phone only
    image: { src: media/en/<id>/5.webp, alt: … }
  - title: Check the new size  # 6: for every device
```

- **Each variant is a step of its own**, with its own title, text and picture of that device's
  screen. A picture is named by the step's place in the lesson like any other (`4.webp`, `5.webp`),
  so capture scripts, translations and the media name check work as before
  (`cap.lessonUrl(4, 'iphone')` opens step 4 on an iPhone, [CAPTURE.md](CAPTURE.md)).
- **What the learner sees:** the lesson's first page asks "Which device do you have?" (one link per
  device, under the title, before the short version: the first thing to answer). Then only that device's steps: the steps without `only:` and the
  ones whose `only:` names it, counted from 1 ("Step 4 of 5" on an iPhone above). Lists, home and
  "My progress" count the same way. The address names the device; the one a learner presses on "Which device do you have?" is also kept on their device, so later lessons do not ask again (decision 011).
- **The addresses:**

  | Address | What it shows |
  |---|---|
  | `/lessons/<id>/` | the lesson's first page with the device question |
  | `/lessons/<id>/iphone/` | the first page for an iPhone: its steps, "Steps for: iPhone" |
  | `/lessons/<id>/iphone/6/` | step 6 of the lesson on an iPhone: the number stays the step's place in the lesson |
  | `/lessons/<id>/iphone/done/`, `/iphone/print/` | the end and the print sheet for an iPhone |
  | `/lessons/<id>/4/`, `/lessons/<id>/print/` | the device question again; its links open that step on each device: the step itself, or the device's own version of it (written once per device, `only:`), else the nearest earlier one |

  `/lessons/<id>/android/4/` does not exist (step 4 is for iPhone only). A
  `[link to a step](lesson:<id>/4)` opens the question, so link to the lesson rather than a step of it.
- **Rules** (the build and `lessons:check` refuse the rest): `only:` names devices from the lesson's
  `platforms:`; every device keeps steps to follow; a step for some devices only has a picture or
  clip of its own. `only:` naming every device is a hint (leave the line out), as is one picture
  shown for two different devices. Two look-alike steps for one device are fine.
- **Same in every language:** `platforms:` and `only:` are ids, never translated (rule `structure`).
- **Only one way for everyone?** Then no `only:` at all: a lesson for some devices only just has
  `platforms:` (it says "For: …" under its title).
- **A lesson for every device** (`platforms:` names all five) is about something else than the
  device; only a step or two differ. Lesson 0 is one: only its new-tab step has a version for
  Android, one for an iPhone and one for computers. It asks on its first page too, under the title
  and before the short version, like any lesson with steps per device: asked between two steps,
  the question broke a task in two (lesson 25 copied on step 2 and asked before the paste). The
  steps every device has at the start still play at `/lessons/<id>/<n>/` without a device, for a
  link or "Start here" that leads there, and such a walk asks on the first step that differs. The
  question there is a step of the lesson: the stones, Back and **Stuck?** as on any step. For this,
  every device must have as many steps.
- **One device, another browser** (`browsers:`): on a phone, a browser may have its own way where
  the step's own text describes the usual one: Chrome, Firefox and Edge on an iPhone have their
  tabs key at the bottom, not Safari's ⋯ and All Tabs. The step for that device then carries the
  browser's text, and its own picture and tip where they differ (ids in `src/lib/open-link.ts` ›
  `BROWSER_WAYS`: `iphoneOther`, `androidSamsung`). The page shows the one for the learner's
  browser, read from the browser's name for itself; without JavaScript and on the print sheet, the
  step's own. Each version is checked as a step of its own (numbers on its picture, letters in
  sight); rule `devices`: only on a step whose `only:` names that browser's device. Translate it
  with the step.

  ```yaml
  - title: Switch between the lesson and the website
    only: [iphone]
    text: … press **⋯** at the bottom right (1), **All Tabs** (2) …
    image: { src: media/shared/how-to-use/new-tab-iphone.svg, alt: … }
    browsers:
      iphoneOther:                # Chrome, Firefox and Edge on an iPhone
        text: … press the square with a number at the bottom (1) …
        image: { src: media/shared/how-to-use/new-tab-iphone-other.svg, alt: … }
        tip: …                    # left out: the step's own
  ```

### Try it and Check yourself

> **Old format, removed after the batches:** the Try it screens (`try:`) but `ask-ai` (lesson 26),
> and the task on the done page (`own:`). A new lesson has neither: it does the thing for real in
> its Do and Your own steps. **Check yourself** (`check:`) is the Test of
> [the pattern](#see-do-your-own-test) and stays.

A lesson can let the learner practise on a screen of our own before they do it for real, and
every lesson asks two or three questions at the end ([decision 010](decisions/DECISIONS.md#010-the-teaching-loop-not-the-retention-game)).
Both live in a file next to the lesson, `content/<lang>/lessons/<id>/practice.yaml` (a lesson
may have `check:` without `try:`), with one optional task to do on your own after the lesson
(`own:`); the lesson's own file does not change. `npm run new-lesson`
writes the file with three questions to fill in (two or three stay).

<img src="screenshots/try-it-phone-light.png" alt="A phone with a look-alike search page under a step: results, the first one labelled as an ad; under the screen the answer after pressing the ad: Not there yet, this one is marked as paid for, pick a result below." width="260"> <img src="screenshots/try-it-check-phone-light.png" alt="A phone with Check yourself: a question with a drawing of search results, the right answer open with Right and why, and a wrong one." width="260">

**Try it** puts a look-alike screen (`screen:`) on one step (`step:`, a `do` step) and asks for a
few things on it, one at a time. The screen comes right under the step's title, where a picture
goes, so it is on the first screen of a phone; the step's text (and its own picture, if any)
follows under it: press a part (`tap`), type into a field (`type`, in our own field under the
screen) or pick one of two to four answers (`choose`). A right answer says so and moves on; a wrong
one says where to look; **Show me a hint** says it and rings the part. Nothing is counted, stored
or sent, and nothing moves by itself. Without JavaScript the block is hidden and the step works as
before, so write the step text as if the screen were not there (and never "below" or "above").

```yaml
try:
  step: 6                       # the step whose page shows the screen
  screen: search                # browser, search, app-store, phone-home, settings, messages, ask-ai or tabs
  words:                        # every word on the screen (the screen's own list, below)
    address: search.example     # made-up addresses: <something>.example
    placeholder: Search
    button: Search
    results:
      - { id: pots, ad: Sponsored, title: Soup pots at half price, address: shop.example }
      - id: vegetable
        title: Easy vegetable soup
        address: recipes.example/vegetable-soup
        page: { title: Easy vegetable soup, lines: [1. Cut the vegetables., 2. Boil for 20 minutes.] }
  tasks:                        # 1 to 8
    - do: tap
      target: address           # a part of the screen, or an id from words:
      show: home                # the state the screen is in for this task
      ask: Press the address bar at the top.
      wrong:                    # a wrong part that needs words of its own (optional)
        search-box: That box works too. Here, use the address bar at the very top.
      feedback:
        right: The address bar is ready. Now you can type.
        again: The address bar is the long bar at the very top.   # where to look, never just "wrong"
        hint: It is the bar at the top that shows search.example.
    - do: type
      target: address           # a field: it shows what is typed
      accept: [soup recipe, recipe for soup]   # what counts; case, accents, spaces don't matter
      typos: true               # false: no typo forgiven; a web address needs the very same host (no www. added)
      ask: Type **soup recipe**, then press Enter.
      feedback: { right: The results appear., again: …, hint: …, close: … }  # close: a letter or two off
    - do: tap
      target: [vegetable]       # several ids: any of them is right
      show: results
      ask: Open a recipe. Skip the ad.
      wrong: { pots: That one says **Sponsored**. Pick a result below it. }
      feedback: { right: …, again: …, hint: … }
      variant:                  # optional: asked instead when this task comes back after a miss
        target: [vegetable]     # the same kind of task (no do:), its own target, ask and feedback
        ask: Open a recipe. Skip the ad.
        wrong: { bowls: That one says **Sponsored**. An ad can stand anywhere in the list. }
        feedback: { right: …, again: …, hint: … }
        words:                  # optional: the screen's words it changes (each key replaces the screen's own)
          results:
            - { id: vegetable, title: Easy vegetable soup, address: recipes.example/vegetable-soup }
            - { id: bowls, ad: Sponsored, title: Soup bowls at half price, address: shop.example }
  done: { text: 'You found a recipe and skipped the ad. Now do it for real: in your own browser, find a recipe you would like to cook.', show: page }

check:                          # "Check yourself": 2 or 3 questions
  - question: Why skip the first result in this picture?
    image:                      # optional; never a tick or a cross on an answer
      src: media/shared/search/results-plain.svg
      alt: A list of search results. 1 is the dark label of the first result.
    answers:                    # 2 to 4; one right, the others real mistakes; any order
      - text: It is an ad. Someone paid to put it first.
        right: true
        why: Ads say **Sponsored** or **Ad**. They want to sell you something.   # every answer has one
      - text: It is the best recipe.
        why: The first place of an ad is bought, not earned.
  - question: On a computer you typed "tursday". How do you fix it?
    only: [windows, mac, chromebook]   # optional: asked only on these devices (the lesson's last step says which); without one known, every question is asked
    answers: [...]

own: Find the opening hours of a shop near you. Skip the ads on the way.   # optional: on the end page
```

The screens, their parts (what a task may name besides the ids in `words:`) and their states:

| `screen:` | Parts | Fields (`type`) | States (`show:`) | `words:` |
|---|---|---|---|---|
| `browser` | back, address, reload, menu, link ids | address | the page ids | `pages:` id, address, title, lines, links |
| `search` | back, address, search-box, search-button, result ids | address, search-box | home, results, page | address, placeholder, button, results (an ad has `ad:`, its label) |
| `app-store` | search-box, open, app ids (their Install key; with `details: true` the app's whole row), install (the key on its page) | search-box | home, results, details (only with `details: true`: the app's page, maker under its name), installing, installed, opened | `details:`, store, placeholder, install, open, installing, apps (icon, maker, `ad:`) |
| `phone-home` | app ids | none | home, opened | time, apps (2 to 16, each with an icon) |
| `settings` | back, row ids (a row with `switch:` or `tick:` flips when it is the right answer; `key: true` draws a row as a key, "Turn off") | none | the page ids | `pages:` id, title, rows (icon, value, a switch or a tick box; or `key: true` alone) |
| `messages` | box, send, message ids; copy, paste (with their words) | box | chat, menu, paste, pasted, sent | title, placeholder, messages (1 to 4: id, text, `mine:`), copy, paste |
| `ask-ai` | shot, send, site, ids of times and seats | none | each page id; for a page with `ask:` also `<id>-ask` and `<id>-answer` | site, address (….example), shot, back, chat, note (says the answer was written in advance), pages (id, title, lines, films: title, line, icon, times; hall: front, rows with seats, a seat without an id is taken; ask + answer) |
| `tabs` | tab ids; tabs (the phone's square), menu (Safari's ⋯), all-tabs (its row) | none | each tab's id; grid (the open tabs side by side), menu (form `menu` only) | form (`strip`: a computer's row of tabs; `square-top`: the address and a phone's square key at the top; `square-bottom`: the address at the top, the square in the row of buttons at the bottom; `menu`: Safari's ⋯ and **All Tabs**), allTabs (form menu), tabs (2 or 3: id, title, address, lines; the first carries the site's own icon, the others a globe) |

A lesson with steps per device may give each device's own step a screen of its own: `try:` is
then a list, one block per step (lesson 0 practises the way between tabs on a computer, on Android
and on an iPhone). Each block is checked as one. A step with versions for a browser (`browsers:`)
may have one block per browser: `browser: iphoneOther` gives Chrome, Firefox and Edge on an iPhone
their own (lesson 0: the square at the bottom, not Safari's ⋯), put in place of the step's own.

Icons are names from `src/lib/practice.ts` (`PRACTICE_ICONS`): plain shapes, never an app's logo.
A screen shows the state of the item pressed last (the recipe opened, the app installed).

Two more keys of a task, for the first basics ([curriculum](CURRICULUM.md#first-steps-on-the-device)):
`hold: true` on a `tap` asks for a finger that stays on the part, as copying on a phone does; a
short tap there says "keep your finger on it a little longer", and a mouse click or Enter counts
as it is. `start:` on a `type` task puts words in our field as the task begins, with a mistake to
fix (`I am comign`).

- **Practise what the step just taught, in its words.** The same buttons, the same order, the
  labels the step names. One screen per lesson, on the step it practises. In a `how-to` (one task)
  that is the lesson's first `do` step: a `do` step before it is an error ([recipes](#recipes)),
  and a step "do it for real" follows. In an `app-tour` or a `stay-safe` lesson it may be any `do`
  step, and that same step is then done for real: lesson 16 practises its step 6, the switch that
  stops AI training, on a `settings` screen (find the row among look-alikes, open it, switch it
  off); a practice on the store screen can open an extension from the list and read its maker (the
  store's `details: true`) without ever pressing **Add to Chrome**.
  A label in bold is the step's own word: where a step keeps the English screen label (**Settings**),
  the practice's rows and asks use it too, whole (the step searches **Google vertėjas**: the practice
  types that, not **vertėjas**), and the tasks press the parts in the order the step's text names
  them, skipping none: the screen does not start on a page the step presses its way into ("Press
  your name, then **Settings**" starts one page earlier, where your name is a row), a row the
  step names in bold between two presses is pressed too, so is every part of the screen the step's
  picture marks (`marked:`: the first and the last press as well), and every page of the screen is
  on view for a task or at the end (a page nobody sees is a press left out); a part the step names
  in bold, the task that presses it names in bold too, not described ("the settings with a gear"
  where the step says **Nustatymai**) (`lessons:check`). Where the step gives the
  phone's word apart ("On a phone that line is called **History**"), the practice, on a phone-sized
  screen, uses the phone's word; its end text names both. The practice copies nothing for real: a
  **Copy** task says so ("This is only practice, so nothing was copied"), unless the practice pastes
  it itself. On such a later step the line
  "Do this step in the … tab" follows the practice ([DESIGN.md](DESIGN.md#screens)).
- **The end text hands over to the real task, as an order:** "Now do it for real: press
  **Open chatgpt.com**." Never as if it had happened already ("On your device the page now
  opens"): nothing happened on the learner's device yet. When the step names a web address, the end
  text names it too (`lessons:check`, rule `practice`). The real visit is the step's key, a new tab:
  never "type it in your own browser", which takes the lesson away
  ([same device](#doing-it-on-the-same-device)).
- **Look-alike, not a copy.** No logos, no company names, made-up addresses (`….example`). The
  screen is ours and every word on it is in the file, so a translator translates it like a step.
  Only what the step itself names keeps its name and real address (gmail.com, Google Translate);
  a look-alike beside it gets a made-up name and maker.
- **Feedback says where to look.** `again:` points at the place ("the long bar at the very top"),
  `hint:` nearly gives the answer. A part that is a typical mistake (an ad, a look-alike key) gets
  words of its own under `wrong:`. The site puts "Right." before `right:` and "Not there yet."
  before `again:`, so neither starts with those words. Nothing done there leaves the page, so a reply
  says what would happen in a real chat, never that it did ("In a real chat, Ana would see your
  answer now", not "Ana can see your answer"; a unit test reads the replies).
- **A missed task comes back once** ([decision 010](decisions/DECISIONS.md#010-the-teaching-loop-not-the-retention-game)).
  A task the learner answered wrong, asked the hint for, or let go of too soon (`hold: true`), returns once after the last task, in
  the order missed, on the screen as it was when it was first asked (`src/lib/practice-run.ts`).
  Over it, "Once more: 1 of 2" instead of "Task 3 of 3", and one plain line why ("This task comes
  back once, so it sticks."), never how many were missed. Missed again, it does not come back a
  third time. "Practice finished." and the Open key come after it; a task right the first time
  never returns. The last task, without a variant, does not come back first: right after itself it
  would be the same screen twice in a row ("Once more: 1 of 1" in a practice of one task, lesson 5),
  which teaches nothing. Remembered only while the page is open: a reload starts the practice clean
  (Back after Next shows a finished practice's end again), and Next never waits for it.
- **A variant: the same skill on another example** (`variant:`, optional). Asked instead of the
  task when it comes back: retrieval on a new example is what carries over to the learner's own
  screen. The same kind of task as its own (no `do:`), with its own `ask`, `target` (or `accept`,
  or `options`), `show`, `wrong` and `feedback`, checked by the same rules; `words:` changes words
  of the screen while it is asked (the ad in another place: `results:`), each key given replacing
  the screen's own. Every language has the same variants with the same ids. Not required anywhere:
  it doubles the words to translate. The search practice (test lesson 954-practice-search) has one.
- **Recognise or press first, type later.** The first task of a practice is not typing (a hint):
  pressing the field or picking an answer is the easier first win. After that the real screen's
  order wins (the search practice: press, type, press).
- **No links** in a practice text (it never leads anywhere), plain short sentences like the steps.
- **Check yourself on every lesson.** Two or three questions on the lesson's main point (its
  `teaches:` skills), in the steps' own words; at least one is a situation ("A message says your
  parcel waits and asks for your card. What do you do?"), not the recall of a word. Two to four
  answers: one right, the others mistakes a beginner really makes; no trick questions. They open
  as a page from the lesson's end (`/lessons/<id>/check/`); each answer unfolds "Right." or "Not
  this one." and its `why:`. No score, nothing stored. So a `why:` starts with its reason, never
  with "Right." or "No." again ("Right. Right. …" on the page; `meta.rightWords` and `meta.wrongWords`).
- **They come back a day, a week and a month later** (the quick look back, decision 010): write
  each question so it makes sense to someone who has not seen the lesson for a month, with the
  situation in the question itself, never "the button from step 3" or "as above".
- **A reason on every answer**, the right ones too (the learner may have guessed): one or two
  short sentences, within a step's letter budget, never starting with "Right" or "Wrong" (the site
  says that).
- **The order is mixed by the site.** Write the right answer first if you like: the page shows the
  answers in an order worked out from the lesson's id and the question's number (`answerOrder` in
  `src/lib/practice.ts`), the same in every language and on every build, without JavaScript. So
  every language keeps the answers in the same order in its file.
- **A picture never shows the verdict.** A step picture with a green tick or a red cross ("do this,
  not that") answers the question before the learner does: use one without them, or none. A ring
  or a number may set the scene ("the circled button"), but not single out the right answer among
  the choices. A question may have no picture; a lesson whose questions all have none is a hint.
- **Rules** (`lessons:check` rule `practice` and the build refuse the rest): the step exists and is a `do` step, a task
  names parts and states the screen has, what it names (its target, its `wrong:` parts) is on view
  in the state it is asked in (its `show:`, or the one of the task before: a result is on view in
  `results`, not on `home`), typing goes into a field, a choice has a right and a wrong
  answer; an item on view that is an ad (`ad:`) or looks like the target (the same icon) has its
  own `wrong:` words (found by the screen's structure). A question has a right and a wrong answer,
  every answer has `why:`, and an SVG picture holds no green tick or red cross badge; a lesson
  without `check:`, with fewer or more than 2 to 3 questions, or with no picture on any of them, is
  a hint. Every language has the same `practice.yaml`
  apart from the words (rule `structure`). An item (a link, a result, an app, a row, an answer)
  takes only its own keys: in a one-line item a comma ends the text, so
  `{ text: Yes, the card, right: true }` is refused; quote the text or write the item over several
  lines. A `variant:` is checked like a task on its own screen (its words with the screen's), and
  every language has the same variants and `own:` (rule `structure`).
- **One task on your own** (`own:`, optional; [decision 010](decisions/DECISIONS.md#010-the-teaching-loop-not-the-retention-game)):
  the same kind of task with another example, done without the steps ("Find the opening hours of
  a shop near you."). One or two short sentences, inside a step's letter budget, no links, never
  "type the address" (rule `open`); something safe to do alone (lesson 4: look at a message you
  already have and find its signs, never "reply to it"). The end page shows it after the next
  lesson's key under "Try it on your own", and the printed lesson ends with it. No tick, no key,
  nothing stored. A lesson may have `own:` without `try:`; every language has it, or none does.
  Lessons 1, 4, 5 and 22 have one.
- **Not in v1:** a chat box that takes the learner's own words, and pressable spots over other companies' screenshots
  ([decisions](decisions/DECISIONS.md)).

### A skill the step needs

Some learners can already take a screenshot, some cannot. A step that needs such a skill gives the
second group a way out and back, without slowing down the first:

```yaml
detour: {lesson: 31-take-screenshot, label: Not sure how to take a screenshot?}
```

- The step gets a second key with these words under its text. It opens that lesson, for the
  learner's own device. On each of its pages a key leads back to the very step they left, and at
  its end that key is the main one; going back is always up to them. On a detour the last
  step's main key itself goes back ("Back to step 3"): the questions wait for another day. A
  detour taken while on one (a key in the lesson they were sent to) goes back there first, then on
  to the step they first left.
- `label:` is the learner's own question, short. The skill's lesson is short too (a few steps).
- Where they were is kept in this tab only (`sessionStorage`, [security model](SECURITY-MODEL.md)).
  With storage switched off the key still opens the lesson, without the way back.
- "Stuck?" on every step does the same for the screenshot: "How do I take a screenshot?" opens
  `site.config.yaml › askAi › lesson` (not on that lesson's own steps).
- Back on the step by the key back, the step says so once, with the next move: after a step's own
  key, to use here what was just learnt (`player.detourHome`); after "Stuck?", to take the
  screenshot and press "Stuck?" again (`player.detourHomeHelp`).
- It may stand in the middle of a task, unlike a `lesson:` link (rule `link-mid-task`), because
  the way back is exact. The same lesson in every language (rule `structure`).

**Back in an earlier tab.** A step after two "Open …" keys goes on in the tab of the last one. When
it is done in the first one's, say which step opened it, `tabOf: 2`: the way-back lines name that tab
from there on.

### Country facts

Anything true in one country only (a phone number to report fraud, an office, a national app such
as an e-ID, a law, an age rule, a price) stands in a few places of a lesson, and the front matter
lists them, with what each fact is about:

```yaml
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 2 tip: the delivery companies and offices whose names scammers use
  step 8 tip: 'where to report a scam: the police number and website'
  short 5: who to call
```

- **Places:** `title`, `summary`, `short <n>` (a line of the short version), `step <n> tip`,
  `step <n> warning`, `step <n> open` (the site its "Open …" key opens, a cinema chain). A step's main text never holds a country fact. The schema refuses a place
  the lesson has no text in.
- **The English lesson is the template** forks copy: its country places say the fact in general
  words that hold anywhere ("Report it to the police by phone or on the police website"), never
  a note to the translator. A fork that keeps English can publish it as it is. Its examples
  hold anywhere too: a name, a town or a dish of the source country ("Jonas", "cepelinai") is a
  country fact in disguise. A unit test checks the template against every language's
  `meta.countryWords` ([TRANSLATING.md](TRANSLATING.md#the-sites-own-words)); comments may still
  cite that country's sources.
- **A fact still to write:** put `{{country}}` where it goes, in any language (`Denuncia la
  estafa en {{country}}.`). A draft shows the mark as it is; `lessons:check` and the build stop a
  published lesson that still has one (and the old English note "Adapt for your country").
- **A translation rewrites them, and says so.** It lists each place its source names under
  `country:` once the translator has rewritten it for this site's country, or in general words:
  ```yaml
  translatedFrom: {lang: en, source: "4b50b73d8057"}
  countryChecked: [step 2 tip, step 8 tip, short 5]
  ```
  `new-locale` leaves `countryChecked:` out of a copy, so `lessons:check` stops a published
  translation until every place of its source is checked, and one whose place is still word for
  word the source's text. A place that holds a fact of this country again goes under its own
  `country:` too; one made general does not.
- **A feature this country does not have yet** (an AI button some browsers show only in some
  countries): the first step that needs it says so in sight, in general words that hold in every
  country, and names **Skip this step** ("No AI button yet? Press **Skip this step**."); which
  country lacks it is a fact for the step's tip, listed under `country:` (review rounds clear-r2
  and its outside review). Said only in a tip, the learner looks for a button that is not there.
- **A link to a site of one country** (a national domain, a government site) stops a published
  lesson outside a place listed under `country:`.
- The list is for people and tools: the fork test rewrites exactly these places of its Spanish
  copy before it publishes it.

### Translation-ready checklist

A lesson is written once and then lives in many languages and countries: a translator copies
`content/en/` and only translates text. Before `review`, check (`lessons:check` and the unit tests
check what a machine can):

- [ ] **Same steps and pictures in every language.** The same lesson id, the same number of steps
  in the same order, the same `kind:` on each step, the same picture or clip in the same step and
  the same `recipe:` and `needs:` lines. Change the steps in one language, change them in all (or set the others back to
  `draft: true`). `lessons:check` (rule `structure`) and a unit test check this.
- [ ] **Same explanations.** Where the default language has `explain:` (on the lesson or on a
  step), every language has it, with the same `image`; `alt` and `lines` are translated.
  `lessons:check` (rule `structure`) checks this.
- [ ] **Same practice.** Where the default language has a `practice.yaml`, every language has it
  with the same screen, step, ids, tasks, states and right answers; the words are translated
  (`accept:` lists what people of that language type). `lessons:check` (rule `structure`) checks this.
- [ ] **Same media file names.** A step's picture is `<step>.webp` (clip: `<step>.mp4`, `.webm`,
  `.vtt`, `-poster.webp`) in every language; only the folder differs (`media/<lang>/`,
  `third-party/<lang>/`). A unit test checks the names.
- [ ] **No words of ours in pictures or clips, ever.** No labels, no captions, no speech bubbles:
  marks are rings, arrows and numbers. Words a picture needs go in the step text, `alt` or the
  captions (made from the step text). What a picture *may* show: text that reads the same in every
  language (a web address, the name of a product or a company, numbers, example codes) and the
  real interface of a page in the lesson's language, in a screenshot made for that language. A
  drawing shared by all languages (`public/media/shared/`) holds only numbers, web addresses and
  the names listed in `capture/picture-words.yaml`; "Explain it simply" drawings hold no words at
  all (a unit test checks the SVGs and the marking tool). A machine cannot see words pasted onto
  a screenshot, so reviewers look for them.
- [ ] **Every step picture marks the spot.** The capture tool refuses a screenshot without a mark;
  `lessons:check` (hint `mark`) names a step drawing without one. A drawing with nothing to press
  says so: `<svg … data-mark="none">`.
- [ ] **Capture works for any `--lang`.** `npm run capture -- --lang <xx> --lesson <id> --no-video`
  remakes the pictures. A capture script (`capture/<id>.ts`) never types or looks for words of its
  own: it finds things by selectors and by their place on the page; labels come from
  `locales/<lang>.json › capture`, buttons via `cap.t('player.next')`, captions from the lesson
  text, made-up people from `capture/test-data.yaml`; the browser language and `hl=` come from
  `--lang` (a unit test checks for literal words and fixed languages).
- [ ] **Button names in the text are what that language's screen shows**, in **bold**. The
  translator reads them off their own screen or off the re-made pictures. Phone and system words
  are checked against [ui-labels.md](ui-labels.md) first, and a new one gets a row there. This website's own
  buttons are named as `locales/<lang>.json` names them (lessons 0 and 2; a unit test compares
  lesson 2).
- [ ] **Plain, literal sentences** in `content/en/`: no idioms, puns, rhymes, local sayings or
  examples only one culture knows.
- [ ] **Country facts only in the places listed under `country:`** ([Country facts](#country-facts)):
  a tip, a warning, a `short:` line, the title or the summary, never a step's main text. The
  English lesson names no country, no national website and no currency (a unit test checks what
  learners read in `content/en`). Sources go in a front-matter comment, never in the learner's text.
- [ ] **Translators know the tricky parts.** Anything that must change together (an example
  password drawn in a picture, a word the learner types, letters of one alphabet) gets a
  `# Translating:` comment.
- [ ] **No code knows a lesson's wording:** nothing in `src/` or `capture/` depends on the words
  of one language.

## 3. Check: `npm run lessons:check`

```bash
npm run lessons:check -- --lesson 13-send-a-photo
```

| Blocks publishing (error) | Hint (warning) |
|---|---|
| front matter does not match the schema | a step without a picture or video |
| no `teaches:` (the end page's "You can now:" comes from it) | a step whose text and warning hold more letters than `meta.textBudget` of its language (rule `text-budget`; an error with `meta.textBudgetStrict: "true"`, [less to read](#less-to-read)) |
| `id` ≠ folder name | a sentence over 20 words, a step over 80 words |
| a picture, clip, poster or captions file is missing | alt text over 200 characters |
| a translation's picture, clip or captions file that is byte for byte its source language's (a stand-in `new-locale` copied: capture it again) | |
| media outside `media/<lang>/`, `media/shared/`, `third-party/<lang>/` | a picture outside the lesson's own folder |
| captions that are not WebVTT, a video without a poster | `order` differs between languages |
| more than one `warning:` a learner meets in a lesson outside the Stay-safe lessons (rule `one-warning`, [simple first](#simple-first)) | |
| | a drawing of a `read` step that marks nothing: no ring, arrow, number, tick or cross, and no `data-mark="none"` ([CAPTURE.md](CAPTURE.md#drawings-without-words)) |
| | `reviewed:` is over 6 months old, or a day that has not come yet; a lesson that shows or presses another company's app (a screenshot with `credit:`, a drawing in `media/shared/<app>/`, a control of the site an Open key opens named in bold) without `reviewed:` ([keeping facts fresh](#keeping-facts-fresh)) |
| a file over the size budget | a `do` step whose text names work done by hand (`meta.handWords`) while its drawing is not marked `data-screen="none"` and it is not `away: none` (rule `come-back`) |
| a third-party screenshot without `credit:` | |
| a "picture coming" card left by a capture run ([CAPTURE.md](CAPTURE.md)) | |
| `{{country}}` (or "Adapt for your country") left anywhere; a link to a site of one country (a national domain, a government site) outside a place listed under `country:`; a translation that has not checked a `country:` place of its source (`countryChecked:`), or keeps it word for word ([country facts](#country-facts)) | |
| a `TODO` left anywhere | |
| a Check yourself answer without `why:`, or one whose `why:` starts with the verdict the page already shows ("Right. …", "No. …"); an SVG question picture with a green tick or a red cross badge; a Try it item on view that is an ad or looks like the target with no `wrong:` words (rule `practice`, [Try it and Check yourself](#try-it-and-check-yourself)) | a lesson without Check yourself questions, or none with a picture |
| | the lessons with `unverified:`: with their steps and a note where `site.config.yaml` allows them (`allowUnverified`), only their short version elsewhere |
| a straight `"` or another language's quotation mark in what learners read, or a quote never closed (each language's marks: `meta.quotes` in `locales/<lang>.json`) | |
| a `lesson:`/`page:` link to nothing, or a site-relative link | |
| `translatedFrom` names a language that lacks the lesson | |
| a language without its own `meta.quotes` (two marks), `meta.letters` (its alphabet) or word lists (`meta.positionWords`, `controlWords`, `addressWords`, `typeWords`, `appWords`, `goWords`; empty, one word only, or with a word of the template's same list that `meta.sameWords` does not name) in `locales/<lang>.json`: `new-locale` leaves them empty for the translator ([TRANSLATING.md](TRANSLATING.md#the-sites-own-words)) | |
| another language's screen word before the language's own words, `**Settings** (nustatymai)`: the own words come first, `nustatymai (**Settings**)` (languages with letters beyond a to z) | |
| other steps than the default language: another count or order, another kind, other media file names, a lost `needs:`, `away:`, `open:`, `comeBack:` or `control:` on other steps | a line of the short version with another language's screen word in bold, none of this language's own letters (`meta.letters` beyond a to z) and nothing in brackets next to it; a tip or warning the default language has (or lacks); a step over 25% longer or shorter than in the default language, measured against the lesson's other steps (letters counted, at least a sentence's worth, `country:` places left out): a sentence lost or added in one language |
| a step without `kind:`, or with the old `confirm:` ([migrate](FORKING.md#upgrading-a-fork-from-before-step-kinds)) | a `read` step over 100 words with its tip and warning |
| a `do` step without a picture or clip (or the Try it screen), or whose drawing marks nothing ([step kinds](#step-kinds)) | a lesson without a `do` step (except `recipe: understand`) |
| a `spot` step without a picture, or whose drawing marks nothing | no `recipe:`, or steps that do not have its shape ([recipes](#recipes)) |
| a lesson off See, Do, Your own, Test where `meta.patternStrict` is `"true"` (rule `pattern`) | a lesson off [See, Do, Your own, Test](#see-do-your-own-test) (rule `pattern`): fewer than 3 or more than 5 steps as a learner walks them; over about 40 words of instruction in a step (its text and `there:`); two or more questions in a step's text that open cases of their own; `practiceFirst`; a Try it other than `ask-ai`; `own:`; a Test of 1 or more than 3 questions |
| a drawing on a `do` or `spot` step that labels none of the two or more controls its text names in bold: no word of them in it, no number the text points to (rule `label`: [number them](CAPTURE.md#drawings-without-words), "**Settings** (2)") | |
| a web address in capital letters on a `do` step (the come-back card cannot read it); `away: true` on a step that is not `do`; a `do` step naming a text message, a notification or another app's code (`meta.appWords`) without `away: true` ([same device](#doing-it-on-the-same-device)) | |
| a `do` step after an Open key whose place the data cannot tell: no picture of its own, no address, no `away: true` (rule `way-back`, [same device](#doing-it-on-the-same-device)) | |
| a `do` step whose drawing shows no screen (`data-screen="none"`) without `away: none`; `away: none` or `away: browser` on a step that is not `do`, or with `open:` or a web address (rule `come-back`) | a phrase beginners misread, from `meta.hardWords`, anywhere a learner reads (rule `plain`) |
| a link to another lesson (`lesson:`) once a step has sent the learner to another site, app or tab (an Open key, `away:`, `inTab:`, a `tab:` link), before each device's last step: it replaces the tab they come back to; name the lesson in words (rule `link-mid-task`, [write](#2-write)) | |
| a `do` step whose text names a control in bold, beside a screenshot with no mark in `capture/picture-marks.json` or not listed there, without `marked:`, with a `marked:` word that is neither a bold name of its text nor the look it gives an icon, or with a bold control neither in `marked:` nor in `unmarked:` with a reason that holds (rule `mark-on`, [write](#2-write)) | |
| a step (to do or to read) that switches something off (`meta.offWords`) beside a drawing whose ringed switch is drawn off (rule `switch-state`) | |
| a word the language's style guide replaced, from `meta.avoidWords`, anywhere a learner reads outside bold (rule `glossary`) | |
| an Open key (a step's or the short version's) to a site that first shows a window about cookies (`meta.cookieWindows`), with no word in bold of the key to press there: in the step's text or warning (not only the folded tip), in a line of the short version (rule `first-visit`, [the first visit](#doing-it-on-the-same-device)) | |
| a step to do that names a real web address without `open:`, or tells the learner to type into (or press) the address bar outside the Try it step; `open:` on a step that is not `do`, not a whole `https://` address, or a text that does not name the key, **Open gmail.com** (rule `open`, [same device](#doing-it-on-the-same-device)) | |
| a number on a step picture that the text never says as "(n)" (or as a numbered list), a "(n)" in the text that is on no mark of the picture, or a drawing's numbers with a gap (1 and 3, no 2) ([numbers in pictures](#numbers-in-pictures)) | |
| a Try it screen on a step that is not a `do` step; a `do` step before it in a `how-to` (or `understand`, or no recipe; an `app-tour` or `stay-safe` lesson may practise any of its `do` steps); `practiceFirst: true` without a Try it on step 1 ([recipes](#recipes)) | a place word ("at the top", "viršuje") next to the address bar, the tabs or **Back** in a step for every device, the short version or a Try it task (rule `position`) |
| the end text of a Try it (`done:`) that does not name the web address its step names ([hand over](#try-it-and-check-yourself)) | a Try it whose first task asks to type (recognise or press first, [Try it](#try-it-and-check-yourself)) |
| a `variant:` that breaks the rules of a task (a part the screen lacks, not on view where it is asked, an ad on view without `wrong:` words, a link), or whose `words:` are not the screen's own; `own:` with a link, or over a step's letter budget with `meta.textBudgetStrict: "true"` (rule `practice`, `text-budget`) | `own:` of more than two sentences, or over a step's letter budget (while the budget is a hint) |
| a Try it that names in bold, in a task it presses or in its end text, a label its step does not say (a how-to: its step or the steps after it); in an `app-tour` or `stay-safe` lesson, a task that presses a key in bold that a later step teaches (**Add to Chrome** before the reviews) ([practise what the step taught](#try-it-and-check-yourself)) | |
| `explain:` without `alt`, with fewer than 2 or more than 4 `lines`, or with a picture that is not an SVG in `media/shared/` | a line of an explanation over 20 words, its alt text over 200 characters |
| `explain:` that the default language has and a translation lacks (or the other way round), or with another drawing | |
| a `level`, `ai-stage`, `group` or skill id that does not exist; skills that form a cycle (two lessons each waiting for the other); two lessons with one number (`07-a`, `007-b`) | a skill used but taught by no lesson, or first taught at a higher level; a skill without a name in a language |
| `level`, `ai-stage`, `teaches`, `uses`, `platforms`, `recipe`, `practiceFirst` or a step's `only` that differ from the default language; level, stage or track ids that differ from it, or a level with another number of questions | a level with lessons but none in the track `safe`; "Where do I start?" asking fewer than 5 or more than 7 questions (over the levels with lessons) |
| a step for some devices only (`only:`) without a picture or clip of its own ([several devices](#one-lesson-several-devices)) | `only:` naming every device of the lesson; one picture shown on steps for different devices |
| a step that teaches the tabs, the back key or the address bar (`comeBack: true`, `control:`) without a version for each device of the lesson's `platforms:` (rule `control`, [same device](#doing-it-on-the-same-device)) | |
| | a step with a Do block whose text runs over 100 characters (rule `do-step`); a line 3 over 90 characters as read (rule `there`) ([three rules for authors](#see-do-your-own-test)) |

For drafts the errors are listed as reminders. For `published` lessons they fail the gate,
and the build itself refuses to publish them (so no host can serve a broken lesson).

**Its number among the open pull requests.** Two lessons may not share an `order:` in one language
(`tests/unit/content.test.ts`), but a pull request's checks see only that branch on top of main: two
new lessons on one number each pass, and main fails once both are merged (2026-12-25: lessons 49
and 50 both at 118). `npm run lessons:orders` reads the open pull requests (GitHub CLI, signed in)
and names each clash with the nearest free numbers (exit 1; exit 2 when it could not read them, a
rate limit or gh signed out: nothing was checked). Your own branch's pull request is read from your
working tree, so renumber and run it again. Run it before a lesson pull request merges, and give the
newer lesson a free number, in every language.

## 4. Review: pull request

Set `status: review`, commit, open a pull request (the template has the checklist) with the sheet
of every language attached (`npm run lesson:sheet -- <id> --lang <code> --build`, layer C). A
lesson that still has a "picture coming" card stays in `review` too, also on `main`: the public
site then shows its short version only. Reviewers:

- a **native speaker** reads it aloud: is every step one clear action? would a beginner know where to press?
- a **reader** goes through [the rubric](review/LESSON-RUBRIC.md), on their own or with an AI
  assistant and the review prompt (layer B); the FAIL lines go in the pull request;
- a **maintainer** checks facts, screenshots (test data only, nothing personal), the principles
  ([PRINCIPLES.md](PRINCIPLES.md)), the sheet and that the gate is green;
- whoever can, tries it on a phone with big text.

The lesson is ready when the [Definition of done](#definition-of-done) holds.

Preview the review build locally: `SHOW_DRAFTS=true npm run build && npm run preview`.

## 5. Publish: merge

Change `status: review` → `status: published` in the same pull request once approved. Merging to
`main` runs the gate and then the Deploy workflow ([DEPLOY.md](DEPLOY.md)): live a few minutes later.

## Translating a lesson

```bash
npm run new-locale -- es --from en          # a whole new language (once)
npm run i18n:status                         # what is missing, draft or outdated, per language
```

Each translated lesson records its source: `translatedFrom: {lang: en, source: "4b50b73d8057"}`,
the original's text by its git blob id, which no rebase changes ([TRANSLATING.md](TRANSLATING.md#check)). A
published lesson in any language but the site's default one must have it: the gate runs
`npm run i18n:status -- --strict`, which fails on one without (a translation nobody could tell is
behind). When the source text changes later, `i18n:status` marks the translation **outdated**
(work to do, not a failure). After updating it:

```bash
npm run i18n:status -- --mark es/13-send-a-photo   # the stamp → the source as it is now
```

A translation goes through the same draft → review → published steps.

## Changing a published lesson

A pull request that keeps `status: published`: the version on `main` stays live until the pull
request is merged, however long the rewrite takes. (Setting a live lesson back to `draft` on `main`
takes it off the site; back to `review` leaves only its short version.) Translations of a changed lesson show up as outdated in
`i18n:status`.

A learner who had finished the lesson keeps it finished, whatever you change
([decision 012](decisions/DECISIONS.md#012-a-finished-lesson-stays-finished)): the rows below say which steps
came in, the lesson says "Updated" beside "Done" until those were opened, and no page asks for them.

Learners' devices save steps by number. A step inserted into, removed from or moved within a live
lesson changes the numbers of the steps after it, so the same pull request adds a row at the end of
`src/lib/progress/moves.ts` (a new id; never edit a row that has shipped). Without it, a learner who
ticked the old step 3 sees the new step 3 ticked. Every language of a lesson keeps the same steps,
so one row covers them all. With saving by email on (`features.progressSync`), the server keeps the
ticks by number too: the same pull request adds a server migration that renumbers that lesson's
rows (see the note at the top of `moves.ts`). A task that gets another device's own version right
after it (`only:`) keeps its number, so its old tick stays on one device's version: the row also
copies it to the new version (`copied: [[4, 5]]`), or a learner who finished the lesson on the
other device finds it unfinished there. A unit test asks for that row. Another one
(`tests/unit/step-moves-shipped.test.ts`) lists every row in order: add the new row's line at the
end of its list (a row without one still passes, as two pull requests that add
rows may merge in either order). It fails when a listed row moves or changes; when a merge conflicts there,
main's lines stay first. On a pull request, CI also checks that main's own rows come first,
unchanged (`npm run step-moves:order`), and that every live lesson whose steps changed places has its rows and its migration
(`npm run step-moves:needed`). Steps to read added at the end move no number and need neither, unless a step
before them now serves other devices (a new one may be its other version, which gets its tick). A **task**
added at the end needs its row all the same (`inserted: [6]`; no migration, as no number moves). The same
check fails when a live lesson is gone or shows no steps any more: its address and its ticks would lead
nowhere. Meant? The pull request's note in `changes/` says so (`section: Removed`, the lesson's id in
backticks). The rows
must put each step of `main` where it is now (a step is known by its title and devices), and the new
migrations, run on an in-memory copy of the server's progress table, must leave the ticks where the rows
leave a device's. Before the pull request:

```bash
npm run step-moves:needed -- --base "$(git merge-base origin/main HEAD)"
```

### Two lessons that teach the same thing

Keep the better one and fold the other into it. Carry over what only the other one had, add
`replaces: [<old id>]` to the lesson you keep in every language, and delete the other lesson's folder
in every language (and its note in `changes/` if no release has listed it yet). The note in `changes/`
that `step-moves:needed` asks for says so (`section: Removed`, the old id in backticks). Every address
of the old lesson then forwards to the first page of the one you kept
(`src/pages/[legacy]/[...rest].astro`), so saved links and bookmarks still lead to a lesson. Its ticks
stay on learners' devices, unseen (its steps are not the kept lesson's), and a printed card skips its
number. That number stays retired: the build stops if a new lesson takes it, or the old lesson's ticks
on a printed card would land in the new one.

## Keeping facts fresh

A lesson about another company's app is out of date sooner than any other: a menu is renamed, a
free plan shrinks, an age rule or a privacy switch changes. Such a lesson says when it was last
checked:

```yaml
reviewed: 2026-12-14       # the day you compared the lesson with the real app and its help pages
```

Once that day is over 6 months old, `npm run lessons:check` lists the lesson:

```
warning  en/16-example  lesson: facts last checked on 2026-12-14, over 6 months ago: check them against the real apps and pages, then set reviewed: to that day [reviewed]
```

A lesson that shows or presses another company's app and has no `reviewed:` at all is listed too
(rule `reviewed`): it shows that app's screen (a screenshot with `credit:`, a drawing in one app's
folder of `media/shared/`), or a step with an Open key names a control of that site in bold.

It is a hint, never an error: the gate does not turn red because a day passed. To clear it, open
the sources named in the lesson's front-matter comments (`# Facts checked …`), walk through the
steps in the real app, fix what changed in **every language**, and set `reviewed:` to that day in
each language you checked. A translation keeps its own `reviewed:` day (a fork checks its own
country's facts).
