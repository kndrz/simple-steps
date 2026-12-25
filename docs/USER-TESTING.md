# Testing with real people

Checks and reviewers catch a lot. Only a real beginner shows where a lesson really stops them: the
button they cannot find, the word they read three times, the tick they press without doing
anything. This is **layer D** of the four layers a lesson passes ([LESSONS.md](LESSONS.md#the-four-layers)).
It works in any country and any language; nothing here needs a tool, an account or a budget.
Before a round with people, walk the whole journey yourself against the
[UX audit checklist](ux-audit-checklist.md): it catches the problems between lessons that no
single-page check sees.

## Who and how many

- **Five people** find most of what stops beginners. Two or three already help.
- People who would really use the site: someone who never needed a computer for work, someone with a
  first smartphone, someone who has not tried AI. Any age, any job. Not colleagues, not developers.
- Each person alone, 30 to 45 minutes, on **their own phone** or computer where possible (with
  their own text size), or on a phone you hand them.
- Ask first, in plain words: what the test is for, what you note, that nothing is recorded with
  their name, that they can stop at any time. Write down no name, no contact, no screen of their
  own accounts. A thank-you is fine; no payment is needed.

## The five tasks

Say each task in one sentence, then stay quiet. Do not point, do not explain, do not take the phone.

1. **Find a lesson.** "Open the site and find the lesson about <a topic of yours>." (Do they find
   the lessons list? Do the topic and the level make sense to them?)
2. **Get the short version.** "What does it say you should do? Tell me in your own words." (Is the
   short version useful on its own?)
3. **Follow the steps.** "Now do it, step by step, on your phone." Pick a `do`-heavy lesson. (Where
   do they look first on each step? Do they find the button from the picture?)
4. **Try it and check yourself.** On a lesson with a practice screen: "Practise here, then answer
   the questions." (Do they see the screen? Do the hints help?)
5. **Come back later.** "Close it. Now open it again and carry on where you stopped." (Do they find
   their place?)

At the end ask two questions only: "What was hardest?" and "What would you tell a friend about it?"

## Two things to watch

The site counts nobody and never will, so these two are noted by you, by hand, like everything
else here (no name with them). They are the only honest measure of whether trying first works
([decision 010](decisions/DECISIONS.md)).

1. **Time to a first right answer.** Before task 1, on a phone that has never opened the site (or
   after My progress › delete), open the home page, hand it over and say only "Have a go." Start a
   watch when the home page is on the screen; stop it when the practice says "Right." for the first
   time. Note the seconds and what held them up: read the page first, pressed something else,
   scrolled, asked. Aim: under a minute. A scripted visitor does it on every build
   (`tests/e2e/first-win.spec.ts`); only a person shows whether it holds.
2. **A return visit, 3 to 7 days later.** At the end of the session ask whether they would show
   you one thing again in a few days; the tester picks the day (keep no contact details in the
   notes). Then ask them to do one task from the first session for real, on their own device, with
   the site closed: "Write a short shopping list in your notes app" (lesson 23), "Ask an AI app one
   question" (lesson 5). Note one of three, and where it stopped:
   - **Did it alone.**
   - **Did it with the lesson open** (they opened the site to look).
   - **Did not do it.**

   If the home page offered "A 1-minute look back" (the site shows it a day after a lesson), ask
   once, after the task: "Did that feel like help, or like an exam?" Note their words. Two testers
   who say "exam" are reason enough to reword it or switch it off (`features.lookBack`).

## What only a real phone can answer

Some questions no test machine and no source settles. When a tester happens to have the phone,
add the check after the five tasks (still without pointing), and note the answer with the phone,
the browser and its version (Settings, About).

Already confirmed on a real phone (no need to ask again unless the words or the browser change):

- **The Open key opens a new tab on an iPhone**: confirmed 2026-12-18 (Safari, iOS 26). Lesson 1,
  **Open gmail.com** opened Google in a new tab; the lesson stayed in its own.
- **The tab's name is easy to find**: confirmed 2026-12-18 (Safari, iOS 26). The tab strip showed
  "Ir aš moku · 1/8 Susikur…", the site and the step first.
- **Found then: an iPhone held sideways shows its tabs in a row at the top**, not behind ⋯ → All
  Tabs. The iPhone's line for both ways between the tabs, its "Show me how" note and lesson 0 now
  say so ("phone sideways: its tab at the top").

Still open:

- **After pressing Back in the opened site tab: does the tab close? Does "Open again" help?** In
  Chrome on Android, Samsung Internet and Safari on an iPhone: lesson 1, press **Open gmail.com**,
  then Back on Google's first page (Android: a swipe from the edge, or the back key; iPhone: ‹ at
  the bottom left). Does the Google tab close and the lesson show? Chrome and Safari should close
  it ("back to close tab"); Samsung Internet is not verified. Then **I did it, next**: step 2 says
  "Switch to the Google tab", which is gone. Does the tester find **Tab gone? Open Google again**
  at the end of that line, and does it open Google's page in a new tab with the lesson still in its
  own? Once more after two pages on the site: Back should walk back through them and stop, and the
  tabs (the line under the step's title) should get them to the lesson. Is the tabs key where the
  line says (Samsung Internet keeps it at the bottom)? Put the answers in the table in
  [LESSONS.md](LESSONS.md#doing-it-on-the-same-device).
- **Chrome, Firefox and Edge on an iPhone: the way back** (review 2026-12-20). In each of them on
  an iPhone: lesson 1, **Open gmail.com**. The line under the key says "press ② at the bottom,
  then choose this lesson" (the square with a number, not ⋯ or All Tabs). Does the tester find
  that key at the bottom, the lesson's tab, and on step 2 the Google tab? **Help: tabs and tip** →
  **Show me how to switch tabs**: are its lines right for that browser (no drawing there)? Turn the
  phone sideways: is the key at the top? From another app: does "go to the home screen and press
  the browser" bring back the last tab (also with three keys at the bottom), and does ◀ with the browser's name show at the top left
  when the site's own app opened? Note the browser and its version.
- **Samsung Internet: where is the tabs button?** On a Samsung phone, in Samsung Internet: lesson
  1, **Open gmail.com**, then back to the lesson and **I did it, next**. Step 2 says "Switch to the
  Google tab: press ② and choose it". Does the tester find the tabs button (Samsung Internet
  keeps it in the bar at the bottom, not at the top right as Chrome does), the Google tab in its
  list, and the lesson's tab on the way back? Note where the button is and what it looks like (a
  square with a number, or two squares). Since 2026-12-20 its **Show me how** says "the square with
  a number at the bottom" (`wayBack.how.androidSamsung`): is that what the tester sees?
- **How long does the text-message notice stay?** Lesson 1, step 7 (and lesson 18, step 2): the
  6-digit code arrives by text message, and the step says to read it in the notice at the top of
  the screen without opening it. On Android and on an iPhone: how many seconds does the notice
  stay, can the tester read and type the six digits before it goes, and when it has gone, do they
  find it again (Android: swipe down from the top; iPhone: swipe down from the top left)? If they
  open the message by mistake, does the line under the step ("If you opened another app: …") get
  them back to the browser?
- **Does the site's own app open instead?** With the Gmail app installed, lesson 1 **Open
  gmail.com**; with the ChatGPT app installed, lesson 5 **Open chatgpt.com**. On Android and on an
  iPhone: does the website open in the new tab, or the app? If the app: what does the learner see
  (a sign-in, the inbox, a chat), can they do the step there, and does the way back in **Not back
  here? Show me how** work ("swipe in from the left or right edge" on Android, "◀ Safari" at the
  top left on an iPhone)? Note the app and its version.
- **Does the tab show the site's icon?** In the tab list (Android: the square with a number;
  iPhone: ⋯ → All Tabs), is the lesson's tab the one with the amber stair and the site's name?
