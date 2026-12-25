# UX audit checklist: the whole journey

The gate looks at one page at a time: every step fits, nothing is cut off, axe finds nothing. What it
cannot see is what a learner meets **between** pages: the same question asked again, a choice that
is forgotten, a "next lesson" that does not fit their device, a pattern that works one way in lesson 23
and another way in lesson 25. This checklist is for those. Use it before a release, after a change
to the player or the lesson pages, and when a batch of lessons lands. A real beginner still finds
more ([USER-TESTING.md](USER-TESTING.md)); this is what we can catch ourselves first.

## How to run an audit

1. Build and walk: `npm run build:test && npm run ux:walk` (`scripts/ux-walk.mjs`). A new learner
   starts on home and presses only the site's own way on (the giant key, the amber key, "Next
   lesson") through seven lessons in a row, on an iPhone (320, 390), Android phones (320, 360, 390)
   and a Windows laptop (1366 × 768). It writes `.cache/ux-walk/summary.md` and a screenshot of every
   screen it flags. Run it once more with `--scheme dark`, and once from another door, for
   example `--from /lessons/00-how-to-use/` or `--from /en/`.
2. Do the journeys by hand that the script does not (section B below): leave mid-lesson and come
   back, switch the language on a step, use the browser's Back, open "Stuck?" and the bigger picture.
3. Read the flagged screenshots and the journeys against every line of section A. Each finding gets
   a line in the findings file: where (lesson, step, device, size), what the learner meets, which
   heuristic, how bad, and a screenshot.
4. Rank: **MUST** (stops the learner or sends them the wrong way), **SHOULD** (costs a learner time
   or trust on every lesson), **COULD** (polish). A problem met on every lesson outranks a worse one
   met once.
5. Before fixing, check the open pull requests: another branch may already own it.

## A. Heuristics

Nielsen's ten usability heuristics, in this site's words, then the journey checks they lead to.

### Nielsen's ten

1. **Show where the learner is.** Every screen says which lesson, which step of how many, and
   whether the last press worked (the tick's "Good.", the stones, the tab's name "3/8").
2. **Speak the learner's language.** The words on screen are the words on their device: the app's
   own button names, their phone's, not ours; no technical word without its plain meaning.
3. **A way out and a way back, always.** Every screen has a way on and a way back that are plain
   links; an overlay closes with its own key, with Escape and with the browser's Back.
4. **The same thing looks and works the same everywhere.** A key, a sheet, a picture, the
   device question: same place, same words, same behaviour in every lesson.
5. **Prevent the error rather than explain it.** Nothing leads somewhere it does not fit (a phone
   lesson on a laptop, a step for the other phone).
6. **Recognition, not recall.** The learner never has to remember what a past screen said, which
   device they picked, or where they stopped: the site remembers it and shows it.
7. **Fast for the one who knows.** The short version first, nothing locked, a skip on every step;
   someone who came for one lesson gets there in one or two presses.
8. **One main action per screen.** One amber key; everything else plainer. Two equal ways on is a
   question the learner did not ask.
9. **Help to recover.** A wrong answer or a lost tab says what to do now, in one line, in sight.
10. **Help is where it is needed.** "Stuck?" on every step, and its help is this step's own.

### Journey checks

- [ ] **Asked once.** No question is asked twice on one device: which device, who is learning, the
      come-back card. The walk flags a device question met more than once.
- [ ] **Remembered.** What the learner chose (device, language, text size, closed cards, ticks)
      is still chosen on the next lesson, after a reload, and the next day.
- [ ] **Fits the device.** "Next lesson", the lists, the start question and the check questions
      offer only what works on the device the learner is on, or say plainly that it is for another
      one. The walk flags a next lesson with no version for its device.
- [ ] **The same pattern between lessons.** A lesson that asks for the device asks at the same
      place (its first page), never between two steps; the end of every lesson looks the same; a
      "Try it" behaves the same in every lesson.
- [ ] **Overlays and zoom.** The bigger picture opens **fitted to the screen's width**, whole, then
      grows on request; nothing is cut at its sides on opening; its keys never cover the picture. Every sheet ("Stuck?",
      "Explain it simply", "Show me how") closes and gives the focus back to its key. The walk flags
      a picture that opens cut.
- [ ] **Nothing behind a fixed bar.** Scrolled to the end, nothing on the page stays under Back /
      Next or any bar stuck to the screen. The walk checks every screen.
- [ ] **No dead end.** Every screen has a way on: the end of a lesson leads to the next one, a
      draft lesson to the next written one, the last lesson to the list. The walk flags a page
      without one.
- [ ] **The next step is clear.** One main (amber) key on the first screen, and its words say where it
      leads. The walk flags two.
- [ ] **Progress and resume.** Leave mid-lesson by "Lessons", by closing the tab and by Back; home,
      the list, the lesson's first page and "My progress" all lead back to the same step, and the
      list shows the lesson under way without a long search.
- [ ] **Language switching.** Switching on a step keeps the step, the device and the ticks; a lesson
      not translated says so once and keeps the way on.
- [ ] **Dark mode.** Every screen of the walk, the overlays included, read in dark: no white flash,
      no picture lost on a dark ground, focus rings in sight.
- [ ] **Text twice as big and a short phone.** One lesson walked at 320 × 568 with the text
      twice as big: still one main key in sight, nothing cut.

## B. Journeys to walk by hand

| Journey | What to look for |
|---|---|
| First visit: home → "Start here" → first lesson → next lesson ×4 | presses until the first task, questions asked, one main key per screen |
| Came for one thing: home → the featured lesson → done | gets there in one press; no second question |
| Leave mid-lesson by "Lessons", by the browser's Back, by closing the tab; come back from home | lands on the same step; the list shows it |
| Laptop learner follows "Next lesson" five times | never offered a phone-only lesson without a word |
| Switch language on a step, then on the end page | same step, same device, ticks kept |
| Open the bigger picture, "Stuck?", "Explain it simply" on three lessons in a row | same look, same close, focus back |
| Dark mode: the first walk again | every screen and overlay readable |

## Where findings go

One findings file per audit, ranked as above, with its screenshots beside it. A fix gets its own
small pull request; a fix that belongs to a branch already open goes to that branch's owner.
