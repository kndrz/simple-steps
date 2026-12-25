# Lesson rubric: what a reader checks

`lessons:check` checks what a machine can see: every step has a kind, a `do` step has a picture
with a mark, the steps have the shape of the lesson's recipe. It cannot see whether the mark sits
on the right button, or whether a beginner understands the words. That needs a reader: a
maintainer, a native speaker, or an AI assistant with [the review prompt](../../scripts/lesson-review-prompt.md).

This page is **layer B** of the four layers a lesson passes before it is published
([LESSONS.md](../LESSONS.md#the-four-layers)). It is advice for the people who review a lesson. It
is never part of the gate, and a fork does not need it to build or publish anything.

## The points

For each step, and then for the lesson as a whole.

| # | Point | Passes when | Fails when |
|---|---|---|---|
| 1 | **Plain words** | Everyday words; a needed term (browser, address bar) is explained once. Sentences under about 20 words. Every "press X" names X in **bold**, as the screen shows it, read off a real screen (else the lesson has `unverified:`). | Jargon, abbreviations, a button named differently from the picture, "press the link that lets you…" instead of the link's words. |
| 2 | **Adult tone** | Direct and respectful, a little dry humour at most. Written for a mechanic of 35 and a pensioner of 80 alike. | "Easy", "don't worry", "even you can", praise for children, anything about age, exclamation marks. |
| 3 | **One idea per step** | A `do` step is one action (or two that belong together: type, then press Enter). A `read` step is one idea. A `spot` step is one example. | Two actions, two ideas, a step that needs scrolling twice on a phone. |
| 4 | **The picture shows where to press** | From the picture alone a beginner can say where to look and what to press (`do`), or what sign to notice (`spot`). The real address, the real button, the spot marked. Several things to press carry numbers in the order they are pressed, and the text uses the same numbers. A control is drawn as the learner finds it (the switch still on). | A grey box, an empty address bar, a mark on the wrong thing, a picture of something else than the text says. |
| 5 | **A tick only when doing** | `kind: do` only where the learner acts now, on their phone, computer or paper. A step that explains, warns or shows an example is `read` or `spot`, so it has no "I did it" tick. | A tick under an idea or a scam sign; no tick where the learner just typed or pressed something. |
| 6 | **Translation-ready** | Literal sentences; no idioms, puns or local sayings. Facts of one country only in a tip or warning listed under `country:` (the English template words them in general). No words of ours in pictures. | A joke that does not translate, a country's phone number in the main text, a label drawn into a picture. |
| 7 | **Facts dated** | A lesson about another company's app has `reviewed:` with the day the facts were checked, and its sources in a front-matter comment. | Menu names, prices or age rules without a date or a source. |
| 8 | **Never leaves the lesson tab** | A learner never leaves the lesson tab: real sites open with the Open button; addresses are practised in Try it. A step that sends the learner to a website has the key ("Open gmail.com", `open:`) and names it; another app gets the come-back card. The same in every other text: the short version names its own key (a lesson's `open:`), a tip links to the page it names (links open in a new tab). A way back names the exact control and the direction, as the screen shows it: "the square with a number at the top right", "swipe in from the left or right edge", "this lesson's tab at the top". | "Type gmail.com in the address bar" on a real step, "Open **chatgpt.com**" in the short version or a tip, "in your own browser, go to …", "go back to the lesson", "switch tabs", "swipe back" with no edge. |
| 9 | **Every reader's device** | A lesson for every device works on each: a phone, a computer, a phone's browser. Where they differ, the step says it for each in plain sentences ("On a computer, select the text with the mouse, then press Ctrl and C"; "On a phone, first open the side menu"). A drawing of a computer screen is not the phone's screen: the side menu a computer shows is closed on a phone. A lesson opened in the browser gives the browser's way, not the app's (a long press on a link opens the browser's own menu). A button is named by its word and its look, not only by its side (Windows puts **OK** on the left). | "Hold a finger on the message" in a lesson for computers too; "press your name (1)" when the phone hides it; "the arrow at the top left" for an iPhone, whose Back is at the bottom. |
| 10 | **Nothing out of order** | A warning stands on or before the step where the risk is (what not to tell AI, before the step that types to it). A step does not undo what the next one needs (signing out before the step that uses the chat list). A message built over several steps says "do not send it yet" until it is finished. A step done on paper or by hand says `away: none`, so it gets no "do it in a new tab" card. | The privacy warning on the step after the message was sent; "sign out" in step 7, "open your chats" in step 8; "Keep this lesson open: do it in a new tab" on "make up a password". |
| 11 | **The first visit** | A real website shows a stranger more than a regular sees: a cookie window, "choose an account", an app that opens instead. The step names, in sight, what the learner presses there ("A window says **Before you continue to Google**? Press **Reject all**"). A device already signed in gets its line too: the inbox opens at once, an account page asks for the password again. A code or link sent during sign-up: the step says where it arrives. | The lesson goes straight to the search field while a full-screen cookie window covers it; the cookie key only in the folded tip; "sign in" on a phone that opens the inbox. |
| 12 | **Simple first** | Ask of every step, sentence, tip and warning: does the learner need this to get the result? Is anything here fussy, fearful or busywork? A good result comes quickly; safety only where an action is truly risky, as one calm line ([LESSONS.md](../LESSONS.md#simple-first)). | A step or line that only makes the learner feel watched: cover your name with slips of paper, clean a copy first, write a made-up letter, check again "just in case"; the same warning on every screen. |
| 13 | **Check yourself** | Two or three questions on what the lesson teaches, at least one a situation ("A message asks for your card. What do you do?"). The wrong answers are mistakes a beginner really makes, and every answer, the right one too, says why in one line. Its picture sets the scene and does not answer: no tick or cross on an answer, no ring on the right one among the choices ([LESSONS.md](../LESSONS.md#try-it-and-check-yourself)). | A question about a word the steps never used; a silly wrong answer nobody would pick; a picture with a green tick on the answer; "Correct!" as the only reason. |

Points 4 and 5 are the ones beginners hit first: they stop when they cannot find the button, and
they lose trust in a tick that means nothing.

## How a maintainer runs the review

1. Make the sheet and the review pack:

   ```bash
   npm run lesson:sheet -- <id> --lang <code> --build
   ```

   It writes `.cache/lesson-sheets/<code>-<id>.png` (every page on a phone, light and dark) and
   `.cache/lesson-review/<code>-<id>/` (each step's kind, words and picture, and the prompt as
   `PROMPT.md`). The pack has no alt text on purpose: it says where the mark is, and the reviewer
   must find that from the picture.
2. Give **only that folder** to a reviewer: an AI assistant you already use (paste `PROMPT.md`,
   attach `steps.md` and the `step-*.png` files), or a person who has not seen the lesson. No keys,
   accounts or services are part of this project; use what you have.
3. Read the table it returns. A FAIL on "where do I look or press" means the picture or the text
   changes. A FAIL on the tick means the step's kind is wrong.
4. Put the table (or its FAIL lines) in the pull request, next to the sheet. It is advice: the
   maintainer decides, and an AI reviewer sometimes flags a step that is fine. Say why you keep it.
5. Before the pull request merges (or auto-merge goes on): `npm run lessons:orders`. Its checks see
   only this branch on top of main, so a lesson number another open pull request also takes passes
   here and breaks main later; the command names the clash and the free numbers near it.
6. The same mistake found twice becomes a rule: a check in `lessons:check` (layer A) when a machine
   can see it, otherwise a line in this rubric. That is how one lesson's mistake is fixed for all
   lessons after it ([USER-TESTING.md](../USER-TESTING.md) feeds this list too).

## A clarity round: four readers

Once in a while every published lesson is read again, step by step, by four readers at once
(people, or AI assistants given the rendered step and its picture), one for each way the site is
used:

| Reader | Reads on | Looks out for |
|---|---|---|
| a 45-year-old car mechanic who never used AI | an Android phone, the same one he does the task on | vague words, a button he cannot find |
| a 55-year-old office worker who uses email at work, afraid of breaking something | a Windows computer | a phone-only step, anything that cannot be undone |
| a 60-year-old with weaker eyes | an iPhone, text at 150 % | a mark too small to see, the action below the first screen |
| an adult for whom the site's language is a second language | a phone | idioms, long sentences, "it" with two meanings |

Each step gets: what the reader would do, where they hesitate, and **MAJOR** (they would get stuck,
do the wrong thing or leave the lesson) or **MINOR** (it slows them down). Each picture: the real
address, the real button, the spot marked, the same as the text, the same as the device. MAJOR
findings are fixed with a rule where a machine can see them (layer A), else a point above. The
loop ends after two rounds in a row with no MAJOR finding. Round 1 (2026-12-18): 21 MAJOR, all
fixed or turned into rules; its board is [clear-r1.webp](clear-r1.webp). Round 2 (2026-12-19) first trimmed
every step to its letter budget, then read again: 41 MAJOR, all fixed (most were a phone's real
menu, the computer way in sight, and a first visit: a cookie window, a device already signed in),
new rule `first-visit`; its board is [clear-r2.webp](clear-r2.webp). Round 3 (2026-12-20): 19 MAJOR, new rules
`mark-on`, `switch-state`, `mac-keys`; [clear-r3.webp](clear-r3.webp). Round 4 (2026-12-22) first checked the outside
review of round 3 on the built site, then read again: 34 MAJOR, 30 fixed (the other 4 need a layout
change: the way back on a phone), new rule `skip-in-tip`; [clear-r4.webp](clear-r4.webp). Round 5
(2026-12-22) checked the outside review of round 4 the same way, then read again with a fifth
reader, a checker: 25 MAJOR, 24 fixed (the other is the way back from another app, a layout
change); most were a task that sent the learner past its tick, so the lesson could never be
finished: new rule `skip-unfinished`; [clear-r5.webp](clear-r5.webp). Round 6
(2026-12-22) checked round 5's outside review (15 of 15 fixed), then read again with extra care for
one learner on one device from the first step to the end: 23 MAJOR, 19 fixed (open: the tab to work
in is named only in Help on a phone, and lessons 23 and 25 draw a phone for a computer); most were a
task some learners cannot do (no microphone, no photo, no message to check): new rule `may-lack`;
[clear-r6.webp](clear-r6.webp).