- **iPhone: does anything sit under the clock and battery, or under the address bar at the
  bottom?** In Safari on an iPhone with a notch or an island (iOS 26: the address bar floats over
  the bottom of the page): the home page, then a lesson step. Scroll to the end: are the last
  words and the footer above the address bar? On a step: are Back / Next whole and pressable above
  it? Turn the phone sideways: does any word sit under the notch? Once more from the home screen
  (Share → Add to Home Screen, then open it there): does the header start below the clock? Note
  the iPhone model and the iOS version. A problem: [DESIGN.md](DESIGN.md#safe-areas-iphone-clock-notch-home-bar).

When a phone does something else, fix the words in `locales/<lang>.json` › `wayBack`, and the
table in LESSONS.md, in the same pull request.

## What to note

One line per moment, with the lesson, the step and what happened. Write what they **did**, not what
you think:

- **Stuck**: more than about 10 seconds without knowing where to look or press.
- **Wrong press**: pressed something other than the step meant. What did they press?
- **Read twice**: read a sentence again, or asked what a word means. Which word?
- **Tick without doing**: pressed "I did it" on a step where nothing was done, or did not press it
  after doing the step.
- **Scrolled to find it**: the picture, the practice screen or the button was not on the first
  screen.
- **Said out loud**: exact words, especially "where is …?", "what is …?", "I'm afraid to press".

## From notes to rules

A note helps one lesson. A rule helps every lesson after it. After the sessions, put the notes side
by side and ask of each problem that came up twice or more:

1. **Can a machine see it?** Then it becomes a check in `lessons:check` (layer A): for example "a
   `do` step needs a picture with a mark" came from people who could not find the button.
2. **Can a reader see it?** Then it becomes a line in the [rubric](review/LESSON-RUBRIC.md) and in
   [the review prompt](../scripts/lesson-review-prompt.md) (layer B): for example "the button word
   in the text is the word on the screen".
3. **Is it about how a page looks?** Then it goes to [DESIGN.md](DESIGN.md) and a browser test:
   for example "the practice screen sits right under the title".
4. **Is it one lesson's wording or picture?** Then fix that lesson in every language, and check
   whether other lessons have the same problem.

Open one issue per rule with the notes that led to it (no names), and link the pull request that
adds the rule. Keep the notes themselves out of the repository if they say anything about the person.
