# Decisions

Each decision lists the options that were weighed (see the briefs next to this file, or the notes
under the table) and how hard it is to undo. The maintainers can revisit any of them.

| # | Date | Question | Pick | How decided | Undo |
|---|---|---|---|---|---|
| 001 | 2026-12-13 | Login + where progress lives | **B**: lessons always open, progress on the device, optional "save progress" with a 6-digit email code (self-hosted, EU), printable progress card fallback. Stack: Astro static, `content/<lang>/`. | Structured review of options A-D, unanimous | Low: login can be made required later |
| 002 | 2026-12-13 | Licenses | **A**: MIT (code), CC BY 4.0 (lessons). Third-party screenshots excluded, own NOTICE. | Structured review of options A-C, unanimous | High after outside contributions |
| 003 | 2026-12-13 | Lithuanian name + address | **Ir aš moku** ("I can do it too") on `irasmoku.denaskinderis.lt`; the project name stays Simple Steps (forks pick their own local name). | Maintainer | Low |
| 004 | 2026-12-15 | How lessons are placed and ordered; one lesson for several devices | **Levels and topics as two fields** (four levels, a separate AI ladder, eight topics, skills a lesson teaches and uses) and **one lesson for several devices** (the device in the address; asked once since [011](#011-ask-the-device-once)). [Below](#004-levels-topics-and-devices). | Review council of four independent reviewers, 4 of 4 in favour | Medium: two fields can be merged into one ladder by a script |
| 005 | 2026-12-15 | How a learner practises on a screen | **Our own look-alike screens** ("Try it": browser, search, app store, phone home screen, settings; every word from `practice.yaml`) and 2 to 3 picture questions ("Check yourself"), feedback only, nothing stored. [Below](#005-practice-screens). | Review council of four independent reviewers, 4 of 4 in favour | Low: a lesson can drop its `practice.yaml`; nothing is stored |
| 006 | 2026-12-16 | How every future lesson is made good, not only fixed one by one | **Step kinds and recipes**: every step is `do`, `read` or `spot` and the tick follows the kind; every lesson names one of four recipes; four layers before publishing (machine rules in the gate, a phone sheet in the pull request, an advisory review rubric, tests with real beginners). [Below](#006-step-kinds-and-recipes). | Short review council of two independent reviewers, 2 of 2 in favour of option A | Low for recipes (warnings only); medium for kinds (a script can map them back to a tick switch) |
| 007 | 2026-12-16 | The Lithuanian site's own address | **`irasmoku.lt`** replaces `irasmoku.denaskinderis.lt` (still GitHub Pages, still hidden from search engines until launch). | Maintainer | Low: point `url` and the Pages domain back |
| 008 | 2026-12-18 | Too much to read; a hook of trying and a sense of getting somewhere | **C: less reading first, Try it first where it is cheap**: one action in sight per step, the rest in one "Help" fold; a budget in letters per language; the Start key first on a lesson's page; "You can now: …" at the end, from `teaches:`; `practiceFirst:` piloted on lessons 5 and 22. [Below](#008-less-reading-a-clear-win). | Review council of three independent reviewers, 3 of 3 for option C | Low: the fold, the order and the flag are markup and one front-matter line; the budget is a hint |
| 009 | 2026-12-19 | Where a Try it may sit when a lesson's steps to do are separate tasks | **A Try it on the step it practises**: in a `how-to` (one task) it stays before every step to do; in an `app-tour` or a `stay-safe` lesson (each step to do a task of its own) it may sit on any step to do and practises that step. [Below](#009-a-try-it-on-the-step-it-practises). | Maintainer (the review council was not available; reversible) | Low: one condition in `lessons:check`; the practices can move or go |
| 010 | 2026-12-20 | What to take from Duolingo, and what to leave | **The teaching loop, not the retention game**: Check yourself on every lesson, with answers in a mixed order and a reason on each; a missed practice task comes back once; one task "on your own" at a lesson's end; a first right answer within a minute of "Start here"; a Practise page with a quick look back after 1, 7 and 30 days. No streak, weekly count, points, lives, reminders or mascot. [Below](#010-the-teaching-loop-not-the-retention-game). | Maintainer, from two independent studies compared side by side (the review council was not available; reversible) | Low: each part is a page, a key in `practice.yaml` or one local field; the look back can be switched off without losing progress |
| 011 | 2026-12-24 | Ask "Which device do you have?" on every lesson, or once | **Once**: the first lesson that needs it asks, the answer is kept on the device (one phone and one computer per learner) and later lessons open that device's steps; every lesson keeps "Not your device? Choose another". [Below](#011-ask-the-device-once). | Maintainer | Low: one local key; without it every lesson asks again |
| 012 | 2026-12-26 | Does a finished lesson stay finished when we rewrite it | **Yes, with the label "Updated"**: a lesson once finished counts as learned whatever we change in it later, and no page leads back to it; the lists, its first page and My progress say that it changed, until its new steps were opened. [Below](#012-a-finished-lesson-stays-finished). | Maintainer | Low: one condition in `src/lib/progress/state.ts` |
| 013 | 2026-12-28 | What a newcomer sees before the first task | **Half a minute on what the site is first**: "Start here" opens "Before you start" (what the site is, why, what you learn, how a lesson works), whose one key opens the first practice; the first right answer still comes after two presses. The first practice says it is a pretend chat with a friend. [Below](#013-say-what-the-site-is-before-the-first-task). | Maintainer | Low: point the home key back at the first practice |
| 014 | 2026-12-29 | How a newcomer finds where to start | **A start flow**: "Start here" asks three questions, one a page (phone or computer, how much you know, what to learn first) and suggests three lessons; beginners get "How this website works" first. Replaces "Before you start" and the first practice at once ([details](#014-a-start-flow-three-questions-then-three-lessons)) |

## 004: levels, topics and devices

Decided on 2026-12-15 by a review council of four independent reviewers, 4 of 4 in favour. The
model as built: [CURRICULUM.md](../CURRICULUM.md).

**(a) Levels and topics, two separate fields.** Every lesson has a level (how far along: start,
everyday, confident, advanced) and a topic (what it is about). Skills with AI have a ladder of their
own (understand, ask, check, create, delegate). The other option was one ladder of six rungs that
mixed the two. Why two: they can always be turned into one ladder by a script, while splitting one
ladder into two needs a person to judge every lesson again. And a lesson about email can be for a
first-timer or for someone who writes to clients.

**(b) One lesson for several devices.** `platforms:` on a lesson names its devices; a step that
differs by device is written once per device, as a step of its own with `only:` and its own
picture. The learner picks the device once; it is part of the address (`/lessons/<id>/iphone/`) and
is never stored, so the privacy allow-list did not change. A lesson for one device only is still
possible. Why: one lesson to write, translate and check instead of near copies, and a step number
keeps one meaning everywhere (progress, the card, picture names).

**(c) The council's conditions, and how they were met.**
- Levels live in a content file, not in code: `content/<lang>/levels.yaml`.
- Lesson ids go past 99 first: up to four digits (`100-…`), done before the rest, with room on the
  progress card and the server for a thousand lessons.
- Counts, where to continue, finished, the print sheet and the progress card follow the device's own
  list of steps, with tests: unit tests, and browser tests with JavaScript on and off, including
  restoring from the card (`npm run devices-e2e`, part of the gate).

**The research behind it** was a quick web pass that mostly read search summaries, so it is a
starting point, not a review. Digital-skills frameworks ([DigComp](https://joint-research-centre.ec.europa.eu/scientific-activities-z/education-and-training/digital-transformation-education/digital-competence-framework-citizens-digcomp_en),
[Essential Digital Skills](https://www.gov.uk/guidance/the-essential-digital-skills-framework-guidance-and-resources),
[Northstar](https://www.digitalliteracyassessment.org/features), Learn My Way, Senior Planet) start
with the device, then communicating, finding things and services, and run safety through every
level instead of keeping it for the end. DigComp 3.0 has four levels (Basic to Highly advanced);
that came from summaries of the official pages and is still to be checked in the full text.
AI-literacy ladders (UNESCO, [Clemson](https://media.clemson.edu/otei/AI-literacy-framework-v1.pdf),
[EDUCAUSE](https://er.educause.edu/articles/2024/6/a-framework-for-ai-literacy)) grade judgment
(checking, privacy, when not to use AI) as much as technique; none covers agents. Worked examples
helped older adults learn as well in less time ([van Gerven et al., 2002](https://cris.maastrichtuniversity.nl/files/73011680/merrienboer_2002_cognitive_load_theory_and_aging.pdf));
no study was found on one step per screen or on practice screens versus screenshots, so that part is
our own reasoning.

**Still open:** practice tasks on real screens (look-alike screens instead: [005](#005-practice-screens)); a real photo or screenshot for every step; and
"remember my device", which would need a new stored value and so is a separate decision for the
maintainers (decided in [011](#011-ask-the-device-once)).

## 005: practice screens

Decided on 2026-12-15 by a review council of four independent reviewers, 4 of 4 in favour. How it
works and how to write one: [LESSONS.md](../LESSONS.md#try-it-and-check-yourself).

**What was picked.** A learner practises on a screen of our own that looks like the kind of app the
lesson is about (no logo, made-up addresses, every word from the lesson's `practice.yaml`, so it
translates like a step). The tasks are press, type and choose; each try gets a plain answer and a
hint is one press away. Nothing is counted, stored or sent, and the steps work without it. After
the lesson, two or three picture questions; each answer says right or not, and why.

**Why not the other options.** Pressable spots over real screenshots of other companies' apps, and
a practice chat that looks like an AI app, were weighed and left out of v1:

- **Settled on 2026-12-23: a scripted example of a chat, yes; a chat box, still no.** The owner asked for
  practice of the whole loop (take a screenshot, give it to AI, ask what to press, press it), so the
  screen `ask-ai` shows a chat whose question and answer are written in `practice.yaml`. Nobody types
  into it, nothing is sent, no AI runs, it carries no company's name, and a line on it says the answer
  was written in advance (`note:`, required). What was weighed before: [LEGAL-CHECKLIST.md](../LEGAL-CHECKLIST.md#avoid-in-v1)
  lists an AI chat box under "Avoid in v1": a chat that answers like an AI may have to say it is
  not one (AI Act, Art. 50) and gives the site a new purpose. That still holds for a chat that takes
  the learner's own words.
- **TODO (needs the maintainers' OK): pressable spots over third-party screenshots.** The same list
  avoids "editing third-party UIs in screenshots". The screenshots are shown under the quotation
  exception; making their buttons pressable turns a quote into an imitation of the app.

Either can come later as another `screen:` in `practice.yaml` without changing the lessons that
use the others.

## 006: step kinds and recipes

Decided on 2026-12-16 by a short review council of two independent reviewers, 2 of 2 in favour of option A. How to write with
it: [LESSONS.md](../LESSONS.md#step-kinds), [recipes](../LESSONS.md#recipes) and
[the four layers](../LESSONS.md#the-four-layers).

**The problem.** A step that only showed a scam sign had an "I did it" tick. The tick was a switch
every author had to remember to turn off (`confirm: false`), so one forgotten line put a
meaningless tick on a page, and nothing could say which steps needed a picture that marks the spot.

**What was picked (A).** Every step names what it asks of the learner: `do` (act now; only these
have the tick), `read` (an idea or advice) or `spot` (an example to recognise). The rules follow
the kind, by structure, not by word lists: a `do` step needs a picture or clip that marks the spot
(or the Try it screen), a `spot` step a picture that marks its signs, a `read` step stays short.
Every lesson names one of four recipes (`how-to`, `stay-safe`, `understand`, `app-tour`); a lesson
that leaves its recipe's shape gets warnings, never errors, so a good exception still ships.
`new-lesson` writes the steps of the chosen recipe. Kinds and recipes are ids, the same in every
language. Around the machine rules: a phone sheet of the lesson in every lesson pull request, a
review rubric and prompt for maintainers (advice, never in the gate, no keys or services), and
testing with real beginners; a mistake found twice becomes a rule.

**Why not the other options.**

- **B: keep `confirm:`, turn the tick off by default and add checks.** Smaller, but the author
  still has to remember a switch; it only swaps which way a lesson goes wrong.
- **C: A without the review rubric.** An AI review gives different answers from run to run and
  costs tokens, so it never goes into the gate. But only a reader can tell whether a mark sits on
  the right button, so the rubric stays as advice for maintainers (layer B), with no keys or
  services in the project, and a fork never needs it.
- **Fewer kinds than first proposed.** `try` and `real` were dropped: a Try it screen comes from
  `practice.yaml` and sits on a `do` step (the check makes them agree), and "do it for real" is a
  `do` step. Recipes are warnings, not errors, until more lessons show which shapes hold.

**Undo.** Recipes are warnings only and can be dropped. Kinds can be mapped back to a tick switch
by a script (`do` → tick), as `npm run migrate:step-kinds` did the other way.

## 008: less reading, a clear win

Decided on 2026-12-18 by a review council of three independent reviewers, 3 of 3 in favour of
option C. How it shows: [DESIGN.md](../DESIGN.md#screens) (step page, a lesson's first page, end of
lesson); how to write for it: [LESSONS.md](../LESSONS.md#less-to-read) and
[recipes](../LESSONS.md#recipes).

**The problem.** "Are we not putting too much text for people?" A step of lesson 1 on a 390px
phone showed 115 words in six blocks, about half of them lines the site adds (both ways between
the tabs, "If you opened another app", "Show me how", the tip); a lesson's first page showed 130
before its Start key. And learners should try something early and feel they got somewhere.

**What was picked (C).** A, then the hook where it is cheap:

- **One action on top.** A step shows its title, picture, text, Open key, warning and "I did it,
  next". The rest waits in one `<details>` after the text, whose key names what is inside
  ("Help: tabs and tip"). On the Open key's own step the way back stays in sight (real-user
  feedback of 2026-12-17); later steps say only which tab, with "Tab gone? Open … again".
- **A budget in letters, per language** (`meta.textBudget`), a hint in `lessons:check` until the
  Clarity loop has trimmed the steps to it, then an error (`meta.textBudgetStrict`). Letters, not
  words: Lithuanian says in about 30% fewer words what English says.
- **Start first.** A lesson's first page puts its Start key on the first screen of a phone, the
  short version right under it.
- **A win without a score.** No "You did X" line after each step (112 new lines per language, and
  it reads as praise); the tick, the stones and "Good." stay. The end page says "You can now: …"
  with the names of the skills in `teaches:` (required now) and links the printable progress card.
  No streak, points or badge.
- **Try it first, as a pilot.** `practiceFirst: true` opens a lesson with its practice on step 1.
  Lesson 5 already did; lesson 22's practice moved from step 6 to step 1. Decision 006's order
  rule still holds: nothing is done for real before it is practised. New lessons of the first
  level that can practise open this way (a recipe hint, not a rule).

**Why not the other options.**

- **A alone (fold and trim only).** Right for the steps, but it leaves out the owner's wish for a
  hook of trying something.
- **B (every lesson opens with a Try it).** Only 2 of 23 lessons have a practice screen: 21 new
  ones per language before anything ships, about half of them a mock AI chat box that decision 005
  keeps out of v1, and a reversal of "the answer first" for people without the habit of "just try it".
- **A hard 30-word cap.** No study gives a number; one action per step would turn some lessons'
  8 steps into 13, and a cap in words fails translations that pass in Lithuanian.

**Watch.** Whether learners find the folded help when they are lost (the USER-TESTING questions
about leaving and coming back); whether the budget's hint count falls between Clarity rounds;
whether cut tips survive inside the fold.

**Undo.** Low. The fold and the order of a lesson's first page are markup; the budget is a hint
until a language sets `textBudgetStrict`; `practiceFirst` is one front-matter line (lesson 22's
practice can move back to step 6).

## 009: a Try it on the step it practises

Decided on 2026-12-19 by the maintainer; the review council was not available, and the choice is
easy to undo. How to write with it: [LESSONS.md](../LESSONS.md#recipes) and
[Try it](../LESSONS.md#try-it-and-check-yourself).

**The problem.** Decision 006's order rule said: in a lesson with a Try it, no step to do comes
before the practice, so nobody does the task for real before practising it. That fits a lesson
that walks through one task (create an email address). It does not fit a lesson whose steps to do
are each a task of their own. In the ChatGPT lesson the best thing to practise is the switch that
stops AI training on your chats, step 6; steps 1 to 5 (open it, sign up, ask) are other tasks. The
rule refused a practice there, and the extension lesson had to put its practice of "look at who
made it" (step 4) on the step that opens the store (step 3). The recipe table even listed "its
privacy settings, Try it" as the shape of an app tour.

**What was picked.** The rule is about one task: nobody does a task for real before practising
that task.

- `how-to` (and `understand`, or a lesson without a recipe): one task from start to end. The Try
  it stays on the first step to do; a step to do before it is an error. `practiceFirst:` still
  needs the practice on step 1.
- `app-tour` and `stay-safe`: every step to do is a task of its own. The Try it may sit on any
  step to do, and it practises that step: its buttons, its words, its order. The same step is then
  done for real, with its Open key or its text. Earlier steps to do are other tasks.
- The rule counts along each device's own steps (`only:`), as the learner walks them.
- On such a later step, the line "Do this step in the ChatGPT tab." moves from under the title to
  the top of the step's text, after the practice ([DESIGN.md](../DESIGN.md#screens)).

**Why not the other options.**

- **Keep the rule and turn the earlier steps into steps to read.** Opening ChatGPT and asking a
  question are real tasks; making them "read" steps would take away their tick and their Open key.
- **Drop the rule.** A how-to would then let a learner create the account first and practise the
  same thing afterwards.

**Undo.** Low. One condition in `lessons:check` (`TASK_PER_STEP` in `src/lib/lesson-check.ts`); a
practice that relies on it can move or go, and nothing is stored.

## 010: the teaching loop, not the retention game

Decided on 2026-12-20 by the maintainer, from two independent studies of Duolingo's published
research, product posts and criticism, compared side by side. How to write questions with it:
[LESSONS.md](../LESSONS.md#try-it-and-check-yourself).

**The question.** Duolingo is the best-known app for learning in small steps. What of it helps an
adult of 40 to 60 who is not at ease with technology, on a static site without accounts, ads or
tracking?

**What was picked.** Its way of teaching: try, hear at once why an answer is right or not, try
again, recall it after a gap, then do it alone.

- **Check yourself on every lesson.** Two or three questions; the answers stand in a mixed order
  that is the same in every language; every answer says why; a picture never shows the verdict.
- **A missed task comes back once.** A Try it task that needed the hint or a second try returns at
  the end of the practice. Remembered only while the page is open.
- **One task on your own.** A lesson's end page may name one more task of the same kind, with
  another example, to do without the steps (`own:`). No tick, nothing stored.
- **A first right answer within a minute.** "Start here" opens a practice task at once. The start
  question asks what the visitor wants to do (at most four tasks) and no longer about email.
  "Where do I start?" stays.
- **A Practise page and a quick look back.** Every practice and every Check yourself on one page.
  When a learner comes back a day, a week and a month after finishing a lesson, one plain link
  offers that lesson's questions again. It is offered only when they are already here, one lesson
  at a time, with no count of what waits. The site remembers on the device when a look back was
  opened; that is never sent anywhere.

**What was left out, and why.**

- **Daily streaks, freezes and a weekly count.** Studies outside Duolingo find that a broken
  streak makes people stop, and that being reminded of it makes it worse. The numbers in favour
  are Duolingo's own engagement figures, from people who chose a daily app; none are about adults
  who are unsure with technology. A weekly "1 of 2" still shows a shortfall. Decision
  [008](#008-less-reading-a-clear-win) stands: no streak, points or badge.
- **Points, leagues, lives or energy.** They reward how much, not how well, and they punish the
  learner who needs the most practice.
- **Reminders, a mascot, sound and confetti.** Reminders need a server and another company's
  service; the rest does not fit the adult voice.
- **Testing out of a lesson.** Nothing is locked, so there is nothing to test out of.
- **A second suggested route** (bundles of lessons). The walking order is the one route.
- **Counting visitors to compare versions.** The site tracks nobody. Changes are tried with a few
  consenting beginners ([USER-TESTING.md](../USER-TESTING.md)), including one task done alone some
  days later.

**Later, not now.** A calendar reminder the learner sets themselves (first as a line on the printed
card, after a test with beginners); one row of stones across a level; a page at the end of a
level; earlier skills woven into later lessons' practices.

**Changes to earlier decisions.** None to 008. Decision 005 said nothing of a practice is stored;
that still holds for answers and mistakes. The one new stored value is, per lesson, how many look
backs were opened (at most three) and when the last one was, on the device only
([SECURITY-MODEL.md](../SECURITY-MODEL.md)).

**The sources that carried it.**
[Spaced testing helped older adults as well as younger ones](https://pmc.ncbi.nlm.nih.gov/articles/PMC4480221);
[retrieval practice helps on new problems, 122 experiments](https://pubmed.ncbi.nlm.nih.gov/29733621/);
[a broken streak ends the habit](https://www.colorado.edu/business/news/2023/04/20/research-streaks-marketing-tech-barasch);
[learners on streak stress and point farming](https://ar5iv.labs.arxiv.org/html/2203.16175);
[Duolingo on feedback that explains](https://blog.duolingo.com/explain-my-answer-now-free/) and on
[why lives hurt beginners](https://blog.duolingo.com/duolingo-energy/) (company posts, no method
published). Nothing was found on these mechanics for adults who are new to technology, so the
return-visit task in user testing is the real check.

**Watch.** Whether the look back reads as an exam (then: reword or switch it off); whether learners
find the Practise page; whether the first practice is too easy for a visitor who came for AI (the
"Jump straight in" link and the list stay on home).

**Undo.** Low. The mixed order is one function (`answerOrder` in `src/lib/practice.ts`); `own:`
and `variant:` are optional keys; the Practise page is one page; the look back is one local field
that can be ignored.

## 011: ask the device once

Decided on 2026-12-24 by the maintainer, closing what [004](#004-levels-topics-and-devices) left open.

**The question.** Every lesson with steps per device asked "Which device do you have?" again. A
learner with one phone answered the same question lesson after lesson; someone new does not yet
know that the answer never changes, and each time it stood before the steps.

**What was picked.** The first lesson that needs to know asks; the device pressed is kept on this
device, for this learner, and a later lesson whose devices include it opens that device's steps at
once (the page that asks is replaced, so Back still leads where the learner came from). A phone and
a computer are kept apart, so someone with an Android phone and a Windows laptop is asked once for
each; a lesson for both (lesson 0) takes the one of the kind the page is read on (phones always say
what they are, so a browser that does not is a computer's: Android picked on a phone-only lesson
never takes the laptop's place in lesson 31; read on a kind nothing is kept for, a lesson with steps
for that kind asks). An iPad or an Android tablet asking for the desktop site is the tablet, by its
touch screen, in every place that reads the browser's device (`browserDevice`). Under the devices, one line says the answer is kept and can be changed on any lesson, and
"Not sure which one you have?" unfolds how to tell them apart, with the device the page seems to be
read on. "Not your device? Choose another" on each device's page asks again (`#choose`), and the new
pick replaces the old one. A learner who walked a device's own steps before this was kept is not
asked either: the steps seen tell the device, as they already did for "You were here last time"
(`fromProgress`). A small script before the question (`public/device-wait.js`) keeps it out of
sight while the page goes on to the kept device, so it does not flash. How it works: `src/lib/progress/my-device.ts`, `src/scripts/my-device.ts`.

**What stays.** The address still names the device, so a shared link or a bookmark opens the same
steps for anyone, and without JavaScript each lesson asks as before. The stored value is one local
key (`<siteId>:device:v1`, [SECURITY-MODEL.md](../SECURITY-MODEL.md)), written when the learner
presses a device or their steps seen tell it; it is never synced, printed or under a word code, and it goes with the learner or
their progress. The privacy notice and [ROPA.md](../ROPA.md) name it.

**Next lesson.** The one "next lesson" rule passes over a lesson for none of the devices the learner
has (`notForMine`): after lesson 23 on a laptop, 25 comes next, not the phone-only 24. A lesson
under way is never passed over, and when only such lessons are left, one of them still comes.

**Left out.** Asking on home or before "Start here": the first thing a newcomer does stays a
practice, not a question ([010](#010-the-teaching-loop-not-the-retention-game)). Picking from the
browser alone: someone may read about their phone on a computer, so the browser's guess is only a
hint and a tie-breaker.

**Undo.** Low. Drop the script and the key: every lesson asks again, and nothing else reads it.

## 012: a finished lesson stays finished

Decided on 2026-12-26 by the maintainer, after the whole review of that day.

**The question.** From 23 to 26 December twenty-six lessons were rewritten whole. Their old steps went
out with the ticks on them (`src/lib/progress/moves.ts`), so whoever had finished such a lesson found
it at "Reached the end" with no task done, and home, the lists and My progress led back to it. Progress
of 23 finished lessons, saved by the site as it was on 22 December, showed 3.

**What was picked.** A lesson once finished is learned. It stays finished whatever we change in it
later: written anew, a step put in the middle, a task added at its end. The device notes which steps
came in after its end (`added`, from the step moves) and does not ask for them, so no key leads back,
and the printed card and the account say finished too. So that it can be seen that something is new,
"Updated" stands beside "Done" in the lists and beside "Finished" on My progress, the lesson's first
page says it in a sentence, and My progress says how many there are. All of it goes once the new steps
were opened. Lessons changed before devices noted this came back as finished with the same change
(`noteAdded`).

**What stays.** A task skipped is still asked for while it is in the lesson: that lesson was never
finished. After a whole rewrite its old tasks are gone and nobody can tell any more which one was
skipped, so an end reached counts as finished there.

**Left out.** Asking learners to do a rewritten lesson again: they came for the skill, and they have
it. A list of what changed: opening the lesson shows it. The label on home and on the printed card:
home has one sign per lesson, and paper cannot follow later changes.

**Undo.** Low. `state.ts` › `skippedTask` is the one place that passes over the new steps. Without it
such a lesson asks for its new tasks again; what devices noted stays unused.

## 013: say what the site is before the first task

Decided on 2026-12-28 by the maintainer.

**The problem.** "Start here" opened lesson 23 at its practice at once (decision 010). A newcomer's
first screen was a stranger, Ana, asking "Are you coming on Saturday?", with no word on what the site
is, why it exists or how it works. Succeeding first only helps when the learner knows what they are
doing and why.

**The decision.** "Start here" opens a short page, "Before you start" (`/welcome/`): what the site is,
why, what you will learn and how a lesson works, in half a minute of reading. Its one key opens the
same first practice, so decision 010's measure holds: "Right." after at most two presses on the
site's own keys, under a minute (`tests/e2e/first-win.spec.ts`). The practice's step 1 now says that
it is a pretend chat with a friend, Ana, who invites the learner over, and that nothing is sent.

**Undo.** Low: point home's key back at `start.first` step 1 (`src/pages/[...lang]/index.astro`);
the page can stay or go.

**Later the same day: AI first.** The maintainer: people come to learn what AI is and how to use it;
the rest are side topics, and typing a reply to Ana teaches the wrong first thing. The first task is
now lesson 5's step 1, a drawn AI chat whose question is already written: the learner presses Send
and reads the answer, written in advance and said so on the screen (`messages` screen with `draft:`,
`reply:`, `note:`). Lesson 5 is a `start` level lesson now, and lesson 23 stays in the list and in
the start question. "Before you start" became two chat bubbles ("What is AI?" and its answer), one
line of promises and the key; the rest is folded or cut. Home features no lesson any more (it was
lesson 5). Undo: `start.first` back to `23-type-text` in `site.config.yaml`.

## 014: a start flow, three questions, then three lessons

**Date:** 2026-12-29. **Status:** accepted (the maintainer picked it from three mock-ups).

**The problem.** "Start here" opened "Before you start" and then lesson 5's first task (decision 013).
The maintainer: the first lesson should be how to use the website, and a newcomer should be led by
what they use, how much they know and what they are curious about. One fixed first task fits nobody
in particular.

**The options** (mock-ups, 2026-12-29). A: three questions, one a page, then "Your start" with three
lessons. B: the three questions on one page, the suggestion under them updated as you answer. C:
"How this website works" first, the questions at its end.

**The decision.** A. One decision a screen suits a beginner; it works without JavaScript and stores
nothing (the answers are in the address); beginners still learn the site first, as its first
lesson, and an experienced visitor is not made to. The questions use what the site already has:
the levels' everyday words (`ladder`, `canAlready`) and the tasks of `start.choices`; the lessons
follow the walking order (`startPath`). "Before you start" (`/welcome/`) and `start.first` are gone;
`tests/e2e/start-flow.spec.ts` replaces the first-answer-within-a-minute test.

**Not done (yet).** "Next lesson" at a lesson's end still follows the walking order, not the three
suggested: remembering them would store more than finished steps on the device.

**Undo.** Medium: home's key back to a lesson's step 1 (`src/pages/[...lang]/index.astro`); the flow's
pages can stay as a link.
