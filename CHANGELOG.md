# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/) (0.x: anything may still change between minor versions;
forks should read **Changed** and **Removed** before pulling).

## [Unreleased]

### Changed
- **The step's picture on a phone stays put** (review of the player round): it no longer jumps while the page is scrolled (a phone's bar sliding away), the focus stays on its key when it moves, and the words and picture show only once it is placed. On a phone the Open key's lines 3 and 4 stay with their key. On a computer a phone-only step's Open key is plain and no longer describes itself with the hidden phone ways.
- Under a lesson step the footer starts further down, so its language links no longer sit right under Back / Next.
- Lesson 44 (scan a QR code): step 2 says, before the learner leaves for the camera, that a link will show and not to press it yet; the camera app is named by its sign and both its names (Lithuanian „Kamera“ or „Fotoaparatas“), step 3 says what a right address looks like, and the scam warning allows paying at the parking meter, as the check does.
- Lesson 20 step 8: the drawing rings the three dots it names (1).
- **The come-back card on a 320px phone** (review of PR 171): its icon in the words' line and its two keys in one row (a key's words may take two lines), 155px instead of 250px, so the step's first line stays above Back / Next with the card open.
- **After Copy on a phone, the Open key, line 3 and the way back read as one** (review of PR 164): the room the first screen's fit left over their lines goes as they come into sight (`src/scripts/fit.ts` › showAboveKeys); checked at 390 × 844 too.
- **Lines 3 and 4 under the Open key whole on a laptop** (round 13, 1366 × 768: lesson 8's "4. Back to the lesson" stood under Back / Next, lesson 11's line 3 lost its end): when they would wait under the keys, the cookie line moves after them and the lines stand closer (`src/scripts/fit.ts`, `is-open-tight`).
- **A phone step that opens a website, read on a computer** (lessons 6 and 8, step 2: ChatGPT on the phone): it opens with "Do this on your phone", as lesson 24's steps do, and the way back under the Open key says the phone's ways only, so a computer is no longer told to press the lesson's tab at the top of the window.
- **The step's picture on a phone's first screen** (beginner walk, round 7a): the picture the step's numbers point at moves right after the step's words (before Copy / Open), or under the title when it only fits there, and gets just small enough to stand whole above Back / Next with the first line of the words and the amber key (`src/scripts/fit.ts` › placePicture; `tests/e2e/picture.spec.ts`). Tablets, laptops and pages without JavaScript keep the order.
- The end of a lesson with nothing ticked says "Start from step n" (`lessons.startAt`), not "Continue from step n": there is nothing to continue yet.
- **Lesson 22** also recognises ads grouped under one label above several results (Google's "Sponsored
  results"), and **lesson 21** says where Chrome's AI settings are, so it still fits when Chrome renames them.
- An enlarged picture opens whole, fitted to the screen, not at 1.5× cut on both sides; Bigger zooms in from there.
  The answer cards of a comparison (lesson 34 step 1) each wait whole under Back / Next instead of being cut by them.
- Back on a step by a detour's key back, the step says once: "You are back. Now, in this step, use what you just learned."
  (`player.detourHome`). Back by the browser's own Back, or on a reload, it says nothing.
- Back on the step from "Stuck?" › "How do I take a screenshot?", the step now says what comes next: "You are back.
  Take a screenshot where you got stuck, then press “Stuck?” at the top again." (new `player.detourHomeHelp`, with
  `{stuck}` for the key's name). "Use what you just learned" stays for a step's own detour key (beginner walk on main).
- **Lesson 40 after a beginner's walk:** step 2 is "Try the same" and says to compare with step 1; the photo
  step's line 3 reads as whole sentences (**+**, **Photos**, the photo); step 4 has examples that fit a label;
  Lithuanian skill name „Išversti užrašą iš svetimos kalbos su DI".
- A step done on a phone, read on a computer (a phone-only lesson, or a step with `onPhone: true`: lesson 4, saving the bank's number) now opens with "Do this on your phone" instead of ending with the computer's way back; Lithuanian phones say „programėlę“ again, and the computer's way back reads more clearly in English.
- Lessons 12 and 26 read more plainly (beginner walk, round 8). Lesson 12: the sample step says what to do
  first, the own-message step says to skip it when there is no strange message, "call the bank, then the police"
  stands as a warning in the step, and the test's message is not only from a child. Lesson 26: step 3 asks for the
  screenshot that step 4 needs, a phone is told how to paste, the step texts are whole sentences, and the spam
  folder is called by its Gmail name.
  Forks: lesson 12's country places are now `step 7 warning` (the police number) and `step 7 tip`; the old
  `step 4 tip` pointed at another step. Update your `country:`/`countryChecked:` to match.
- Lesson 28: Android and iPhone each see only their own menu line and drawing (steps 3 and 5 per phone).
  Saved ticks follow the new steps (migration `1766801300_devices_28`).
- **A lesson for phones only, read on a computer** (lesson 24, the camera): the line after a step that goes to
  another app now says to do it on the phone and keep the lesson open on the computer (new `wayBack.app.phoneOnly`),
  not to press the browser at the bottom of the computer's screen. Lithuanian says „programa“ and „piktograma“ on a
  computer. The come-back card's keys stay 56px on a phone, and a test holds the step's first line in sight with it
  open. Forks: translate `wayBack.app.phoneOnly`.
- A step with words to copy and no Open key after them draws its **Copy** key amber, so the screen shows which key is next.
- The lines after an Open key are numbered only after a numbered key (lesson 28's computer steps began a list at 3).
- In a lesson for phones only, read on a computer, a step's **Copy** key stays plain and Next takes the amber: the
  words are copied on the phone. The come-back card reads „Palikite šią pamoką atvertą, tada grįžkite čia.“
- Home's lists of lessons show "Done" with a tick after a finished lesson, as the lists do. With
  nothing begun, My progress no longer offers "Practise what you learned" or a card to print ("I
  have a card" stays), and the card page shows no square code or Print key. On a phone the footer's
  Copy key no longer sits glued under the email address.
- **"Continue" after every step opens the questions.** A lesson whose steps are all done but whose
  questions page was left before "Finish the lesson" is "Steps done, the questions are left" on My
  progress, the card, the lists and its cover, and every "Continue" key opens its questions and says
  "Answer the questions" (it said "Finished: 0" and led back to the last step). New keys: `home.continueCheck`, `lessons.toCheck`,
  `progress.checkLeft`, `progress.checkCount`.
- **One "next lesson" everywhere.** Home's giant key, "next for you" in the lists and the end of a
  lesson follow one rule (`nextLessonId`): the lesson under way that was touched last, as My
  progress continues it (a half-done lesson stays first after another one is finished, and after a
  card restore), else the next one in the walking order not finished yet. Before, the end page, home and the list could
  name three different lessons. The end of a lesson no longer offers a lesson without steps.
  A finished lesson's own page says "Done", and its key says "Go through it again" (`lessons.again`).
- **Clearer level names.** The third level was called "New to AI" (lt "DI naujokams") but also holds lessons with
  no AI, such as browser extensions, so it is now **Confident steps** (lt "Drąsesni žingsniai"). The second level,
  **Everyday** (lt "Kasdien", which read as an adverb), is now **Everyday basics** (lt "Kasdieniai reikalai"). The summaries follow.
  The everyday word for each level loses its jargon: "amateur" and "full prompter" (lt „mėgėjas“, „užklausų meistras“)
  become "Your phone or computer is familiar", "Confident online, new to AI" and "AI as an everyday helper". The ids are unchanged, so
  forks only translate the new words.
- **Lessons 36 and 37, plainer words** after a beginner's walk: lesson 36 moves to level Everyday (it has no
  AI), names the app as the phone shows it (**Photos**), says where the iPhone's status is and drops
  "Good,"; lesson 37 calls the sign the Wi-Fi sign, names the router, and the sticker's English words
  in a tip. Lithuanian: "Atidarykite" in both, "įkeliamos" for uploading.
### Added
- **Lesson 44: scan a QR code** (lt „Nuskaitykite QR kodą“) (level Everyday, topic Your device, Android and iPhone). Point the
  camera at the code, read the address in the link, and only then open it; a code on a street machine
  that asks for your card is a scam sign. Three steps, three minutes, three check questions. New skill
  `scan-qr`, three wordless drawings in `media/shared/qr/`.
- **Lesson 42: save a phone number with a name** (level Everyday, topic Your device, Android and
  iPhone). From the calls list: the call (Android) or ⓘ (iPhone), a new contact, a name you will search by,
  save. Four steps, three minutes, with three check questions (one on a "new number" scam). New skill
  `save-contact`.
- **A glossary of phone words** (`docs/ui-labels.md`): the Lithuanian and English labels of iPhone,
  Google Android and Samsung screens that lessons name, each with its system version, source and
  confidence, the look-alike traps (taupymo or tausojimo, adresatas or kontaktas), and the words
  still to check. A fork adds its own language's column.
- **Plural forms in UI strings**, for any language: `{n, plural, one {# person} other {# people}}`
  (the plural part of ICU MessageFormat), picked with `Intl.PluralRules` on the pages and in their
  scripts (`src/lib/strings.ts` › `formatMessage`). Five strings use it (`who.full`, `who.nameHint`,
  `save.deleteAsk`, `save.err.wrong`, `save.err.wait`), so English no longer says "1 more times"
  and Lithuanian no longer abbreviates ("3 k."). A unit test holds every language to the template's
  slots and to every form its language needs. Forks: write the forms of your language in those five
  strings (docs/TRANSLATING.md, "Numbers and plural forms").
- docs/TRANSLATING.md: how prompts speak to AI (informal, no gender), keyboard key names, language
  editions of sites, numbers and dates, one spelling, where a slot goes in a sentence.
- A unit test pins the order of the step moves (`tests/unit/step-moves-shipped.test.ts`): it fails when a row that
  shipped moves or changes, for example when a merge puts a branch's new rows in front of them. A new row's line
  goes at the end of its list (a row without one still passes, so pull requests that add rows
  can merge in either order); when a merge conflicts there, main's lines stay first. On a pull request, CI also
  checks that main's own rows come first, unchanged (`npm run step-moves:order -- --base HEAD^1`). Forks: a row you
  delete before your first deploy (`moves.ts`) loses its line there too.

### Fixed
- Lessons 26, 28 and 38 on the smallest phone (320×568): the Copy key is in sight above Back / Next again. How to
  paste moved into line 3 under the Open key, and in lesson 38 the address check moved to the tip.
- Lesson 38 step 2 on a laptop (1366×768): line 3 and the way back fit above Back / Next. The Mac's Cmd key moved to the tip.
- On a step that asks for the device (a step's address with no device in it, such as lesson 5 step 2),
  **Stuck?** › **How do I take a screenshot?** opens the screenshot lesson for the learner's device and its
  end leads back to that step, as on any other step; it used to open the lesson's first page with no way
  back. The line above that key names the keys of the learner's device there, not always Android's.
- **Lesson 37's Android drawings show an Android phone**: the two Wi-Fi pictures for Android had the
  iPhone's pill-shaped camera; they now have the round camera hole and the Android corners.
- Lessons 3 and 16: the last step said to press **Finish**, but questions follow it, so its key says
  **Continue**; the text now names that key. The test of the keys' words knows that a lesson with
  questions ends its last step with Continue.
- The card "Keep this lesson open, then come back here." is in place from the first paint, so the step no
  longer jumps down when it appears (a layout shift of about 0.2 on a phone).
- On a laptop the words to copy fold to three lines, as on a phone, and Back / Next never cut a
  line of "3. There…" or the cookie line (lesson 11 at 1366×768).
- A step written for computers only that shows your screenshot (`proof: true`) keeps the file key
  plain, "Or choose a file", and drops the Ctrl and V line its text already says (new string
  `player.proof.pickFile`; forks: translate it).
- Lesson 25 says how to select with the mouse (click, hold, drag) and that Ctrl stays held while you
  press C or V.
- The English lesson 0 test named lt.wikipedia.org; a unit test now stops another site language's
  edition in the template.
- A video that played still said "The video did not load": the note now shows only when no file
  plays, after the other format was tried; Play and "Show me again" try once more after a failure.
  The MP4 is offered first (every browser plays it). When no file plays, the key says Play.
- The progress card with no lessons no longer has an empty list for a screen reader, and its name is
  read once, not three times.

### Removed
- The "I did it" tick box on a step: its main key, "I did it, next", ticks (one way to say done).
  Rules `first-visit` and the Open key's name in the text: the Open key names the cookie window
  itself and stands under the words.
- The camera on the "messages" practice screen (`photo:` in a Try it's words, the parts `camera`,
  `shutter` and `use`, the states `camera`, `check` and `chosen`): no lesson has used it since
  lesson 24 moved to the new format. Forks: drop `practice.parts.camera`, `shutter` and `use` from
  `locales/`.
- Leftovers of the checker rules the new lesson shape dropped (`touch`, `skip-in-tip`, `may-lack`,
  `mac-keys`): the word lists `meta.touchWords`, `meta.skipWords` and `meta.lackWords`, and
  `src/lib/in-sight.ts`, which nothing called. Forks: drop the three lists from `locales/`.
- Words of keys the step page no longer shows: `player.didIt`, `player.skip`, `player.skipHint`,
  `player.praise` and `player.toTest`. Forks: drop them from `locales/`.
- The `lessons:check` hint "done in another app and the lesson has no Try it": the new lesson
  shape has no Try it, so it fired on every new lesson (36, 37 and the rewrites).

### Changed
- **Lesson 25: the copy step has a phone's and a computer's version**, each with its own picture and
  the message to copy on the page; the computer's says to hold the mouse button and select it all.
  On a step with both an example and a picture, the picture follows the words, so the step's order
  stays on a phone's first screen. Step moves `2026-12-devices-25`, server migration
  `1766801700_devices_25`.
- **Lessons 4, 7, 9, 10, 13, 29 and 30: what a beginner's walk found before they went live.** The
  paste steps (7, 9, 10, 13, 30) show a computer's way beside the phone's, in a new wordless drawing
  `media/shared/chatgpt/paste-devices.svg` (the phone's paste menu, Ctrl and V on a keyboard).
  Lesson 4's last step names both phones' keys and ends with the save key; lesson 29's careful line
  ("codes differ, or you started nothing: Cancel") is in the step, before the code; lessons 9 and 10
  end with the text pasted into a letter or chat to the client. Forks: translate those steps again.
- Lessons 12 and 26 ask which device you have. A computer gets its own steps and pictures (paste with Ctrl and V,
  and the screenshot is pasted before the question is typed, so it is not lost); Android and iPhone each see only
  their own menu. Lesson 12's own-message step links to the screenshot lesson. Saved ticks follow the new steps.
- A detour ("Stuck?" › "How do I take a screenshot?", or a step's `detour:` key) keeps its way back
  after the browser's Back and Forward; the key back, or carrying on in the lesson it left, ends it.
  With text twice as big, the detour key's words go under its icon instead of breaking inside a word.
- **Lessons 15 and 21, after a walk:** 15 step 2 names the next lesson without stacked quotes; 21 step 1 pairs each
  browser with its AI („Edge“ – „Copilot“, „Chrome“ – „Gemini“), and steps 9 and 10 say what to do when that browser
  isn't the one in use.
- **A cookie window with a key on the way names both keys** under the Open key: "A window about cookies?
  Press **Reject all**. Not there yet? Press **Read more** first." (`meta.cookieWindows` after ` + `, new
  string `open.cookiesVia`). Before, only the first key was said, and a phone shows Google's Read more first.
- **The English template names no other country's people, towns or dishes**: each language may list
  such words in `meta.countryWords` (Lithuanian does: first names, towns, dishes, shops, banks,
  national apps), and a unit test fails when an English lesson, page, email or UI string uses one
  outside a comment, accents or not ("Jonas", "cepelinai", "Siauliai"). The letters check now takes
  the alphabet (`meta.letters`) of each language the English lessons were translated from, instead
  of a fixed Lithuanian list. The Lithuanian list also has greetings ("labas", "ačiū"), more names,
  district towns, city districts and national services, and no entry that is an English word
  without its accents ("plunge", "mantas", "maxima").
- **Stones: a finished lesson is all green.** A step to read turns green with a tick once opened
  (reading it is all it asks); grey now means only a step to do that was seen but not done. Lesson 0
  step 3 says so, and its pictures and clip are taken again. `Stones` takes the lesson's steps to do
  (`ticks`).
- "Delete my progress on this device" also shows the come-back card again, so the device starts as
  new. The printed progress card says what it is for (forks: new `card.purpose` in `locales/`).
- The help, explanation and "Show me how" sheets on a wider screen stand in the middle with room
  above and below.
- Lesson 0 step 3: "Done with a step? Press Continue" for every step, its circle turns green; the
  progress card says to keep it somewhere safe.
- **Try it on a browser's tabs** (new screen `tabs`): lesson 0's tab step lets the learner press the
  tabs on a look-alike browser before doing it for real, in the form of their device (a computer's
  row of tabs, Android's square, Safari's ⋯ and All Tabs). `try:` in practice.yaml may now be a list,
  one block per device's step. Forks: new `practice.parts.tabs` and `practice.screens.tabs` words. On an iPhone, Chrome, Firefox and Edge get their own (the square at the bottom):
  a Try it may name its `browser:` like a step's `browsers:` version.
- Lesson 0's tab drawings on phones show the site's icon and the globe twice as big; the come-back
  line names "the lesson's tab", and Safari's says where ⋯ is. Forks: FORKING.md says those drawings
  carry the logo. Lithuanian: the site's icon is „svetainės piktograma" everywhere. Step 3: grey circles are
  "not done yet" (steps ahead are grey too, so not "skipped").
- **Lesson 0, the tab step:** says what a tab is, and the drawings show which tab is which: this
  lesson's tab carries the site's own icon, the other website's a globe; the tabs square carries
  no number (it read as "2 1" beside marker 1). Check question 1 fits computers too.
- **The cookie window line under an Open key is one sentence** with the key's words in it:
  `open.cookies` now takes `{key}` ("A window about cookies? Press {key}."), so each language puts
  them where its word order needs. Forks: add `{key}` to your `open.cookies`.
- The way back from another program on a computer no longer mixes Mac and Windows: "press the
  browser's icon at the bottom of the screen" (the taskbar and the Dock both sit there).
- **Lessons 14, 15 and 21 after the first beginner walk-through.** 15: step 3 names the apps
  without links (pressing one left the lesson half-way), step 8 says what to do when Copilot asks
  for an account, steps 6 and 7 ask only what can be done there. 21: Edge's switch is turned off on
  its own step 9 (it was found on 9 and turned off on 10), step 1 says a missing button is not the
  learner's fault, the warnings say "never". 14: rule 2 no longer repeats rule 3. Plainer
  Lithuanian in all three.
- **"Stuck?" → "How do I take a screenshot?" is now a detour** to lesson 31 (`askAi.lesson` in
  `site.config.yaml`, was lesson 28) in the same tab: its last key says "Back to step 3" and lands
  on the very step the learner left; opened on its own, lesson 31 ends as usual. A detour taken
  while on another keeps the first way back. Forks: `player.detourDone` now takes `{n}`, and point
  your `askAi.lesson` to the lesson that teaches the screenshot.

### Fixed
- Short words with a hyphen ("Wi-Fi", "e-mail") no longer break at the hyphen on a phone: an invisible word joiner keeps them whole in titles and text; Copy keys leave it out of the clipboard. Titles and alt text also keep names in quotes („Smart-ID“) and addresses (bankas-lt.example) whole.

### Added
- **Lesson 40: words in another language? Take a photo and ask AI** (level Confident, topic Everyday
  life, Android and iPhone). An example (a label from abroad, translated and explained), the learner asks
  AI about that label, then shows it their own photo of a letter, label or menu with a ready question, then
  asks more in the same chat. Four steps, five minutes. New skill `ai-translate`.
- **The Do block by keyboard and screen reader.** Words to copy that fold to three lines on a phone
  unfold with a real **Show all the text** button; when copying fails, the words unfold, stay
  selected and a calm line says how to copy them by hand (a finger on a phone, Ctrl and C on a
  computer); without JavaScript nothing folds and a line says to select and copy. Copy is named
  "Copy the text", the Open keys say they open a new tab, "Stuck?" and the example chat are named
  once, and the screenshot box says "It worked" aloud. A new browser test walks lessons 12, 25, 05
  and 26 by keyboard. Forks: new `prompt.copyWhat`, `prompt.more`, `prompt.less`, `prompt.noScript`
  and `prompt.failedTouch` words, and `prompt.failed` now names Ctrl and C.
- **Lesson 28 in the new format: stuck on a screen, show it to AI.** Four steps, about 5 minutes: see a
  shop page, the question and AI's answer; take a screenshot of that page (a detour to lesson 31 for who
  needs it); send it to ChatGPT with the question; then a screen of your own. A 3-question test. A `do`
  step may act on its own `example:` when it says `away: none` (docs/LESSONS.md). Forks: translate the
  lesson again.
- **Lesson 38: is this online shop real?** (level Confident, topic Stay safe). What AI says about a made-up
  shop's page (a huge discount, no address or phone, bank transfer only), the learner asks it the same, then
  shows AI a screenshot of their own shop and looks for reviews on other sites. Four steps, five minutes.
  Forks: step 1's tip names the body in your country that warns about fake shops (`country:`).
- **Lesson 39: find your way with your phone** (level Everyday, topic Everyday life, Android and iPhone).
  The maps app already on the phone: search a place you know, directions, how you travel, Start, the
  first line. New wordless drawings in `public/media/shared/maps/` and `public/media/shared/shop/`.
- Phones get 800 and 1000 px copies of each big step picture (made at build time, `public/`
  unchanged): on a phone, lesson 0's pictures drop from about 70 KB to about 30 to 45 KB each, and look the same.
- Every page preloads the font files its own text needs, so on slow mobile data the text no
  longer jumps when the font arrives (build step, no change to the look).
- A computer's own steps where a phone's did not fit: lesson 5's paste and lesson 11's paste and own
  contract (click the box, Ctrl and V), lesson 31's "see your screenshot" for Windows and Mac (Ctrl or
  Cmd and V, with the keys drawn). Lessons 6 and 8 (photograph a letter, a broken thing) are for phones.
- Every check of lessons 5, 6, 8, 11, 24 and 31 has 3 questions of 3 answers, and the right answer
  stands in a different place in each question (lessons 25 too).
- Lesson 24's pictures show a sheet of paper in the camera, the zoom and the photo list (not a flower).
- **Lesson 36: keep your photos if the phone breaks** (level Confident, Android and iPhone): see how a
  backup works, find it (Google Photos or iCloud), switch it on, see that it worked; one calm line that a
  photo deleted on the phone also goes from the backup. **Lesson 37: connect to Wi-Fi** (level Everyday,
  Android and iPhone): where the name and password are, open the Wi-Fi list, join, see the sign. New
  skills `photo-backup` and `connect-wifi`; new wordless drawings in `media/shared/backup/` and
  `media/shared/wifi/`. Forks: translate the two lessons and the two skill names.
- **`lessons:check` hints for a phone's first screen** (docs/LESSONS.md, "Three rules for
  authors"): `do-step`, a Do step's text over 100 characters before Copy, the Open key or the box;
  `there`, a line 3 over 90 characters as read. Hints, not errors, while the lessons are
  reworked.
- **Lesson 31: take a screenshot** (level Start, all four devices). Two steps: take one of this
  very page, then see it on the page: a new box, `proof: true`, shows the picture the learner picks
  or pastes, read in the browser only, never sent. Lessons 26 and 28 send learners there by a detour;
  lesson 28 now uses the skill instead of teaching it. On a detour, the last step's main key goes
  straight back to the step the learner left ("Back to where you were"). Forks: new `player.proof.*`
  and `player.detourDone` words in `locales/`.
- **Lesson 34: install an app** (level Everyday, topic Your device, Android and iPhone). The learner
  finds a free app in the phone's own store, tells the real one by its name and its maker (an ad
  often stands first), installs it and opens it, then gets an app of their own. Removing it again
  is in the tip. New skill `install-app`, drawings in `public/media/shared/apps/`. Forks: the words
  on the stores' keys come from the systems' own translations; the lesson's first lines name the sources.
- **Lesson 35: make a video call** (level Everyday, topic Stay in touch, Android and iPhone), in
  the messaging app the learner already has: write first (a ready question with a Copy key), press
  the video camera sign, end with the red button. One numbered drawing shows the four signs of a
  call; the apps name them differently, so the lesson teaches the sign, not the word. New skill
  `video-call`, drawings in `public/media/shared/calls/`.
- **A new shape for lessons: see it done, do it, your own, a short test** (docs/LESSONS.md). A step
  may show a worked example drawn as a chat (`example:`) and words to send with a **Copy** key
  (`prompt:`), numbered with the Open key under them (1 Copy, 2 Open). What to do stands before the
  picture on a phone. The last step leads into the questions, and their page ends the lesson.
  "Stuck?" now says first: take a screenshot, copy a ready question that names the lesson and the
  step, open the AI app (`site.config.yaml › askAi`; leave it out for none). Lesson 12 is the first
  in the new shape: 4 steps, 5 minutes. Forks: add `askAi` and the new `prompt`, `example`,
  `help.*` and `check.finish` words; nothing else is needed.
- **Lesson 32: book a doctor's visit online** (level Confident, Android and iPhone). See
  what a search for free times shows, search for real without signing in, read the list on a phone
  (it is wider than the screen), book when a visit is needed, and see how signing in goes. The English template names no
  country: its Open key leads to a search engine, and the booking website, the
  referral and the sign-in are `country:` places. New skill `book-doctor`.
- **Lesson 33: free up space on your phone** (level Everyday, Android and iPhone). See what takes
  the space, delete long videos first and unused apps second; deleted videos usually stay in the
  trash for 30 days and can come back, and the last step empties it when the room is needed now. No
  paid storage, no "cleaner" apps. Saved ticks of lessons 33 and 35 follow the new steps (migration
  `1766801500_walk_33_35`). New skill `free-space`.
- **Practise the whole loop: screenshot, ask AI, press what it says.** New practice screen `ask-ai`
  (a made-up ticket site with big keys, and a chat whose answers are written in advance and say so);
  lesson 26 starts with it instead of a page of small links.
- **Go and learn a skill, then come back to the same step.** A step can have `detour:`: a key to the
  lesson that teaches what the step needs, and on that lesson's pages a key back to the very step.
  One new `sessionStorage` key, `<siteId>:detour`. Forks: new texts, `player.detourBack`,
  `player.detourBackShort` and `practice.screens.ask-ai` in `locales/`, and a changed sentence in your privacy page.
- **`tabOf:` on a step** (it goes on in the tab an earlier step's key opened) and **`step <n> open`**
  as a place for a country fact (docs/LESSONS.md).
- **Lesson 26: buy a cinema ticket online, with AI beside you.** It opens with a practice at a
  made-up cinema (film, time, seat, ticket). Then the learner asks ChatGPT to help one step at a
  time, finds their own cinema's website and goes through film, seats, payment and the ticket in
  the email; where it is not clear, the step gives the question to ask AI. New skill `buy-ticket`,
  five wordless drawings in `media/shared/tickets/`. Forks: translate the lesson and the skill's
  name in `skills.yaml`, and name your country's cinema websites in the tip of step 4.
- **Lesson 29: log in to your bank and confirm on your phone.** The first lesson of the topic
  Services and paperwork: the app on the phone has two codes, one logs in and one confirms a payment
  or signs; start the login yourself, read who asks and compare the control code, and cancel a
  request you did not start. A practice on the settings look-alike comes first (type, or cancel?).
  New skill `confirm-on-phone`, five wordless drawings in `media/shared/services/`. Forks: translate
  the lesson and the skill's name, and rewrite its `country:` places for your country's app (its
  name, the names of its codes, the word on the key that cancels), read from the app maker's pages.
- **Lesson 30: a known face in an ad promises easy money.** Three signs (a known face, a big sure
  profit, "leave your number"), a video or a voice can be made by AI, the one move (leave no number,
  close it), how to check, and what to do after paying: call the bank. It links to lesson 4 for fake
  messages and calls. New skill `spot-fake-ad`, two wordless drawings
  (`media/shared/safety/fake-*.svg`). Forks: translate the lesson and the skill's name, and name
  your national financial supervisor's list of warnings in the tip of step 4.
- **Try it on lessons 10 and 12: copy the message first.** Both start by copying a message on
  the phone, which the messages look-alike already draws (lesson 25), so they no longer wait for a
  mock AI chat. Lesson 10 (reply to a client), step 1: hold a finger on the client's message, then
  **Copy**. Lesson 12 (is it a scam?), step 2: hold a finger on the text, not the link (a second
  bubble with a made-up `.example` address says "leave it"), then **Copy**. Forks: translate the two
  `try:` blocks (or delete them: the steps work without), then run `npm run i18n:status`.
  `lessons:check` now warns about a lesson without a Try it whose step one could take is done in
  another app (`away: true`), as these two were: practise it on a look-alike or say why none fits.
- **Lesson 27: make the words on your phone bigger.** A first-steps lesson for Android and iPhone,
  about three minutes: open Settings, find the text size (Android: the search in Settings, because
  phone makers name the menus differently; iPhone: two lines), drag the slider, and back to the
  left when it is too big. Try it on the settings look-alike first. New skill `text-size`, four
  wordless drawings (`public/media/shared/basics/`). Forks: translate the lesson and the skill's
  name (`content/<lang>/skills.yaml`); write the names in bold as your language's phones show them
  (the sources are in the lesson's first lines).
- **Lesson 28: stuck on a screen? Show it to AI.** Take a picture of the screen (a step per
  device: Android, iPhone, Windows, Mac), add it to a question on chatgpt.com, ask "Tell me one step
  at a time: what do I press?", press the one button it names, and send a new picture when stuck
  again. The learner practises on the lesson's own page. New skills `screenshot` and
  `ask-ai-screen`, five wordless drawings (`shared/basics/screenshot-*.svg`,
  `shared/chatgpt/paste-picture.svg`). Forks: translate the lesson and the two skill names, then
  run `npm run i18n:status`.
- **Try it, lessons 23 and 24: "sent" no longer says Ana got it.** The note under every practice
  says nothing leaves the page, so the reply now says "In a real chat, Ana would see your answer
  now" (a unit test reads every reply in en and lt).
- **Try it, lesson 24 (take a photo): the end says what comes next, not "the same".** The practice
  takes the photo with the camera key inside a chat; the steps after it use the phone's camera, then
  a chat. The end now says "Next, for real on your own phone: first the camera, then a chat."
- **Try it, lesson 19 (Copilot): it starts with your name, as step 6 does.** The practice opens on
  the side menu and asks to press your name first, then Settings and Personalization, like lessons
  16 and 18; before, it opened on the menu behind your name and skipped that press.
- **Try it: a bold name is the step's whole name, in the step's order.** `lessons:check` now fails a
  practice that names in bold a piece of what its step names (lesson 20 in Lithuanian typed
  **vertėjas** where the step searches **Google vertėjas**; it now types that), and one whose tasks
  press the parts in another order than the step's text names them. A web address stays exempt:
  the practice types **chatgpt.com**, the step's key says **Open chatgpt.com**.
- **Try it skips no press of its step, the first and the last ones too.** `lessons:check` now
  also fails a practice that leaves out a part its step's picture marks (`marked:`), wherever it
  stands (lesson 17 without **Turn off**, lesson 10 without **Copy** passed before), and one with a
  page of the screen that no task and not the end shows (the press that leads there is gone: lesson
  19 without "press your name" passed before). Every practice already passes.
- **Try it skips no press of its step.** `lessons:check` now also fails a practice that starts on a
  page its step presses its way into (lesson 19 started on the menu behind your name, the step says
  "Press your name, then **Settings**"), or leaves out a row the step names in bold between two
  presses. Lessons 10 and 12 no longer say "Copied" (the practice copies nothing: it says so);
  lesson 17 practises the phone's **History**, and its end names the computer's **Gemini History**
  too; lesson 24's first step no longer says the next steps do the same (they use the camera app,
  then a chat).
- **Try it first, then the come-back card (lessons 4, 6, 10 and 12).** On a Try it step that
  sends the learner to another app (the Phone app, the camera, the messages), the card "Doing it on
  this phone or computer? Keep this lesson open" stood under the title: on a phone's first visit
  only the empty top of the practice showed above Back / Next. Now the practice comes first, as
  after "Start here", and the card follows it, right before the step's words, where the real task
  in the other app begins; "Got it" gives the focus to those words and leaves the practice where it
  is. On a laptop it stands in the words' column beside the practice, its keys under its words. The
  fold, come-back and look tests walk the first visit with the card open at 320 to 412 px. The card
  is its own component, `src/components/ComeBack.astro`. After a press in the practice, a key of
  the card standing under Back / Next waits unseen until the page scrolls, as the practice's own
  parts do.
- **Try it on a phone: a later question that does not fit gives way too.** Only the first task
  made the step's head and the question's text smaller when they did not fit; lesson 4's second
  question (which number to save) lost its first line above the screen at 320 × 568 once the card
  no longer pushed the practice down. Now each question does the same, and the step stays so to
  the end of the practice.
- **Try it, lesson 21 in Lithuanian: the first task names Nustatymai, as step 10 does.** It said
  "the settings with a gear"; English already said **Settings**. `lessons:check` now fails a task
  that presses a part its step names in bold without naming it in bold, word for word.
- **A Practise page and a quick look back (decision 010).** `/practice/` lists every lesson with a
  Try it or questions, level by level in the walking order: its name, "Try it" (the step that holds
  it) and "Check yourself". Static, in the sitemap, linked from the row on top of the lists and from
  My progress; not a menu tab. A day after a lesson's end, a week after the first look back and a
  month after the second, one plain link, "A 1-minute look back: <lesson>", offers its questions
  again on home, My progress and the Practise page (`dueLookBack` in
  `src/lib/progress/look-back.ts`: Stay-safe lessons first, then the one waiting longest; never
  amber, never a count or a date). The check page then shows the way back to where it was offered.
  The device keeps one new value per lesson, `lookBack: { count, at }` inside the existing progress
  key: never synced, printed or under a word code, in "Download my data", gone with "Delete my
  progress" (privacy notice, SECURITY-MODEL, ROPA updated). A fork switches it off with
  `features.lookBack: false` in `site.config.yaml` (default on; values a browser kept before stay
  until "Delete my progress", and the privacy notice still names them). The link names the page it
  stood on in the address's fragment (`#from=`), never sent to the host; a look back counts once
  its questions have opened. New locale groups `practicePage` and `lookBack`.
- **A missed practice task comes back once; one task on your own at the end (decision 010).** In a
  Try it, a task answered wrong or done with the hint returns once after the last one, in the
  order missed, under "Once more: 1 of 2" and one plain line why, on the screen as it was when it
  was first asked; "Practice finished." and the Open key come after it. A task right the first time
  never returns, and none returns a third time. Kept in memory only (`src/lib/practice-run.ts`): a
  reload starts clean, Next never waits. A task may carry a `variant:`, another example of the same
  skill asked when it comes back, with the screen's words it changes (`words:`); lessons 22 (the ad
  second in the list) and 4 (a message that hurries you and gives a number: call the one on your card) have one. A new `own:` in
  `practice.yaml`: one task of the same kind to do without the steps, shown under "Try it on your
  own" after the next lesson's key on the end page and at the end of the printed lesson (lessons 1,
  4, 5 and 22); no tick, nothing stored. `lessons:check` (rule `practice`): a variant is checked
  like a task on its own screen, `own:` is one or two sentences inside a step's letter budget
  without links, every language has the same ones, and a Try it whose first task asks to type is a
  hint (recognise or press first). Board: `docs/review/duo-retry-2026-12-20.webp`.
- **First steps on the device before any AI (review 2026-12-20, finding 10).** Three new lessons
  on the Start level, in the topic Your device: 23 Type in a box, 24 Take a photo and send it,
  25 Copy and paste (Lithuanian and English). Each opens with practice on a copy of a messages app
  (new `screen: messages`: type and send, hold a message to copy it, hold the box to paste, the
  camera key), then does the same for real with wordless drawings shared by every language
  (`media/shared/basics/`). A practice task can ask to press and hold (`hold: true`: a short tap
  says to hold longer) or start with words to fix (`start:`). The AI lessons that need a basic
  (5 to 10, 12) name it under "Good to know first"; copying is now taught by lesson 25, not by
  the AI lessons. The topic Your device now comes after The internet, so "How this website works"
  stays the first lesson of the first topic. The plan: docs/CURRICULUM.md, "First steps on the
  device". Board: `docs/review/start-basics-2026-12-21.webp`.
- **Check yourself on every lesson, honest answers, a reason on each (decision 010).** Every
  published lesson now ends with two or three questions, 75 in all (Lithuanian and English), at
  least one a situation, the wrong answers mistakes a beginner really makes. The answers stand in
  a mixed order worked out at build time from the lesson's id and the question's number
  (`answerOrder` in `src/lib/practice.ts`): the same in every language and on every build, without
  JavaScript, so a learner can no longer pass by always pressing the first key (it was the right
  one in all 12 questions; now in 30 of 75, and every place holds a right answer somewhere).
  `lessons:check` (rule `practice`): every answer needs `why:`, the right ones too; a question's
  SVG picture may not show a green tick or a red cross (lessons 22 and 24 got copies without
  them); a Try it item on view that is an ad or has the target's icon needs its own `wrong:` words;
  a lesson without questions is a hint that names it. A lesson may have `check:` without `try:`.
  `npm run new-lesson` writes a `practice.yaml` with two questions to fill in. Rubric point 13.
  Board: `docs/review/duo-check-2026-12-20.webp`.
- **A fork's pictures of this website are its own (review 2026-12-20, finding 13).** The pictures
  of this site (lesson 0's tour, lesson 2's login) never show its name or logo: the capture hides
  the header's (`[data-brand]`), so the Spanish fork's tour no longer says "Simple Steps". Where a
  picture must show the name (the login email), the capture keeps it in `capture/site-words.json`,
  and the gate fails on a site with another name that shows that picture ("run npm run capture …").
  The check of lesson 0's pictures (`capture-fresh.spec.ts`) now reads the language each page shows
  its pictures in: a lesson not translated yet shows the English pictures, checked against the
  English pages, not the copies `new-locale` left in `public/media/es/`. Its fingerprint of home
  now covers the header's words and the featured lesson too, and leaves out the base path. The fork
  test runs both checks on the Spanish fork. The build publishes only the pictures a page shows
  (lesson 2's stay out while saving is off; `check-dist` fails on one left in), and the check finds
  the copies of a picture with the name by their bytes; a two-character site name (學習) counts too.
  Forks: nothing to do; a fork that turns on saving
  progress retakes lesson 2's pictures (`npm run capture -- --lesson 02-save-progress --lang <code>`).
- **Simple first: at most one warning per lesson (owner 2026-12-21).** A lesson gets a good result
  quickly; safety only where an action is truly risky, as one calm line, never a step of its own
  outside the Stay-safe lessons; no busywork ([docs/LESSONS.md](docs/LESSONS.md#simple-first),
  [docs/DESIGN.md](docs/DESIGN.md#words)). New `lessons:check` rule `one-warning` (an error): outside
  the Stay-safe lessons (track `safe`, recipe `stay-safe`) a learner meets at most one `warning:` in
  a lesson, counted per device. The rubric (point 12) and the review prompt ask "Does the learner
  need this to get the result? Is anything here fussy, fearful or busywork?". Forks: a lesson of
  yours with more warnings fails until you keep one.
- **Any language, any alphabet (review 2026-12-20, finding 16).** One rule for language codes
  (`src/lib/locale-code.ts`, BCP 47 in its standard form) in the config, the lesson stamps, setup and
  every tool: `es-419`, `zh-Hant`, `sr-Latn` and variants (`de-CH-1996`) work, `pt-br` is refused
  with "written pt-BR". `npm run setup` gives a site name without Latin letters (Απλά Βήματα) an id
  from its address, never upstream's (which kept upstream's names and `allowUnverified`). The
  card's word code keeps words in any alphabet on both ends (Greek, Cyrillic, Korean, Hindi …; before,
  a Greek code came out as nothing): a new backend migration lets the server keep such codes.
  `content/<lang>/words.txt` may be in any alphabet (small letters; 1 to 10 characters in a script
  without capitals). A unit test makes a Greek fork from the English template; a browser test saves
  and restores a Greek word code through PocketBase. Forks with a backend:
  rebuild and restart it with the site.
- **Both ways between the tabs (review round 6).** The learner reads a step here and does it on
  the site, so every step that goes on in the tab the Open key opened now starts with both ways,
  with the site's name: "**Switch to the Google tab:** press ⧉ and choose it. Come back the same
  way: choose this lesson." (Android; iPhone: ⋯, “All Tabs”; a computer: the tabs at the top). The
  name comes from `open:`'s new `name:` (as the site's tab shows it), else the address on the key;
  `lessons:check` rule `way-back` fails when the key's step never says it. A step that involves
  another app says what to do first, then "**If you opened another app:** …" after its text
  (`wayBack.app.label`). New `away: notice`: a step done on the site with a notice from another app
  (a texted code read at the top of the screen) gets both lines (lessons 1 and 18). Lesson 0's step
  about tabs and its three drawings teach both directions (new numbers). "Show me how to switch
  tabs" replaces "Not back here? Show me how". On a Try it step the Open key is a plain key until
  the practice is finished, then the amber one. The device question on a step's address is named
  like the step ("Ir aš moku · 8/8 …"). New strings `wayBack.site.*`; changed `wayBack.tab.*`,
  `wayBack.app.label`, `wayBack.how.*` (renumbered like the drawings). Forks: translate them, add
  `name:` where your site's tab shows another name than the address, and run `npm run lessons:check`.
- **Clarity round 2: every step fits its letter budget, and the budget is an error now.** All 23
  lessons were trimmed to one action in sight (Lithuanian 240, English 220 letters of text and
  warning; the rest moved into the folded tip), then read again by the four readers: 41 MAJOR
  findings, all fixed in LT and EN (ChatGPT's phone + menu as it is today, the computer way in
  sight, Shift and Enter for a new line, a phone already signed in to Google), 246 MINOR, 184
  fixed. `meta.textBudgetStrict` is `"true"` in en and lt, so `lessons:check` and the build stop a
  published step over the budget; `new-locale` writes `"false"` for a new language. New rule
  `first-visit` (error) from the optional list `meta.cookieWindows` (`host = key`): a step whose
  Open key goes to a listed site, and a short version with that key, names the cookie window's key
  in its text or warning (chatgpt.com added); rule `label` does not ask a drawing to number that
  key, and the build now reads the optional lists too. More EN `meta.hardWords` (tidy, dull, odd,
  neat, your own case, in the notice). Level 3 is „DI naujokams“ / "New to AI". Drawings redrawn
  as the learner finds the screen: copilot.com, switches still on, boxes ticked, numbers in
  pressing order, new `safety/save-number.svg` and `chatgpt/phone-plus-camera.svg`; lessons 0 and
  2 re-captured; a unit test now fails when one step picture has a different number of marks in
  two languages (`npm run marks` once took the site's amber step circle for a number). Changed EN
  `lessons.offNote`. Forks: `new-locale` copies the source's `meta.cookieWindows` (the copied
  lessons name those keys); list the keys your visitors see once you translate (empty turns the
  rule off), set `textBudgetStrict` to `"true"` once your steps fit, run `npm run lessons:check`.
  English lessons no longer put words in brackets right after a button in bold ("**Paste**. On a
  computer, press Ctrl and V together."; a unit test): a fork's copy failed rule translation. Board: `docs/review/clear-r2.webp`.
  After an outside review (23 MAJOR, all fixed in LT and EN): a link `tab:<screen>` opens one of
  the site's own screens in a new tab (lesson 2 sends the learner to **My progress** so, and the
  lesson stays open); rule `open` also stops the text of a Try it step, or a step to read, that asks
  for typing into the address bar (lessons 5 and 22); rules `first-visit` and `label` read a cookie
  key whatever its capitals; `copilot.com = Reject` in `meta.cookieWindows`; translation stamps
  write their ids in quotes (`--mark`, `new-locale`, `migrate`; a unit test fails on a bare one).
  Lesson 15 has a step 8 (Copilot, with its cookie strip and a way on when it asks to sign in). New
  drawing `safety/two-step-page.svg`; redrawn `chatgpt/voice.svg` (the stop square),
  `chatgpt/phone-camera.svg` (the iPhone's **Use Photo**), `claude/sign-up.svg`, and two switches
  drawn still on; lesson 19's sign-in picture re-captured through copilot.com's own key. Forks: add
  copilot.com's key to your `meta.cookieWindows` if your visitors see that strip, and run
  `npm run i18n:status -- --mark <lang>/<id>` once per translation to quote its stamp.
- **Clarity round 8: a shorter tab line, the Mac's way to Notes, and a notebook that is advice.**
  Round 7's fixes were checked on the built site (7 of 7). On a phone, the line under the title of
  a step done in another tab is shorter ("Work in the Google tab." plus the phone's key) and stays
  within three lines at 320 px, so the picture starts higher (the fold test now checks it). Lessons
  23 and 25 say how a Mac opens Notes (Cmd and space, type Notes, Enter) and where a Chromebook
  starts a message. Lesson 3: step 5 says what another email switches on (its second lock), and
  step 4 (write passwords in a notebook) is advice to read, not a task to tick. Then five readers
  and a checker read every lesson on one device each: 2 MAJOR, both fixed (lesson 10 works with any
  message and says what to press when the reply waits; lt 25 names Notepad in English too). Smaller
  fixes: plainer words in lessons 4, 6, 7, 9, 11, 12 and 15; deleting a chat in lessons 17-19 says
  once that it is for good; lesson 18 leaves the training switch alone when it is already off;
  lesson 20 ticks the removal step for who keeps the extension. Forks: translate the changed
  `wayBack.site.short` words, then run `npm run i18n:status`. Board: `docs/review/clear-r8.webp`.
- **Clarity round 7: the step says where to do it, and a computer has its own steps.** The four
  MAJOR the outside review of round 6 left open are fixed. On a phone, the line under the title of a
  step done in the tab an Open key opened now names the phone's key too ("Do this step in the Google
  tab. Press [the square with a number] and choose it."), not only Help. Lessons 23 (typing) and 25
  (copy and paste) have their own computer steps and drawings: Notepad from the Start button,
  Backspace, selecting with the mouse, holding Ctrl and pressing C or V; the device question comes at
  the first step that differs, and a lesson for every device whose step 1 is the same everywhere can
  still be home's first try. Lesson 3 step 7 says where another email changes its password; lesson
  25 step 1 says what a click replaces; lesson 8's short version works on a computer; lesson 11 on a
  phone says how to get back to the browser from the document's app. Then five readers and a checker
  read every lesson again on one device each: 4 MAJOR, all fixed (3.5 "already on?" ends with the
  tick and another email switches it on in its settings; 7.5 "Not sending it today?" ticks; 25.5 says
  how to open Notepad itself; lesson 8's short version tells a computer reader with the photo on the
  phone to open the lesson there). "If you opened another app" now says "go to the home screen and
  press the browser", which works with three keys at the bottom or a Home button too (the swipe did
  not). The short versions of lessons 6, 7 and 9 have their own Open chatgpt.com key. `lessons:check`
  takes its phones and computers from `devices.ts`. Learners' progress in lessons 23 and 25 moves
  with the new steps (migration `1766500000_clear_computer_steps`). Forks: translate the new
  `wayBack.site.go.*` words and the changed `wayBack.app.*` words, then run `npm run i18n:status`.
  Board: `docs/review/clear-r7.webp`.
- **Clarity round 6: who has nothing to do here still ticks.** The outside review of round 5 was
  checked on the built site (15 of 15 fixed), then five readers and a checker read every published
  lesson again: 23 MAJOR, 19 fixed. Most were a task some learners cannot do: a computer without a
  microphone or a photo (lessons 16-19), no message to check (12), a client with no quote yet (9),
  another email service than Gmail (3), the code email in Spam (2), the Copilot sign-in wall (15).
  Those steps now say "No microphone? Press **I did it, next**." and the like. New rule `may-lack`
  in `lessons:check` (an error in a published lesson): a computer task that names a word of the new
  list `meta.lackWords` (en "microphone") must say in the text what to do without one. Lessons:
  lesson 8 has its own Open key (chatgpt.com) in the short version; the paper route of lesson 11
  names each phone's key; lesson 21's practice ends for Edge too; lessons 23-25 say what a computer
  does (Notepad, a click, double-tap where you pasted). Forks: add `meta.lackWords` to your locale
  (a word your lessons use for a part many computers lack) and run `npm run lessons:check`. Board:
  `docs/review/clear-r6.webp`.
- **Clarity round 5: a task with nothing to do ticks, so every learner can finish.** Five readers
  and a checker read every published lesson again on the built site (lt and en, each device
  version). A lesson is finished when every task is ticked, and **Skip this step** gives no tick:
  "Signed in? Go to step 3." or "Not there? Skip this step." left the lesson unfinished for good
  (lessons 1, 3, 12, 16-19, 21). Those steps now say "Press **I did it, next**", and new rule
  `skip-unfinished` in `lessons:check` (an error in a published lesson) fails on the old wording:
  a sentence after a question that starts with a word of `meta.skipWords` or names the skip key.
  The step page's own keys are no controls of its picture (rules mark-on and label). Lessons: the
  QR route of lesson 1 to its end, a computer in the drawings of lessons 3 (steps 5, 7) and 22
  (last step), the no-photo route confirmed (6), a message on another device and selecting with
  the mouse (10, 12), copying in sight and paper on a computer (11), opening Notepad (23, 25), one
  extension to look at (20), "open your email" (18). The code email ends with the save link
  (lesson 2 step 7 said "the link at its end"; the footer's bare site address came last). Lesson
  0's clip no longer shows the footer's contact address. Forks: run `npm run lessons:check`; lt
  `meta.skipWords` now has "eikite prie". Board: `docs/review/clear-r5.webp`.
- **Clarity round 5, the outside review fixed.** A device's last step finishes the lesson even with
  another device's version after it in the file (lesson 10's phone step 7): `forwardKeys` in
  src/lib/progress/devices.ts, used by rule `skip-unfinished` and the nav-words test. New rule
  `link-mid-task` (an error): once a step has sent the learner out, another lesson is named in
  words, not linked (the link replaced the tab they come back to: lessons 2, 3, 12, 13, 18).
  `meta.skipWords` gains "just read" (lt „tik perskaitykite“): lesson 20 steps 7-8 now tick for
  a learner who added nothing. Lessons: no SMS on the same phone, use a computer, in sight (1.7);
  select the lines first, then **Copy** (10.1, 11.1, 12.2); "no account wanted" ticks (16.2) and
  keeping a chat's files back in sight (16.8); Copilot's older **Privacy** route in sight (19.6);
  a Chromebook writes in a new email (23.4-5, 25.3-4, and the next step names the chat or email);
  a computer reader starts lessons 6 and 8 from step 1 on the phone, so step 1's tick is there too.
  Lesson 2 step 7's picture is the code email's link (capture), not the "Finished" state.
- **Clarity round 4: "skip this step" in sight, each phone its own picture, the way back from a
  tab of this website.** Five readers and a checker read every published lesson again on the built
  site (lt and en, each device version): of the outside review's MAJOR findings of round 3, all but
  one are fixed (lesson 22's results list is still drawn for a computer); 34 new MAJOR, 30 fixed,
  the other 4 are the way back on a phone (lessons 18-21, a layout change). New rule in
  `lessons:check`, an error in a published lesson: `skip-in-tip` (a tip that says "… ? Skip this
  step" or "Go to the next step" for a case the learner meets: say it in sight; new optional list
  `meta.skipWords`). A step with a link to one of this website's own screens that opens in a new
  tab (`tab:`) starts its part like an Open key: the next steps say "Do this step in the … tab"
  (lesson 2). Lessons: "already there / nothing asked? go to step …" in sight (1, 3, 16, 19), an
  iPhone's own password, + and photo menu and Back key drawn as Safari shows them (1, 6, 8, 11,
  16, 22), the computer's way in sight (7, 8, 11, 23, 25), a photo of only the lines you need and
  its Check yourself answer (6), a call or no message to paste (12), the AI button and the order
  of presses in Chrome's AI panel (21), Copilot's four switches and its Gmail key (19), Edge's
  Lithuanian button names (20), Cut and Copy in the order phones show them (25). `meta.touchWords`
  (lt) knows the camera. Forks: fill `meta.skipWords` (optional) and run `npm run lessons:check`.
  Board: `docs/review/clear-r4.webp`.
- **Clarity round 4, the outside review fixed.** A fork's unit tests no longer read
  `locales/lt.json`. Lesson 21 has one task to switch the AI off (step 10, Edge as step 9 shows, or
  Chrome), so following either browser's way finishes the lesson; Chrome's drawing rings the line to
  press. Lessons 9 and 10 copy AI's text in a step of its own before pasting and sending it, with a
  phone's and a computer's picture; lessons 11 (step 1) and 22 (step 5) have a phone's and a
  computer's own version. Saved progress follows (`src/lib/progress/moves.ts` rows `2026-12-clear-*`,
  server migrations `1766400000`, `1766400100`). New step field `inTab:`: the title a site tab shows
  after a key opened another page in it (lesson 2: Save my progress). The code email links to the
  save page in the learner's language (new placeholder `{{site.home}}`; the inactive-account email
  no longer adds the default language's code). Pictures of this site hide the footer's contact, and
  the capture records a picture that shows the operator's email. `lessons:check` mark-on: every
  screenshot needs its `picture-marks.json` record, on any step; `later` is refused for a control on
  a route of its own the picture does not show. Lessons: the one line to share only the lines you
  need is back (10, 11, 12), every required press in sight (1, 4, 16, 20), no `lesson:` link in the
  middle of a task (16, 17, 19), a new practice chat before deleting one (19), `unverified:` for
  help-page labels (3, 19, 20). Forks: delete the `2026-12-clear-*` rows only if you keep your own
  versions of those lessons; use `{{site.home}}` in your emails.
- **Clarity round 3: a picture says what it marks, and the computer and the Mac are in sight.**
  Five readers and a checker read every step of 23 lessons again on the built site (lt and en,
  each device version) and against the vendors' own pages, signed out: 20 of the 25 outside MAJOR
  findings of round 2 were fixed as found, the other 5 are now; 19 new MAJOR, 17 fixed (2 belong
  to the learner-safety lane), 104 MINOR, 72 fixed. New field `marked:` beside a picture's `alt:`:
  the bold words of the controls its marks are on (or the look the text gives an icon, "sound
  waves"). New rules in `lessons:check`, each an error in a published lesson: `mark-on` (a step
  that names a control in bold shows a picture with a mark and says in `marked:` what it marks,
  in the text's words; a screenshot without a mark in `capture/picture-marks.json` fails),
  `switch-state` (a step that switches something off, from the new optional list
  `meta.offWords`, draws the ringed switch on), `mac-keys` (Ctrl in a lesson for Macs too names
  Cmd beside it); rule `touch` counts only the text and warning (the tip waits folded); a hint
  when a lesson about another company's app has no `reviewed:`. `meta.cookieWindows` takes a
  window's other keys after `+` (`gemini.google.com = Reject all + Read more`) and lists
  `claude.ai = Reject`. Lessons: the same-phone way past Google's QR code (1), changing a password
  on Google's own page (3), ChatGPT's cookie window drawn for computer and phone (5), a computer
  reader moves to the phone (6, 8, 11), copied text is pasted on the same device (7, 10, 12),
  ChatGPT's no-account ways (16), Copilot asks to sign in (15, 19), no account for the browser's
  AI (21). New drawings `chatgpt/cookies.svg`, `safety/password-page.svg`; `email/phone-code.svg`
  rings Next. Forks: add `marked:` to your own lessons' pictures (`npm run lessons:check` names
  each), fill `meta.offWords` (`new-locale` leaves it empty), and run `npm run lessons:check`.
  Board: `docs/review/clear-r3.webp`.
- **Try it on the privacy switches (decision 009).** Five more lessons practise on a look-alike
  of the settings, on their own privacy step: find the row among believable look-alikes (a "Delete
  all chats" row is not the training switch), open it, switch it off. Lesson 16 (ChatGPT: your
  name, Settings, Data controls, Improve the model for everyone), 17 (Gemini: untick chat content,
  then Turn off), 18 (Claude: Help improve our AI models), 19 (Copilot: Saved memories and Allow ads
  personalization) and 21 (Chrome's Share current tab by default; the end says the Edge way too).
  Lesson 20's practice moves to step 4, the step it practises: it opens the extension from the
  list and reads its maker on its page (the store screen's new `details: true` and state
  `details`), and no longer presses Add to Chrome ahead of step 6. The order
  rule is about one task: a `how-to` keeps its Try it before every step to do; an `app-tour` or a
  `stay-safe` lesson may practise any of its steps to do (`lessons:check` rule `recipe`, counted
  along each device's steps). On such a later step "Do this step in the … tab" moves after the
  practice. The settings screen gains a tick box row (`tick:`) and a key row (`key: true`), new
  strings `practice.parts.ticked` / `unticked`, and four icons (database, log-out, palette,
  sparkles). `lessons:check` now fails a Try it that names in bold a label its step does not say
  (lesson 16 had made up Lithuanian names for the English screen labels its step teaches), or, in
  an app tour or a stay-safe lesson, presses a key a later step teaches. New `away: browser`: a
  step done in the browser's own settings, from any tab, gets no "Do this step in the … tab" line
  (lesson 21's switch said "the Wikipedia tab"). Forks: translate the five new `practice.yaml`
  files and the two strings (or delete the files: the steps work without), then run
  `npm run i18n:status`.
- **Clarity round 3, outside review fixed** (its fixes reached main with round 4). New field `unmarked:` beside `marked:`: a control
  the text names in bold that the picture does not mark, with the reason (`earlier`, `later`,
  `device`, `shown`), which `lessons:check` holds true; `mark-on` now fails on a bold control
  neither marked nor listed, on a do step's picture missing from `capture/picture-marks.json`,
  and `switch-state` reads steps to read too. New list `meta.phoneWords` (the word for a phone,
  for `device`). Lessons: the request drawn before sending with the arrow to press (5, 7, 9, 10,
  13), an iPhone's own photo menu (6, 8, 11, 16), one device and the computer route in sight for
  copy and paste (9, 10, 11, 12), a signed-in route on every AI lesson (16-19), keep a chat's
  files (16), work or school accounts (17), a made-up question and one practice chat (19), one
  store route for Chrome and Edge (20), switching the AI off is two steps, Edge and Chrome (21,
  a move row keeps finished steps; its Try it moves with Chrome to step 10). `wayBack.tab.iphone` and `wayBack.site.iphone` name the two
  squares too. Lesson 20's screenshots need Google Chrome (`CHROME=`, docs/CAPTURE.md). Forks:
  fill `meta.phoneWords`, translate the two `wayBack` lines, and add `unmarked:` where
  `npm run lessons:check` asks.
- **Try it on five more lessons.** A look-alike screen on the first step to do of lesson 1
  (Google's sign-in page: **Create account**, then **For my personal use**), lesson 3 (a password
  from words, then the capital letter and number a site asks for), lesson 4 (open Phone, then
  choose the bank's real number: the back of the card, not a message or a caller), lesson 6 (open
  the camera, then cover your ID, account and card numbers first) and lesson 20 (a store with two
  look-alike translators: add the one its maker offers). Real lessons now use the phone's home
  screen and the store too. Practice items (links, results, apps, rows, answers) refuse keys of
  their own: in a one-line YAML item a comma ended the text without a word (`{ text: Yes, the card,
  right: true }` showed "Yes"). A new e2e test answers every practice with a finger at 360px, each
  wrong answer first. Forks: translate the five new `practice.yaml` files (or delete them: the
  steps work without) and run `npm run i18n:status`.
- **Less to read, a clear win (council 2026-12-18, decision 008).** A step shows one action: its
  title, picture, text, Open key, warning and "I did it, next". The tip, both ways between the tabs
  in full, "If you opened another app" and "Show me how to switch tabs" wait in one fold after the
  text, closed on every visit, whose key names them ("Help: tabs and tip"; a `<details>`, so it
  works without JavaScript). On the Open key's step "Back to this lesson" stays in sight; later
  steps say "Do this step in the Google tab." with "Tab gone? Open Google again". Lesson 1, LT, on a
  390px phone: 115 → 95 visible words on step 7; all 164 steps: LT 85 → 72, EN 113 → 95 on average.
  A lesson's first page puts its Start key first, on a phone's first screen, the short version right
  under it. The end of a lesson says "You can now: …" with the names of the skills in `teaches:`,
  the next lesson's key right under it, then the printable progress card (no score, streak or
  badge). `lessons:check`: new rule `text-budget`, a hint when a step's text and warning hold more
  letters than `meta.textBudget` of its language (lt 240, en 220; an error with
  `meta.textBudgetStrict: "true"`); new rule `teaches` (an error without it). Try it first, a pilot:
  `practiceFirst: true` opens a lesson with its practice on step 1 and its key says "Try it right
  away" (lesson 5; lesson 22's practice moved from step 6 to step 1). New strings `player.extra.*`,
  `player.canNow`, `wayBack.site.short`, `lessons.tryFirst`, `meta.textBudget`,
  `meta.textBudgetStrict`. Forks: translate them, set your language's budget
  ([TRANSLATING.md](docs/TRANSLATING.md#the-sites-own-words)) and give every lesson `teaches:`.
- **Clarity round 1: four readers.** Every published lesson was read step by step as four
  beginners would read it (an Android mechanic who never used AI, an office worker at a computer, an
  iPhone at text 150 %, a reader of English as a second language): 21 MAJOR findings, all fixed in
  LT and EN. A step only a phone can do (hold a finger, the camera) now says what to do on a
  computer; warnings stand before the risky step; in the AI-app lessons a phone opens the side menu
  first; lesson 22 names Google's cookie window. New `away: none`: a step done on paper or by hand
  gets no come-back card and no line about tabs or apps; a drawing that shows no screen says
  `data-screen="none"` on its `<svg>`, and `lessons:check` (rule `come-back`) fails when its step
  lacks `away: none`. New rule `touch` (error) and hint `plain`, from three optional locale lists:
  `meta.touchWords`, `meta.computerWords`, `meta.hardWords` (`phrase = plainer phrase`). Rubric
  points 9 to 11 (every reader's device, nothing out of order, the first visit). Changed EN
  `lesson.unverified` ("a different name"). Forks: fill the three lists for your language (empty
  lists turn the checks off) and run `npm run lessons:check`.
- **One way back that always works (review round 5).** Back brings the lesson only right after
  opening; after a page or two on the site it never does. Now every step that goes on in the tab
  the Open key opened says, under its title, the way that always works, for the learner's device:
  "**Back to this lesson:** press ⧉ at the top right, then its tab" (Chrome on Android), "press ⋯
  at the bottom right, “All Tabs”, then its tab" (Safari on an iPhone, iOS 26), "press its tab at
  the top of the window" (a computer); a step done in another app says the way back from the app.
  Which steps get it is found from the steps' data (`src/lib/come-back.ts` › `wayBackLines`), and
  `lessons:check` rule `way-back` fails on a step whose place it cannot tell. Back stays as the
  shortcut on the Open key's step. **Not back here? Show me how** opens lesson 0's drawing of the
  way back over the step, the lesson's address unchanged (also behind the come-back card's "How to
  come back here", which used to leave for lesson 0). The Open key is the amber key until it is
  pressed. After Try it the key stands in the "Practice finished" box, in sight above Back / Next.
  A step page's tab is named "Ir aš moku · 3/8 …" (site, step, lesson). Lessons 1 and 18: a texted
  code is read in the notice at the top, without opening it (`away: true`); lesson 1's tip no longer
  sends the learner to type an address. New `lessons:check` check: a step naming a text message, a
  notification or another app's code needs `away: true` (`meta.appWords`). New strings `wayBack.*`
  (`tab`, `app`, `icon`, `how`), `open.opens`, `open.shortcut.android|iphone`, `player.tabTitle`,
  `meta.appWords`; lesson 0's iPhone drawing shows More (⋯) then All Tabs. Forks: translate the
  new strings, then run `npm run lessons:check` (`away: true` on your steps done in another app).
- **Every email address can be copied with one press.** Next to each address (footer contact,
  privacy, terms, accessibility, "Who runs this site", any address in a lesson) there is a "Copy"
  key and one line under it: "Press "Copy", then paste the address into the "To" box of your own
  email." The key says "Copied" for two seconds and screen readers hear it; old browsers fall back
  to select-and-copy; without JavaScript the line says to select and copy the address. The address
  stays a `mailto:` link. One markup for all of them (`src/lib/email-copy.ts`,
  `src/components/EmailAddress.astro`; Markdown `mailto:` links and bare addresses get it by
  themselves), words in `locales/<lang>.json` › `email.*` (forks: translate them). `check-dist`
  fails on a `mailto:` link without its key.
- **Review round 4.** The come-back card ("Keep this lesson open") stands under the step's title,
  on the first screen of a phone. Lesson 22 looks at each part first, practises on the look-alike
  page, then does it for real; its back arrow and the address bar of lessons 1 and 5 are named
  without "at the top"; lesson 22's picture is numbered 1, 2, 3. New `lessons:check` rules: `numbers`
  (a drawing's numbers have no gap), `recipe` (no step to do before the Try it practice, an error)
  and `position` (a hint: a place word next to the address bar, the tabs or **Back** in a step for
  every device; each language's words in `locales/<lang>.json` › `meta.positionWords`,
  `meta.controlWords`).
- **"Open gmail.com": the learner never leaves the lesson tab.** A step that sends the learner to
  a real website has `open: https://…` in its data, and the player shows a big key with the real
  address under the title. It opens the site in a new tab (`target="_blank" rel="noopener"`), with
  one line on how to come back for the learner's device (Back closes the new tab in Chrome and
  Safari on a phone) and a link to lesson 0's way back. Typing an address is practised only on a Try
  it screen. Lessons 1, 5 to 13, 16 to 20 and 22 open their websites with the key; lesson 0's new
  tab is rewritten around the key and Back, with the tabs and the app list as the fallback, and new
  drawings. The come-back card stays for steps that send the learner to another app. New
  `lessons:check` rule `open` (an error): a step to do that names a real web address without
  `open:`, or tells the learner to type into the address bar outside Try it; each language's words
  in `locales/<lang>.json` › `meta.addressWords`, `meta.typeWords`. New strings `open.button`
  ("Open {address}"), `open.back.any|android|iphone|computer`, `open.how`; `comeBack.how` now says "How to come back
  here". Forks:
  add `open:` to your own lessons' steps that send learners to a website ([LESSONS.md](docs/LESSONS.md#doing-it-on-the-same-device)).
- **Never leaving the lesson covers every text, not only steps.** Every outside link in a lesson's
  or a page's text opens in a new tab (`target="_blank" rel="noopener"`) with a small new-tab icon
  and, for screen readers, "(opens in a new tab)": new string `open.newTab`; `check:dist` fails on
  an outside link that stays in the tab. A lesson can put the Open key under its short version
  (`open:` on the lesson, next to `short:`); lessons 16 to 19 and 22 do, and their short versions
  name the key instead of "Open chatgpt.com" or "press the address bar". Rule `open` of
  `lessons:check` now reads every text a learner reads (short version, summary, introduction,
  explanations, tips, warnings, Check yourself, the end of Try it, the legal pages): an address to
  go to in plain words, or typing into the address bar, is an error; a link or a key name passes.
  New words per language: `meta.goWords` in `locales/<lang>.json`. Tips in lessons 1, 18 and 19
  link to the page they name. Forks: translate `open.newTab` and `meta.goWords`, then run
  `npm run lessons:check` and turn named addresses into links or keys.
- **A featured lesson on home.** `featured:` in `site.config.yaml` names one lesson; home shows it
  as a short link above its title ("Jump straight in: Your first question to AI" upstream), on the
  first screen of a phone. Leave the line out for none. New string `home.featured`.
- **My progress starts with "Continue where you stopped"** (the lesson and step, as on home), then
  the lessons in three lists: started, finished, not started yet (short rows). New strings
  `progress.listStarted`, `progress.listDone`, `progress.listNew`.
- **Lesson 0's new tab, per device.** "Do it for real on the same phone or computer" now has a
  version for Android (Chrome's square with a number), one for an iPhone (Safari's two squares) and
  one for computers (the **+** after the tabs, Ctrl+T), each with its own numbered drawing. A lesson
  for every device (`platforms:` names all five) plays its shared first steps without asking and
  asks "Which device do you have?" on the first step that differs. New step field `control:`
  (`tabs`, `back`, `address-bar`) and `lessons:check` rule `control`: a step that teaches one of
  them (or `comeBack: true`) needs a version for each device of the lesson.
- **Checks that stop each kind of lesson mistake from coming back** (`lessons:check`, the build,
  the gate; [docs/LESSONS.md](docs/LESSONS.md#3-check-npm-run-lessonscheck)):
  - errors: "Adapt for your country" left anywhere; a translation whose country place is word for
    word its source's; a straight `"` or another language's quotation mark (each language names its
    own in `locales/<lang>.json` › `meta.quotes`); a translation that publishes its source's
    screenshots byte for byte (the stand-ins `new-locale` copies); a Try it task whose target the screen hides in that state; a drawing
    that labels none of the several controls its step names;
  - hints: a link to a national or government site outside a country place; a step over 25% longer
    or shorter than in the default language; a short-version line that keeps another language's
    screen word bare (`meta.letters`);
  - the gate runs `npm run i18n:status -- --strict`: a published translation must name its source
    (`translatedFrom`). The English lessons now do.
- **`unverified:` and `allowUnverified`.** A lesson whose button names nobody could read off the real
  screen says so; its steps go live only where `site.config.yaml` has `allowUnverified: true`, with
  "Not yet checked on a real screen" on its first page; elsewhere the site shows its short version.
  `npm run setup` sets it to `false` for a new site. Lessons 16, 18 and 19 carry it.
- **Do it for real on the same phone, then come back.** Lessons that send the learner to another
  website or app no longer lose them: lesson 0 has a new last step, "Do it for real on the same
  phone or computer" (a new tab, the way back through the tabs and the list of open apps; Ctrl+T,
  printing or a second device in its tip), and the first such step of every other lesson shows a
  card once: "Keep this lesson open: do it in a new tab or in the app, then come back here", with a
  link to that step. "Got it" closes it on the device for good (`<siteId>:come-back:v1`, in the
  privacy pages). Which step shows it is read from the step's data (a web address, a picture of
  another app, or `away: true`); forks get it with their lessons
  ([docs/LESSONS.md](docs/LESSONS.md#doing-it-on-the-same-device)).
- **Checks for numbered pictures and old screenshots.** `lessons:check` rule `numbers`: every number
  on a step picture is in the text as "(1)" (or a numbered list), and every "(1)" is on the picture;
  a screenshot's numbers come from `capture/picture-numbers.json`, written by `npm run capture`. A
  capture of lesson 0 keeps a fingerprint of the pages it shows; the gate fails with "run npm run
  capture -- --lesson 00-how-to-use --lang <lang>" when the player, home or lesson 0 changed since.
- **`npm run migrate -- <name>`** runs a one-time upgrade from `scripts/migrations/`; without a name it
  lists them. A table in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#command-line-tools-scripts) names
  every command-line tool, and a test keeps it whole.
- **Lessons good by construction: step kinds, recipes and four layers.** Every step says what it
  asks of the learner, `kind: do` (act now: only these steps have the "I did it" tick), `read` (an
  idea or advice) or `spot` (an example to recognise, its signs marked). Every lesson names its
  shape, `recipe: how-to`, `stay-safe`, `understand` or `app-tour`; `lessons:check` warns when the
  steps do not fit it and `npm run new-lesson` asks for it and writes the steps of that shape. New:
  `npm run lesson:sheet -- <id>`, the lesson on a phone in light and dark with the first screen
  marked, for every lesson pull request, plus a review pack; a review rubric and prompt for
  maintainers (`docs/review/LESSON-RUBRIC.md`, never in the gate, no keys or services); testing
  with real beginners (`docs/USER-TESTING.md`). The four layers and a Definition of done:
  [docs/LESSONS.md](docs/LESSONS.md#the-four-layers).
- **Lessons by level, and "Where do I start?".** Every lesson has a level (First steps, Everyday,
  Confident, Advanced) and a topic. The lessons list goes level by level, each lesson after the
  ones it builds on; home, "Next lesson" and "next for you" follow the same path. New pages: lessons
  by topic (`/lessons/topics/`), the levels with a separate AI ladder (`/levels/`, `/levels/<id>/`)
  and "Where do I start?" (`/where/`): one yes/no question per page that suggests a level, plain
  links, nothing stored (only levels with lessons take part; a site with lessons on one level has
  no such pages). A lesson's first page shows its level, the devices it is for and "Good to
  know first", the lessons that teach what it builds on. Nothing is locked
  ([docs/CURRICULUM.md](docs/CURRICULUM.md)).
- **Diagrams for "Explain it simply".** Besides a drawn scene (`image:`), an explanation can be a
  diagram of the kit: `diagram: flow` (or `compare`, `before-after`, `what-goes-where`, `layers`,
  `cycle`) and a few parts (people of the drawings, Lucide icons from a short list, a look, a tick
  or a cross). The site draws it wordless, in the style and palette of the scenes, light and dark,
  only as tall as it needs; when the sheet opens it builds up once in reading order (not with
  reduced motion, not in print). Authors: [docs/LESSONS.md](docs/LESSONS.md#a-diagram-instead-of-a-drawing);
  the kit and the picture rubric: [DESIGN.md](docs/DESIGN.md#diagram-kit).
- **One lesson, several devices.** Where a step differs by device, a lesson asks once "Which device
  do you have?" and then shows only that device's steps, counted from 1, at
  `/lessons/<id>/<device>/…`. The device is in the address, never stored. Lists, home, "My
  progress" and the progress card count the learner's device. No lesson uses it yet;
  `npm run devices-e2e` (part of the gate) tests it on two test lessons in a scratch copy.
- **Try it and Check yourself.** A lesson may have a `practice.yaml`: a look-alike screen of our own
  under one step (browser, search page, app store, phone home screen or settings, every word from
  the file) with a few tasks: press a part, type in our own field, or pick an answer. Each try gets
  a plain answer, a hint rings the part; nothing is counted, stored or sent, and without JavaScript
  the step stays as it was. Two or three picture questions at `/lessons/<id>/check/`, offered at
  the end of the lesson, unfold right or not and why. `lessons:check` checks the file and that every
  language has the same one ([docs/LESSONS.md](docs/LESSONS.md#try-it-and-check-yourself)).
- **New lesson: Find a recipe on the internet** (level Everyday, topic Internet): type in the
  address bar, skip the ads, open a result and come back, then practise on a look-alike search
  page. Lesson 5 (first AI question) gets Try it on its first step and three questions.
- **Room for hundreds of lessons.** Lesson ids may have up to four digits: after `99-…` comes
  `100-…`, and no older address changes. The progress card's QR code names lessons by number (600
  finished lessons fit; cards printed before still restore); the printed card lists only the lessons
  started or finished, one line for the rest, and puts the code first; when a learner's progress
  is more than the code holds, one line says how many lessons are left out. Saving with email
  takes up to 1000 lessons per learner. The word code of the card keeps the same short text as the
  QR code, so it no longer stops at about 60 lessons; typed words now ask before they add anything,
  like a card link. Redeploy the backend with the site (an older one cannot make words; words made
  before still restore). A build with 522 lessons took 25 seconds
  ([Known limits](docs/ARCHITECTURE.md#known-limits)).
- **For authors: levels, topics and skills are content.** `content/<lang>/levels.yaml` (levels, the
  AI ladder from understand to delegate, the questions of "Where do I start?"), `content/skills.yaml`
  with names in `content/<lang>/skills.yaml`, and the lesson lines `level:`, `ai-stage:`,
  `teaches:`, `uses:`, `platforms:` and a step's `only:`
  ([docs/LESSONS.md](docs/LESSONS.md#levels-tracks-and-skills)). The build and `lessons:check` refuse
  unknown ids, skills that wait for each other, two lessons with one number, and ids or numbers of
  questions per level that differ between languages, and hint at a skill nobody teaches or a level
  without a safety lesson.
- Lessons 20 (browser extensions: check the maker, the reviews and what it asks for; pin, remove,
  warning signs) and 21 (AI in the browser: what the built-in AI of Edge and Chrome reads, where it
  has no place, agents and their stop button, how to switch it off), in Lithuanian and English, in
  the group "Get to know AI". Their facts carry `reviewed: 2026-12-14`. Forks: the step 1 tip of
  lesson 21 says which built-in AI is offered in the country ("Adapt for your country" in English).
- Wordless drawings of a generic browser, its add-ons and its AI panel
  (`public/media/shared/browser/`). No company's screen is copied.
- Four lessons in the new group "Get to know AI", in Lithuanian and English: start with ChatGPT
  (16), Gemini (17), Claude (18) and Copilot (19). Each has the same eight steps: open it, sign up
  for free, first question, voice, a photo, switch off training on your chats, a temporary chat,
  delete chats. Button names come from each company's help pages (sources and the date in the
  front matter, `reviewed: 2026-12-14`); `capture/manual/ai-providers.md` lists what a person
  still has to check on a real screen.
- Wordless drawings for these lessons (`public/media/shared/ai/chat-sign-up.svg`, `chat-voice.svg`,
  `chat-training-off.svg`, `chat-temporary.svg`, `chat-delete.svg`).
- **All 13 lessons are published with every step, in Lithuanian and English.** Steps whose screens
  no script can reach (an AI app, the code sent to a phone, the terms page) show wordless drawings
  instead of "picture coming" cards, so no lesson waits for a test account and a translation needs
  no new pictures for them. Real screenshots can still replace a drawing: `capture/manual/` lists
  them as optional work.
- Three lessons in the new group "Get to know AI", in Lithuanian and English: what AI is and how far
  to trust it (13), AI agents (14) and which AI to choose (15: a short, fair "if you ... then ..."
  guide that leads to the lesson for each app). Sources and the day they were checked are in the
  front matter (`reviewed: 2026-12-14`). Country facts sit in tips: real ones in Lithuanian, "Adapt
  for your country" in the English template (lesson 13 step 9, lesson 15 step 4).
- Wordless drawings for lessons 13 to 15 in a new folder, `public/media/shared/ai-basics/` (21 files):
  ideas instead of screens, an agent at work, four AI apps as four plain shapes.
- Lessons can say when their facts were last checked: `reviewed: 2026-12-14` in the front matter
  (optional; for lessons about other companies' apps). `npm run lessons:check` gives a hint once
  that day is over 6 months old. A hint only: the gate never fails because time passed
  (docs/LESSONS.md, "Keeping facts fresh").
- Wordless drawings of a generic AI chat app (`public/media/shared/ai/chat-*.svg`: open, send,
  answer, shorter, ask more, plus sign, camera menu, photo with a question, copy, typed notes), of
  pasting on a phone and photographing a sheet (`…/ai/paste.svg`, `photo-document.svg`) and of a
  generic sign-up page (`…/email/phone-code.svg`, `terms-agree.svg`). No company's screen is copied.
- **"Explain it simply".** A lesson, and any step, can carry one everyday comparison: `explain:`
  in the front matter with `image` (a wordless SVG every language shares), `alt` and 2 to 4
  `lines`. The learner sees a plain key under the short version (or under the step's text); it
  opens a drawing and the lines in a dialog (without JavaScript: under the key), closed until
  asked for and never remembered. First ones, in Lithuanian and English: lesson 3 (passwords as
  keys to doors, and two-step verification as a second lock on its step), lesson 5 (AI as a helper
  who has read a library) and lesson 8 (a part photo as the parts counter).
  `lessons:check` wants `alt` and `lines` in every language and the same drawing everywhere.
  **Forks:** new UI strings `explain.open`, `explain.title`, `explain.close` in `locales/*.json`
  (`npm run i18n:status` lists them); translate `alt` and `lines` in lessons 3, 5 and 8.
- Explain-simply illustrations (`public/media/shared/explain/`): a style of their own, chosen from
  three drawn directions and written down in DESIGN.md: everyday scenes, people like game pieces,
  colour by role, light and dark in one file, no letters. A unit test keeps new drawings to it.
- **Every lesson has an "Explain it simply".** The 19 lessons that had none got one everyday
  comparison each, in Lithuanian and English: a lesson is a row of stepping stones (0), an email
  address is a letter box with your name (1), your progress is a bookmark (2), a scam is a
  stranger at your door with a parcel you did not order (4), AI as a friend who writes the first
  version (7), as an interpreter between you and a client (10), as an errand runner with your
  shopping list (14), an extension as one more tool for a full toolbox (20), and so on. The four
  AI apps are four counters in one hall: lessons 15 to 19 share the scene, each with its own
  helper lit. Nine steps with a hard idea got their own: the login code (lesson 2), the next
  word and where your words go (13), a page that tricks an agent (14), the temporary chat (16 to
  18) and what an extension asks for (20).
  25 new drawings in `public/media/shared/explain/`; `docs/screenshots/explain-all.png` shows all
  of them, light and dark (`npm run shots` re-makes it).
  **Forks:** translate `alt` and `lines` of every `explain:` block; `npm run lessons:check` names
  a lesson or a step where one is missing.
- Lessons with all their steps, in Lithuanian and English: 3 (safe passwords), 4 (spotting scams)
  and 8 to 12 (AI for work: part photo, price quote, client reply, explain a document; and "is this
  a scam?"). Country facts sit in tips: real ones in Lithuanian, "Adapt for your country" in the
  English template.
- Wordless drawings shared by every language (`public/media/shared/safety/`, `…/ai/`).
- One pinned container image for every build and check (`Containerfile`: Playwright's image for our
  `@playwright/test`, Node from `.nvmrc`, dependencies from the lockfile). `scripts/in-container.sh
  npm run gate` (Podman or Docker) is the reference gate; CI's gate and deploy build run in the same
  image, and `.devcontainer/` opens it in VS Code / Codespaces. A unit test keeps the image and
  `package.json` / `.nvmrc` in step.
- `npm run check:docs` in the gate: every relative link and `#anchor` in the docs must exist.
- Translation-ready checklist for lessons (docs/LESSONS.md) and a unit test for it: the same steps
  and pictures in every language, no letters in shared drawings, no words typed by capture scripts.
  Country facts are marked with a `# Country:` comment in the lesson.
- docs/GOOD-FIRST-ISSUES.md: small, well-described tasks for a first contribution.
- Lessons with steps, in Lithuanian and English: 1 (create an email address), 2 (save your progress:
  log in here), 5 (your first question to AI), 6 (photo of a letter: ask AI), 7 (a message to family
  or friends).
- `lessons:check` rule `structure`: a language with other steps, media file names or ticks than the
  default language is an error; rule `placeholder`: a "picture coming" card blocks publishing. More
  translation-ready unit tests: pictures named by step, capture scripts free of any fixed language,
  marks without words.
- `needs: emailCodeLogin` in a lesson's front matter: its steps are shown only where that part of
  the site is switched on (lesson 2); otherwise the short version.
- Capture: a second copy of the site with switches on for lessons that need it, made-up people for
  login screens, `cap.placeholder()` for a page that did not open this time.
- Capture tool: a plain browser bar with the address above a screenshot
  (`shot(…, { browser: { address, mark } })`), the lesson's own example typed into a page
  (`cap.example(n)`), a page shown enlarged (`cap.page({ zoom })`); a picture without a mark is
  refused. `lessons:check` has a new hint, `mark`, for a step drawing that marks nothing.
- `node scripts/steps-overview.mjs`: the picture of every step of every lesson on one sheet
  (`docs/screenshots/steps-overview.png`), to check by eye that each one shows what to do.

- **A first right answer within a minute of "Start here" (Duolingo study, decision 010).** For a
  newcomer the big key on home, now "Start here: try it", opens step 1 of a lesson that opens with
  its practice (new `start.first` in `site.config.yaml`, upstream lesson 23; left out, the first
  such lesson of the walking order; the build stops when it names a lesson that is not published or
  does not open with its practice): the first thing to do is press the box of a drawn messages app
  and see "Right.", not answer a question or read a lesson's first page. Its hint names the task;
  it is a plain link (no JavaScript needed); with progress it stays "Continue". A browser test
  holds it on every build (`tests/e2e/first-win.spec.ts`): "Right." after at most two presses on
  the site's keys plus the task, the task on the first screen with nothing scrolled, under a
  minute, at 320 × 568, 360 × 740 and 390 × 844, in every language; with the text twice as big the
  task never hides under Back / Next. With saving progress on, no offer to save by email comes
  before a first lesson's end page (`tests/e2e-sync/ask-after.spec.ts`). docs/USER-TESTING.md has
  two things to watch by hand, without tracking anyone: the seconds to a first right answer, and a
  return visit 3 to 7 days later with one task done alone. Board:
  `docs/review/duo-first-win-2026-12-20.webp`.

### Changed
- **The device question comes first** on every lesson with steps per device, lessons 0 and 25 too:
  under the title, before the short version. They asked it later, on the first step that differs,
  which broke lesson 25's copy-then-paste in two. Asked on a step's address (an old link), the
  question is a step of the lesson: its stones, Back and **Stuck?**. `lessons:check` lets a step
  for some devices only (`only:`) keep its `example:` next to its own picture.
- **`npm run new-lesson` writes the new shape: See, Do, Your own, Test** (docs/LESSONS.md). Lesson
  12's steps with a TODO in every line: an example chat, then the Do block (words to copy, the Open
  key, what to do there) twice, and three questions to write; `--steps 4` or `5` adds actions
  between Do and Your own. `--recipe` is gone: `recipe:` stays in the file, a label. `lessons:check`
  has a new rule, `pattern` (hints): 3 to 5 steps, about 40 words and one case a step, 2 or 3
  questions, no Try it but the `ask-ai` one, no `own:`, no `practiceFirst`. Gone: the hints "at
  least 3 do steps" and "practise a step in another app first on a look-alike screen". Forks: add
  `"patternStrict": "false"` to `meta` in each `locales/<lang>.json` (`"true"` makes the hints
  errors).
- **Wording, Lithuanian and English**: a native-editor pass over the site's own words (locales), skills,
  legal pages, emails, the checks of lessons 00 and 02, and lessons 05, 06, 08, 11, 24 and 25: case
  endings, calques of English, sentences without a verb, the same thing named the same way. "Stuck?"'s
  prepared question starts "Darau pamoką „…“, esu žingsnyje „…“"; the progress card says "Dar
  nepradėtos pamokos" and "Atliktos užduotys". English lesson 0 now opens wikipedia.org, as its steps
  do. No facts, labels of other companies' screens or lesson structure changed.
- **The come-back card is slim**: one line, "Keep this lesson open, then come back here.", and its
  two small keys side by side under it (about 140px on a 360px phone instead of the whole first
  screen, so the step's first order stays in sight). It no longer asks "Doing it on this phone or
  computer?", which named a computer in lessons for phones only. Forks: `comeBack.title` is gone,
  `comeBack.text` is that one line, and your privacy page names the card by it.
- **The checks on GitHub run side by side.** Six jobs share the browser tests (two of them
  the longest file, `refit.spec.ts`) and one runs the rest (`npm run gate:rest`), so a pull request waits about 15 minutes, not 40. The same checks as
  `npm run gate`, and the same **Gate** check at the end. Forks: nothing to do.
- **Look and feel, round 6.** Round 5's outside review was checked again on the built site: Try it
  after a scroll with the window a little lower, a computer's lesson read on a phone (20.3, 21.2),
  home's first screen at 1024 × 768, 320 × 612 and 1366 × 768, the app-return tests and a hidden
  practice key taking a tap. One case was still open: on a phone, with the field of a typing task
  in use, the window 24 or 44px lower and then back as it was left **Show me a hint** half under
  Back / Next; it now moves down whole. `tests/e2e/refit.spec.ts` checks the window lower and back
  after a press at 320 to 412px and on the 1024 and 1366 laptops, and that nothing unseen in a
  practice takes a tap; the per-browser way-back test fails when "If you opened another app" is
  gone from every page instead of skipping it. With the text twice as big on a phone of 320 to
  412px: the header takes two rows (the site's name on one line beside a smaller logo, the tabs two
  and one; at 320px it took 415 of 568px), the sides keep at least 20px instead of a whole `1rem`
  (`--gutter`), a step's title comes close to the text's size so its words stay whole, the path of
  stones keeps one row and the come-back card's icon goes into its title's line
  (`tests/e2e/look.spec.ts`). Nothing changes at the usual text size. Board:
  `docs/review/look-r6-overview.webp`.
- **Look and feel, round 5.** On a laptop the quick look back stands under the giant key on home,
  the promises beside the title (it pushed them to a row of their own). The Practise page shows each
  level as a plain sheet like home's, a thin line between lessons and the two links side by side,
  two sheets side by side on a laptop. In a Try it on a phone nothing of the practice stands half
  under Back / Next after a press (a drawn row or "Show me a hint" did once the screen grew).
  "If you opened another app: …" stands in sight after the step's words instead of in the Help
  fold, whose key now says "Help: tabs and tip" on those steps. A lesson for computers only read on
  a phone gives that phone's way back (its Open key opens a tab on that phone), not the computer's. With the text twice as big on a small phone, cards and sheets keep slim
  sides and titles come close to the text's size, so a title's words stay whole; at 768 to 1024px
  the lists of lessons and home's levels stand in one column and the menu is the phone's row of
  three tabs (the menu broke two and one). Tests: every Try it in every language at 320, 360
  and 412px, as it opens, 24 or 44px taller or lower and task by task (`tests/e2e/refit.spec.ts`).
  After the outside review: home's giant key is whole on the first screen at every size from 320 ×
  524 to 1366 × 812 (on a laptop the headline takes three lines, the look back's link fits too); in
  a Try it the window a little lower after a press brings the next target back above Back / Next,
  and the parts hidden under them take no tap; "If you opened another app" is checked on every step
  that involves one.
- **One calm sentence where a whole letter, document or message goes to AI (recheck 2026-12-21,
  finding 2).** Lessons 6, 10, 11 and 12 (lt, en) say it in the step that sends it, in sight: "Share
  only the lines you need, without names, addresses or account numbers." (lesson 6: "Photograph
  only the lines you need, without your name, address or account number."). No extra step, no
  paper. The other words of those steps got a little shorter to stay in the letter budget.
  docs/LESSONS.md, "Simple first", names the rule.
- **The gate runs REUSE and zizmor, in the image (review 2026-12-20, finding 18).** They ran
  beside it in CI through `pipx`, their dependencies unpinned. Now the Containerfile installs them
  from `scripts/python/requirements.txt` (every package pinned with its hashes, wheels only), and
  `npm run gate` runs `check:licenses` (`reuse lint`) and `check:workflows` (`zizmor`); on a bare
  machine without them they say they skipped. Dependabot proposes their updates.
- **Every lesson simpler (owner 2026-12-21).** Lessons 6, 10, 11 and 12 no longer ask learners to
  cover their name and numbers with slips of paper, clean a copy in a note or write out a made-up
  letter first: the photo or the pasted text goes straight to AI, with at most one calm line in a
  tip ("There is no need to send AI your passwords or card PINs"). Lesson 6's Try it keeps the camera
  task only. Every published lesson was read again for what a learner does not need: repeated
  warnings, asides and checks "just in case" are out (lt, en). Lesson 8's last step (check before
  you order) folds into step 5, lesson 9's first (write your notes on paper) into the step that
  types them to AI. In all: 174 steps → 168, 47 warnings → 17, Lithuanian words 13,708 → 11,912.
  Saved progress moves with the removed steps (`src/lib/progress/moves.ts`), and a sync server
  migration moves the server's step rows the same way; forks with a backend: restart it with the
  site. Board: `docs/review/simple-again-2026-12-21.webp`.
- **The privacy notice says how long the host keeps its logs, or by which criteria (review
  2026-12-20, finding 15).** GitHub Pages logs visitors' IP addresses for security and names no
  period; the notice (lt, en) now gives its criteria (security, legal obligations, disputes, GDPR
  Art. 13(2)(a)), from the new `legal.hostingProvider.logRetention` (the host's own words, one
  sentence per language of the site), never another host's. `docs/LEGAL-CHECKLIST.md` and
  `docs/ROPA.md` name the host the site really has (GitHub Pages, USA, EU-U.S. Data Privacy
  Framework) with GitHub's own words and links, instead of an EU host with 90-day logs. Forks: with
  `logRetentionDays: 0`, a public build stops until `logRetention` says, in each language of the
  site, how long your host keeps its logs as its terms put it (`npm run setup --
  --host-log-retention "…"`); `--github-pages` brings GitHub's English sentence.
- **README and CURRICULUM say what the site has (review 2026-12-20, finding 17).** "23 lessons
  written, 22 on the site" (lesson 2 needs `features.emailCodeLogin`), and practice (Try it, Check
  yourself) is no longer "planned". `tests/unit/doc-numbers.test.ts` counts the lessons on the site
  with saving progress off and on (23 there), whatever the config's switches, so a site that turns
  it on passes too, and fails while CURRICULUM calls a part planned that lessons already have.
- **Look-and-feel round 4.** Round 3's fixes for the drawn address bar, the come-back card's keys
  and the refit after a small change of the window's height had not reached the site; they are
  back. On a laptop Back / Next make room only for what stands under them: Try it's screen stands
  right under its task (about 60px of empty room went) and no part of it waits unseen beside them
  (a row of apps was blank), and a step's warning
  comes right after its words, before "Explain it simply", so its label is on the first screen
  (03-passwords/5 at 1366 × 768). With the text twice as big on a laptop, the step's head gives way
  (`is-snug`) so the Open key, the way back and Try it's first target are on the first screen. A
  key's words break between words, never inside one (beside an icon, "Praleis-ti" stood on two
  lines at 320px); an address in the Open key or the email copy key breaks after a dot or an @.
  Try it: a drawn tick box is a box with its own edge, filled when ticked; "Turn off" and "Delete"
  under a setting are outlined, not filled like the site's own keys; with the text twice as big on a
  phone the drawn screen gives its words the room (thin frame, the settings title on its own row, a
  switch under its name: words broken inside went from about 300 to 10); a screen cut to show the
  part to press starts between two rows, never through one. A lesson's end page takes two columns
  by the room in rem, as its first page (with the text twice as big at 1024px its keys broke words).
  New checks in `tests/e2e/look.spec.ts`
  (laptop Try it gap, the warning's label, every Try it's first target at 320 to 412px in every
  language, tick box, key rows, words in drawn screens, the cut line), `refit.spec.ts` (text twice
  as big on a laptop), `fold.spec.ts` (on a laptop only what the keys stand over counts as cut)
  and `a11y.spec.ts` (no word of a key broken in two). Scores and boards:
  `docs/DESIGN.md` › "Look-and-feel round 4".
- **Look-and-feel round 3.** Back / Next never cut a control in two, now also a link in the step's
  text (the picture gives way, or the text waits whole under the keys), the come-back card's keys
  on the first iPhone SE, the Open key, the way back and the zoom key (they move down whole). With
  the text twice as big a laptop shows a step in one column, the top keys in one row (the step's
  room in rem, not the screen's width), a ticked "I did it" no longer pushes the page sideways on a
  phone, a key's words keep their room at 320px, and the step fits itself again when the text size
  changes while it is open (Try it's drawn screen too, so what a task asks to press stays in its
  window). "Where do I start?" on a phone: the answers right under the question, the line about it
  after them, so the first answer is on a 320 × 568 phone's first screen. The
  come-back card is tight on every screen (196 to 230px on a laptop, now 160px; across a page its
  keys stand right of its words, about 100px; its keys 64px on a laptop). Try it's drawn address
  bar shows the whole address: on one line when it fits, else it wraps after a dot or a slash
  beside the browser's keys (never "…"), so the part to press stays on a 412 × 839 phone's first
  screen; at its end "Start again" never waits half under Back / Next on a phone (it moves down
  whole). The step fits itself again after a small change of the window's height too, once it
  settles. On "Save my progress", with the text twice as big on a small phone a key's icon stands
  above its words, so no word breaks in two. On the card, "Print this page" reads from the left on
  a phone. New checks in `tests/e2e/look.spec.ts`, `refit.spec.ts`, `fold.spec.ts` (step text
  links and the come-back card at 320 × 568 to 1280 × 800), `a11y.spec.ts` (text twice as big on
  every kind of page, each kind of step its own example) and `tests/e2e-sync/a11y.spec.ts` (the
  save page at 320 to 1280px). Scores and boards: `docs/DESIGN.md` › "Look-and-feel round 3".
- **Look-and-feel round 2.** The footer stands on a band of its own (`--sunken`, under a thin
  line), so the end of the page shows at a glance. Home: the ways into the lessons in one row ("See
  all lessons" with "Where do I start?" and "Lessons by level" beside it); the links for some
  visitors (first time here, a shared device) under a thin line, each with its icon. Phones: the
  menu is compact like an app's top bar (172px → 137px at 360px; the page starts 20px under it);
  a giant key's words are 27px, so "Show me step by step" takes two lines, not three; a lesson's
  topic and level above its title are 48px rows. A lesson's end page: the next lesson's key now
  says what that lesson is about, its minutes and steps, under it; on a laptop the result stands
  left and what comes next right (no empty half); on a phone the tick is smaller. "Check
  yourself" on a laptop: each question's picture left, its answers right. The legal and info
  pages on a laptop: the text left, the site's four pages beside it ("About this website", the
  current one marked). New string `footer.aboutSite` (also the footer list's name for screen
  readers, which said "Who runs this site"); forks: translate it. A step on a laptop: the stones
  stand in the top bar between "Lessons" and "Stuck?", the words' column is a little wider than the
  picture (picture : words 1 : 1.15, was 1.3 : 1), the lesson's name and "Step 3 of 8" share a row
  and the top keys sit closer, so at 1280 × 800 the whole text of 14 steps (was 67 of 161) runs
  under Back / Next, 6 in English (10 and 2 once the come-back card is closed); `fold.spec` keeps
  it under 12%.
  My progress: the lessons not started stand on one plain sheet of rows, like home's lists,
  instead of twenty key-shaped cards. Not found: besides "Go to home", "See all lessons" and
  "Where do I start?". A Try it step on a laptop: the lesson's name and "Step 1 of 7" share a row
  over the practice screen, as on the other steps. The footer's four page links stand two by two
  on every screen (on a laptop the fourth stood alone on a second row). Home's two links for some
  visitors stand one per row (side by side the second broke its line). On a phone "I know this,
  skip" and "Continue where you stopped" read from the left with the arrow at the end, and a Try it
  heading is 25px, under the step's title. The footer's "not affiliated" note
  names each company once, with its trademarks (`footer.notAffiliated`, en and lt; forks: shorten
  yours the same way), and on a phone a page link on two lines starts on its neighbour's line. The
  footer's small print has closer lines; at 768px
  no page link breaks its line, and on a laptop the contact lines up with the small print. New checks: `tests/e2e/look.spec.ts`. Scores
  and before/after boards: `docs/DESIGN.md` › "Look-and-feel round 2".
  After the outside review: Back / Next never cut a key in two (a practice's drawn keys, "Skip
  this step", help, as the tick already was): such a block moves down just enough for their top
  edge to fall between two keys (`fold.spec`, and `practice.spec` runs axe on the first screen
  again). With the text twice as big the footer's columns, the legal pages' side list and a
  lesson's first page switch by their room in rem, not the screen's width, so they stack as on a
  phone instead of overlapping links or a column one letter wide; on My progress and home a long
  word breaks inside its row instead of being clipped (`a11y.spec` checks 320 to 1280px).
- **Look-and-feel round 1 (a normal, modern site for adults of about 40 to 60).** The footer on
  every page: the language and the page links left, the contact right, the small print last under
  a thin line, in two columns on a laptop; the page links two by two on a phone. Home lists each
  level's lessons on a plain sheet, a row per lesson, the whole row its link, two sheets side by
  side from 768px. A lesson's first page on a laptop has its list of steps beside the short
  version. The lists of lessons stand two by two on a laptop. On a laptop a step's title beside
  its picture is 36px (was up to 48px), so every step's first line stands above Back / Next at
  1280 × 800 (`tests/e2e/fold.spec.ts`). My progress has one amber key: "Print my progress card"
  is a plain key. On a phone the short version's title keeps one line. New checks:
  `tests/e2e/look.spec.ts`. Scores and before/after boards: `docs/DESIGN.md` › "Look-and-feel
  round 1". No new strings; forks get it with the CSS.
- **A new language starts with its six word lists empty.** `new-locale` leaves `meta.positionWords`,
  `controlWords`, `addressWords`, `typeWords`, `appWords` and `goWords` empty (or takes them as
  flags, `--position-words "…"`), and `lessons:check` fails on an empty list or one copied from
  English: copied, the rules that read them say nothing in another language. docs/FORKING.md step 2
  and docs/TRANSLATING.md › "The site's own words" say what to write, with examples; that section
  now names every group of `locales/<lang>.json` (a unit test holds it to them).
- **Back is never a way back; "Tab gone? Open Google again" (review round 7).** On a phone, Back
  on the first page of a tab the Open key opened closes that tab, and the next steps said "switch
  to the Google tab" with no key to open it again. `open.shortcut.android|iphone` is removed (no
  line names Back; a unit test holds every locale to it), lesson 0's Android and iPhone steps and
  drawings drop Back (renumbered: the app switcher is 4 and 5), and the site's line on every step
  after an Open key ends with a link that opens the key's address in a new tab once more (new
  string `wayBack.site.reopen`, "Tab gone? Open {site} again"; after the step's text on 568px
  phones). Forks: translate `wayBack.site.reopen`, drop `open.shortcut` and `wayBack.how.*.6`
  (android `.5`) from your locale, and re-mark lesson 0.
- **Word lists: one English word left in a translated list is an error now**, and so is a list
  of one word. A word your language shares with the English list on purpose (sms) goes in the new
  `meta.sameWords` (`new-locale --same-words "sms"`, docs/FORKING.md step 2). Forks: add
  `"sameWords": ""` (or your shared words) to `meta` in `locales/<lang>.json`, then run
  `npm run lessons:check`.
- **`check-dist` fails on an email address written as plain text** in a built page (not in the Copy
  key's markup); made-up addresses (`name@example.org`) stay fine.
- **The fork test never skips in upstream's own CI** (`GITHUB_REPOSITORY` is upstream's), whatever
  `site.config.yaml` says there.
- **The way back under the Open key is the tabs, not Back (forks: translate `wayBack.*`).** The
  strings `open.back.any|android|iphone|computer` and `open.how` are gone: the line under the key
  and under the title of the steps after it is `wayBack.tab.*`, the panel is `wayBack.how.*`, Back
  right after opening is `open.shortcut.*`. `comeBack.how` is a key that opens the panel in place.
  `away: true` is no longer warned about when the address or picture already says it: it now marks
  every step done in another app, and the way back from the app follows from it.
- **Translation stamps name text, not commits (forks: run `npm run migrate -- stamps` once).**
  `translatedFrom: {lang: en, rev: <commit>}` broke whenever a branch was rebased (or merged with
  GitHub's "Rebase and merge"): the commit ids changed, so `i18n:status -- --strict` failed. Now a
  stamp is `{lang: en, source: <blob>, practice: <blob>}`: the git blob ids of the original's
  `index.md` and `practice.yaml`. A blob id is the address of the content, so no history rewrite
  changes it. `--mark` and `new-locale` write it, `npm run migrate -- stamps` converts old stamps
  (the same versions, so nothing becomes outdated), and an outdated lesson says how to see what
  changed (`git diff <blob> HEAD:<file>`). `--strict` now also fails on stamps it cannot check (a
  shallow clone; `--allow-shallow` lets them pass) and on old stamps in the template language
  ([docs/TRANSLATING.md](docs/TRANSLATING.md#check)). `scripts/in-container.sh` mounts a
  worktree's git folder, so git works in the container there too.
- **`operator.forUrl` in `site.config.yaml` (forks: `npm run setup` writes it; by hand: your `url`).**
  It names the site the operator details are for. A public build stops while it names another
  address, so a config copied by hand to a new address cannot go live with someone else's name and
  email on its imprint and privacy pages (a hidden test build says "test site" there instead).
  Left out, nothing is checked. The fork test tries such a config.
- **The fork test skips only in a fork (forks: nothing to do).** It skipped whenever `content/es`
  existed, so upstream adding a real Spanish translation would have switched it off unseen. Now it
  reads `site.config.yaml`: upstream's address or languages, and it runs (`UPSTREAM_SITE` in
  `scripts/lib/fork-steps.mjs`); a fork's own address and languages, any of them, and it skips with
  one line. README's fork commands are FORKING's word for word (with `--quotes` and `--letters`),
  and a unit test keeps them so.
- **Country facts have a place (forks: rewrite these).** A lesson lists under `country:` the places
  that hold a fact of one country (`step 8 tip: where to report a scam`). The English template says
  them in general words instead of "Adapt for your country"; a fork rewrites exactly those places
  ([docs/LESSONS.md](docs/LESSONS.md#country-facts)).
- **The fork test runs docs/FORKING.md word for word (forks: nothing to do).** It used to do
  things the page did not say (allow unverified lessons, delete Lithuanian, fill in quotation
  marks), so a fork that followed the page literally failed at `lessons:check`, `i18n:status`, the
  unit tests and the build. Now `npm run fork-test` runs every command block of the page tagged
  `sh fork-step` (and the optional `sh fork-option` ones) in a fresh copy with Lucía's values, then
  the fork's checks and two public builds: with Lithuanian kept at a domain, and without it under a
  GitHub Pages path. Step 2 now gives the Spanish quotation marks and alphabet. In a fork that has
  done the steps (`content/es/` is there) the test skips itself with one line.
- **The English template may not fall behind (forks: nothing to do).** `i18n:status -- --strict`
  (the gate) now also fails while a published lesson of the language forks copy is outdated; that
  language is `templateLocale` in `site.config.yaml` (default `en`). Ten English lessons were behind
  the Lithuanian ones; they are up to date now ([docs/TRANSLATING.md](docs/TRANSLATING.md#check)).
- **`npm run new-locale -- es --from en --quotes «» --letters aábc…`** writes the new language's
  quotation marks and alphabet (`meta.quotes`, `meta.letters` of `locales/es.json`) in the same step;
  a wrong value changes nothing. Left out, both stay empty and `lessons:check` fails until the
  translator fills them, as before.
- **Every drawing that shows several controls numbers them (forks: check your translations).** The
  step text writes each number after the control's name, "**Settings** (2)"; `lessons:check` and the
  build now stop a published lesson whose drawing labels none of the two or more controls its step
  names (rule `label`, a hint before). Twelve drawings of lessons 1, 6, 8, 16 to 18 and 20 to 22
  got numbers, and their step text and alt in every language the same numbers
  ([docs/CAPTURE.md](docs/CAPTURE.md#drawings-without-words)).
- **Stones, counts and "Continue" say what happened.** A stone shows a tick only on a step ticked "I
  did it"; a step read or skipped is a full grey stone, one not seen is empty (lesson 0 says so).
  My progress says "Tasks done: 3 of 6", not "Done", next to "Step 4 of 7". "Continue where you
  stopped" opens the furthest step the learner opened and says which ("You stopped at step 4 of
  7"). Lesson 0's pictures and clip were taken again from the current player.
- **Try it keeps its task in sight.** Each new task scrolls into view above the keys (also with a
  phone keyboard open), and the field has a visible label that repeats what to type. The end text
  hands over to the real task: "Now do it for real: in your own browser, type **chatgpt.com**."
  The practice search box has its own name, so no two keys share one.
- **Stricter checks for translations and forks (forks: read before pulling).**
  - A translation lists under `countryChecked:` each country place of its source once it is
    rewritten for its own country or in general words; `lessons:check` stops a published one until
    all are there (`new-locale` leaves the list out of a copy). A link to a site of one country
    outside a `country:` place now stops a published lesson (was a hint). A fact still to write is
    marked `{{country}}` in any language (drafts show it; a published lesson may not keep it).
  - `new-locale` leaves `meta.quotes` and `meta.letters` empty for the translator (it copied the
    source's, which turned the bracket check off and held the new language to another's quotation
    marks); `lessons:check` fails for a language without its own.
  - `allowUnverified` may name the site's own address, and upstream's does: a config copied by hand
    to another address shows no `unverified:` lesson's steps until its owner decides.
  - `i18n:status -- --strict` fails on a `translatedFrom.rev` that is no commit of the source (with
    the whole history; CI now checks it out).
  - Another language's screen word before the learner's own words, `**Settings** (nustatymai)`, is
    an error in a published lesson: `nustatymai (**Settings**)`.
  - `check:docs` refuses relative links in the pull request template (GitHub copies it into the
    pull request, where they lead nowhere); the lesson numbers in `docs/FORKING.md` are checked.
- **Tools:** `npm run marks` finds the marks on step pictures (`capture/picture-marks.json`, which
  may no longer keep pictures that are gone); every `scripts/*.ts` tool answers `--help`. The fork
  test leaves out the two unit test files a fork cannot change (its unit run: 239 s → 96 s on a busy
  2-core machine); the README gives the gate's real time (30 to 45 minutes there).
- **Forks that delete Lithuanian keep a green gate.** The unit tests loop over the configured
  languages, the privacy test is language-neutral, the server's export text and language fallback
  come from the site's own files and default language; the fork test deletes Lithuanian and runs
  the unit tests and `i18n:status --strict`.
- `migrate:curriculum` and `migrate:step-kinds` are now `npm run migrate -- curriculum` and
  `npm run migrate -- step-kinds`; `migrate-lesson-folders` is gone (every fork has run it).
- Lesson 4 has a step to do (save the bank's real number); English lesson 21 is shorter; English
  lessons use typographic quotes; lesson 5 names ChatGPT's real **Log in** and **Sign up for free**;
  the Lithuanian short versions of lessons 16 to 19 explain the English menu names they mention.
- Dependabot no longer proposes TypeScript major versions until `@astrojs/check` supports them.
- **A tidier repository root (forks pulling: move your edits along).** `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md` and `SECURITY.md` now live in `.github/`; `GOVERNANCE.md`, `DESIGN.md`,
  `CREDITS.md` and `LICENSE-CONTENT.md` in `docs/`; the Playwright and Vitest configs in
  `tests/config/` (`npm test` and `npm run a11y` pass `--config`). A folder tree:
  [Repository layout](docs/ARCHITECTURE.md#repository-layout).
- **A phone's first screen lets the learner act (review of 2026-12-16).** Every step shows its
  title, the top of its picture (or the Try it task and screen) and the first line of its text
  above Back / Next, at 393 × 727 and up; the picture gets smaller when it must. On a step to do
  the amber key says "I did it, next" and ticks on the way (a plain "Next" under the tick does
  not). "Step 3 of 8" stands above the stones, which keep one row. On a phone a screenshot with
  marks shows a bigger window around them; "Show the whole picture" opens all of it (forks: run
  `node scripts/picture-marks.mjs` after a capture, [docs/CAPTURE.md](docs/CAPTURE.md#run)).
  `tests/e2e/fold.spec.ts` walks every step of every lesson in every language.
- **Phone menu and pages** (same review): the menu is one row of three tabs under the site name;
  on "My progress" the whole lesson card is the link; every link and button is at least 44 × 44px
  (tested on every kind of page); learner pictures are line drawings instead of emoji (stored
  emoji still show the same picture); one `h1` per page.
- **Small phones and longer languages (second phone review, 2026-12-16).** The first screen of a
  step now holds from the first iPhone SE (320 × 568) up and in a made-up language whose words are
  40% longer: the two top keys keep one row, Back / Next stand side by side in a bar no taller than
  80px. A key that does not fit gives up its words, never its place (`src/scripts/squeeze.ts`). On
  a short phone the parts above the picture sit closer and "Step 3 of 8" is left to the stones; a
  window around marks takes the shape of its box (no grey bars) and holds every mark with 24px
  around it; the picture's trademark line moved under the step's text. Home on a phone: a smaller
  headline and "Start here" right under it. `tests/e2e/fold.spec.ts` checks five phone sizes in
  every language ([docs/DESIGN.md](docs/DESIGN.md#screens)).
- **"Skip this step"** (forks: translate `player.skip` and `player.skipHint`): the plain key under
  the tick said "Next", right under a lesson's "press **Next**" (an app's key). A unit test now
  compares each step's bold button names with the keys that step shows.
- **My progress counts the ticks** (forks: translate `progress.started`, `progress.ticked` and
  `progress.reachedEnd`; English `progress.done` now says "Finished"): "Done: 2 of 5" counts the
  ticked steps to do. A lesson is "Finished" only when all of them are ticked, else "Reached the end".
- **README for contributors**: a visual hero (five phone screens, English), badges, a "no code needed"
  contribution table, a docs index and the project's promise up front. The good first issues are now
  real issues (#2 to #9, label `good first issue`), with a pinned call for translators and country
  sites (#10); "write an Explain it simply" (every lesson has one) became "test one lesson with a
  real beginner".
- **The Lithuanian site moved to its own address, `irasmoku.lt`** (was `irasmoku.denaskinderis.lt`):
  `site.config.yaml` `url`, README and `docs/DEPLOY.md` (how an own domain is pointed at GitHub
  Pages). Still hidden from search engines until launch.
- **Content format: `kind:` replaces `confirm:` on every step** (forks: read this). A step without
  `kind:` or with `confirm:` stops the build with a message. Run `npm run migrate:step-kinds` once:
  this project's lessons get the kinds chosen by hand and their recipe; a fork's own lessons get
  `read` where they had `confirm: false`, else `do` (the summary lists them: look at each step).
  `lessons:check` now demands what each kind needs: a `do` step has a picture or clip (or the Try
  it screen) whose drawing marks the spot, a `spot` step a picture that marks its signs; a `read`
  step stays under 100 words. Ticks moved on two lessons: "Check a message with AI" step 5 and
  "Find a recipe" step 6 got one (the learner acts there). How:
  [docs/FORKING.md](docs/FORKING.md#upgrading-a-fork-from-before-step-kinds).
- **Try it sits right under the step title.** On a step with a practice screen the screen comes
  first, where the picture goes, and the step's own picture follows the text, so on a phone it is
  on the first screen (a browser test checks it on a 412 × 915 phone).
- **Eight topics instead of the old groups:** Your device, The internet, Stay in touch, Get to know
  AI, Everyday life, Use AI for work, Services and paperwork, Stay safe (a topic without lessons is
  not shown yet). The old group `start` is gone (its name, "First steps", now names the first
  level); "How this website works" opens The internet and stays the first lesson.
  **Forks, once** ([docs/FORKING.md](docs/FORKING.md#upgrading-a-fork-from-before-levels)): take
  `levels.yaml`, `skills.yaml` and the new `groups.yaml` for each language, run
  `npm run migrate:curriculum`, then `npm run lessons:check` and fill in `teaches:` and `uses:` of
  your own lessons. Translate the new UI strings (`lessons.*`, `levels.*`, `where.*`,
  `platforms.*`, `devices.*`, `card.notStarted`, `card.leftOut`; the unused `lessons.level.*` are
  gone). The page slugs `levels`, `topics` and `where` are taken. Rebuild the backend if you run
  one.
- **Every step picture shows exactly what to do.** The old rule "no words in pictures" gave
  pictures nobody could recognise (a browser with an empty address bar for "type claude.ai"). The
  new rule ([docs/CAPTURE.md](docs/CAPTURE.md#what-a-step-picture-shows)): the real web address,
  the real page, the real button or icon, the spot marked. A picture may hold what reads the same
  in every language (web addresses, product names, numbers, example codes) and the real interface
  of a page in the lesson's language. Words of ours (labels, captions, speech bubbles) stay in the
  step text. "Explain it simply" drawings stay wordless.
  - Real screenshots per language where a visitor needs no account: Gemini's front page (lesson 17,
    steps 1 to 5), Microsoft's sign-in page (lesson 19, step 2), the Chrome Web Store (lesson 20,
    steps 3 to 5). Lesson 1 step 1 now shows the address gmail.com.
  - Where a site turns scripts away (chatgpt.com and claude.ai answer with a check for robots, and
    a check is never worked around) or wants an account: drawings of the app's own screen with its
    address and its name (`public/media/shared/chatgpt/`, `claude/`, `copilot/`, `gemini/`), in
    lessons 5 and 16 to 19. Lesson 15 names the four apps in its drawings.
    `capture/manual/<lesson>.md` lists each such step as "real screenshot later (by a person)".
  - Step texts carry the numbers the pictures show ("press your name (1), then **Settings** (2)").
    Lesson 20 step 5 names the line under the stars as the store's page does ("… ratings").
  - **Forks:** a shared drawing may now carry text, but only numbers, web addresses and the names
    listed in `capture/picture-words.yaml` (a unit test checks it). Eight generic drawings no lesson
    uses any more are removed (`shared/ai/chat-open.svg`, `chat-sign-up.svg`, `chat-voice.svg`,
    `chat-training-off.svg`, `chat-temporary.svg`, `chat-delete.svg`, `shared/browser/store-open.svg`,
    `store-reviews.svg`): point your own lessons at the new drawings, or keep a copy.
- **Lessons 6 to 12 show ChatGPT's own screen.** Every AI-app step shows ChatGPT in a phone's
  browser (chatgpt.com at the top, the spot enlarged beside the phone; lesson 9 on a computer, like
  lesson 5), and the copy and paste steps a messaging app on a phone
  (`public/media/shared/chatgpt/phone-*.svg`, `shared/phone/`). Lessons 8 and 11 say the real way to
  the camera: **Add photos & files** (1), then the camera in the phone's own menu (2); lessons 6 and
  8 say that a phone's browser takes a photo without an account (OpenAI's help page). One line on
  each lesson's first page says other AI apps look much the same. No free photo (CC0 or CC BY)
  shows the steps done away from the screen (a covered letter, a phone above a sheet, a machine's
  label, the notes for a quote), so they keep their drawings: "real photo later (by a person)" in
  `capture/manual/`.
  - **Forks:** ten generic drawings no lesson uses any more are removed (`shared/ai/chat-plus.svg`,
    `chat-camera.svg`, `chat-photo-question.svg`, `chat-ask-more.svg`, `chat-send.svg`,
    `chat-shorter.svg`, `chat-copy.svg`, `copy-message.svg`, `paste.svg`, `read-send.svg`).
    Translate the new alt texts, step 3 of lessons 6 and 8, step 2 of lesson 11, the tips of
    lessons 6 and 8 and the new line under each introduction.
- README rewritten: short, with the CI status, a quick start in the container and fresh screenshots.
- Docs say what is true today: the Lithuanian site is served by this repository's own GitHub Pages
  (deploy mode a); capture no longer needs a `sed` after `new-locale`; links and anchors fixed.
- **Forks:** a lesson in `status: review` that no language has published yet now keeps its **short
  version** on the public site (before: the whole lesson was hidden). Its steps still show only in
  `npm run dev` and preview builds. A translation in review still falls back to a published language.
- **Forks:** pictures never carry words: the "Press here" label is gone from the capture tool
  (`capture.pressHere` removed from `locales/*.json`; delete it from yours). Lesson 0's pictures were
  re-made without it. Lesson pictures are named after their step (`3.webp`).
- A "picture coming" card now has a mark file next to it (`<step>.webp.placeholder`); a published
  lesson may not contain one, and a later capture run never overwrites a real picture with a card.
  A card is now only what a capture run leaves when a page did not open: the shared card of
  lessons 8 to 12 (`coming.webp`, `capture/lib/manual.ts`) and `cap.placeholders()` are gone.
- **Forks:** the gate's privacy check that opens every built page no longer has a fixed time limit.
  The limit follows the number of pages and four tabs share the work, so adding lessons cannot push
  the gate over it.
- **Forks:** `npm run capture` has nothing to do for lessons 3 to 12 (drawings only). To use a real
  screenshot in place of a drawing, change that step in every language of your site together.
- The printed progress card fits one A4 sheet again now that there are 20 lessons: the list runs
  down two columns and the QR code sits under it. A finished lesson shows a dark tick on paper
  (printers leave out background colours, so the old filled box printed empty).

- **"Explain it simply", quality pass.** Every picture was scored at phone size, light and dark
  (DESIGN.md, "The rubric"). The bottom third changed: four scenes are redrawn (lessons 2, 6, 13,
  20) and five become diagrams (lesson 2 step 5, lesson 7, lesson 13 step 8, lessons 16 to 18 step
  7, lesson 20 step 6). Every explanation's lines are shorter, in both languages.
  - **Forks:** five drawings are removed (`shared/explain/one-time-ticket.svg`, `first-draft.svg`,
    `postcard.svg`, `not-filed.svg`, `key-ring.svg`): copy the new `diagram:` blocks from
    `content/en/`, or keep a copy of the old file. A new colour role, `onamber` (ink that stays dark
    on amber), is in the drawings' palette.

### Deprecated
- `translatedFrom.rev` (a commit id) is read until 0.3.0, with a hint, and then removed. Convert it
  with `npm run migrate -- stamps` ([docs/FORKING.md](docs/FORKING.md#upgrading-a-fork-from-before-blob-id-stamps)).

### Removed
- **Rule `private-data`, `meta.coverWords` and the step marks `shares:` and `covers:`** (added
  2026-12-20). They forced a cover-up step into every lesson that gives AI a document, which made
  easy lessons fussy and fearful. Forks: delete `coverWords` from `locales/<lang>.json` and any
  `shares:`/`covers:` line in your lessons (the schema now refuses them).
- **The start question "Do you have an email address?"** became "What do you want to do?" (Duolingo
  study, decision 010): at most four tasks in the learner's words, each a big plain key with the
  lesson it opens under it (use my phone or computer, start using email, spot a scam, ask AI a
  question), then "Not sure? Answer a few questions" and "See all lessons". It is no longer on the
  way to the lessons: home links it where "Where do I start?" stood (the question links that walk).
  **Forks:** `start.noEmail` and `start.hasEmail` are gone; a build that still has them stops and
  says so. Delete them (`npm run setup` does it too) and list your tasks under `start.choices`,
  each `words:` (a key under `start.choices` in every `locales/<lang>.json`) and `lesson:`
  ([docs/FORKING.md](docs/FORKING.md#the-start-question)). The locale keys `start.yes`, `no`,
  `unsure`, `unsureHint`, `next`, `skip` and `skipHint` are gone; `start.title`, `start.hint` and
  `home.startHint` have new words; new are `home.startTry`, `home.tryHint`, `start.choices.*`,
  `start.lesson` and `start.where`.

### Fixed
- The question before a printed card's progress is added ("Add the progress from this card? Nothing
  is deleted.") is blue, not the red that means careful.
- A compare list with a long web address no longer scrolls sideways when the text is twice as big.
- The screenshot in a worked example no longer loads late and pushes the words below it down.
- **The lesson player after the live review of 2026-12-24.** After **Copy** the step scrolls so
  the Open key, line 3 (what to do there) and line 4 (the way back) stand above Back / Next on a
  phone: at 360 × 640 they were under them, and learners left without reading them. The step's
  own action (the Do block: Copy, Open, the box, the screenshot to pick) is never moved down under
  Back / Next any more: moved whole out of sight the step looked finished; cut by the keys it says
  there is more.
  "Stuck?" has its key back to the step, **✕ Back to the step**, at the top of the sheet, pinned
  there while it scrolls (it was at the end, three screens down on a phone).
  The test after a lesson's steps opens in the player's frame, as its last stone: the top bar with
  Lessons and "Stuck?", the stones, **Back** to the last step (on the learner's device) and
  "Press an answer." over the questions. Its key, **Finish the lesson**, turns amber only once
  every question has an answer opened: amber from the start, it let learners skip the test.
  Its Back and Finish, stuck to the bottom, never cut an answer in two (very big text).
  Lessons 26 and 31 end with the test: their task on your own after it is gone.
- A tall sheet in the middle of a tablet's screen (a home-screen web app) no longer starts under
  the clock: it keeps the clock's room above and below it, and with it the key pinned to its top.
- **After the beginner walkthrough of 2026-12-24 (round 3).** A lesson's first page says the cookie
  window's key once: the Open key under the short version no longer repeats what its lines say
  (lessons 16 and 22). The test page's stones go green on the steps to read once seen, as the
  steps' stones do.
- **Lessons 27 to 29: small fixes after review.** Lesson 27's Try it is the same for Android and
  iPhone (the line about the screen, then the line about the size of the words; each answer names
  the other phone's word), with line names checked in both systems, and the iPhone tip says to drag
  the slider again after Larger Accessibility Sizes. Lesson 28: step 3 gets a computer's own
  version and drawing (`media/shared/chatgpt/photo-question.svg`), step 4's text follows the tab
  line above it, and Check yourself asks about sending a new picture instead of a third safety
  line. Lesson 29 step 3's drawing shows the control code alone, as its text says. Step move
  `2026-12-computer-28` and server migration `1766700000_computer_ask_28` keep lesson 28's ticks on
  the right steps; forks that kept their own lesson 28 delete both before their first deploy.
- **Lessons finished on a computer before it had its own steps stay finished there.** Lessons 9,
  10, 11, 23 and 25 gave a computer its own version of a task after the phone's; the old tick
  stayed on the phone's version, so a computer's pages said "Reached the end". New step moves
  (`2026-12-twins-*`, a row field `copied`) give the computer's version the same tick, and server
  migration `1766600000_twin_ticks` does the same for saved ticks. A unit test asks for such a row
  whenever a task gets another device's version after it. Forks that kept their own lessons 9-11,
  23 or 25 delete those rows (and the migration's lines) before their first deploy.
- **Try it on the smallest phones: a cut practice screen no longer starts inside the row of a key.**
  A phone too short for the whole drawn screen shows it from the part to press, with a dashed
  line where it starts. When that part was a key of a settings list (`key: true`), the line ran
  2px inside the key's own row. It now stops at the top of that row.
- **`lessons:check` counts a how-to's steps as a learner walks them.** A lesson with steps per
  device (`only:`) was told "more than 8 do steps: make it two lessons" for the steps of all its
  devices together. The recipe hints now count the device with the most steps.
- **A finished lesson stays finished after a look at another device's page.** Lesson 10 finished
  on a computer, then the phone's last task only opened: My progress and the card said 6 of 7.
  Without a device in the address, a device whose tasks are all ticked now wins the guess.
- **Translation stamps are checked as a squash merge leaves them.** A pull request now fails when a
  `translatedFrom` names a version only its branch had (`i18n:status -- --strict --history`).
- **A card left open prints what is true now (recheck 2026-12-21, minor).** The card page read
  the progress once: after a tick in another tab it still printed 0 of 5 with the old square code.
  It now draws its rows, square code and word offer again after a change in another tab and right
  before printing.
- **The live site is read back after each deploy (recheck 2026-12-21, findings 10 and 17).** The
  three new Start lessons (23 to 25) were on `main` but 404 online: the gate run on `main` at
  15:00 UTC failed, so nothing was published until the next green run (18:12 UTC); they are live
  now. `deploy.yml` has a last job that compares the live catalog with the built one and asks each
  lesson's page (variable `LIVE_CHECK=false` skips it), and `tests/e2e/levels.spec.ts` checks the
  README's count against the built catalog. docs/DEPLOY.md says a red gate keeps the last green
  site online.
- **Saving by email and word codes keep only ticks and finished lessons (recheck 2026-12-21,
  finding 14).** With every task of lesson 5 skipped, its end still reached the server as a
  finished lesson (a step 0 row) while My progress said 0 of 5. Sync now sends a lesson's end only
  when it is finished by the one rule of done (`syncPayload` asks `state.ts`; with
  `features.progressSync` every page hands it the site's lessons in `site-settings`). The copy a
  word code keeps on the server has no steps only opened and no end with a task left
  (`card.ts` › `forServer`; the server drops the steps opened of an older page's copy too,
  `cardWithoutVisits`), so the card offers words only once a task is ticked; the square code still
  holds everything. Privacy notice (lt, en) and docs/ROPA.md say so. Rows a server kept under the
  old rule stay as they are.
- **A printed card keeps meaning the same tasks after later releases (recheck 2026-12-21, finding
  3).** A card ticked on lesson 10's step 2 (a step that later went) came back with another task
  ticked. Cards are now `v4~m8~…`: "m8" is the card's revision, the number of step moves
  (`src/lib/progress/moves.ts`) its numbers follow, and restoring it applies the moves that came
  after it, so each tick lands on the task it was made on and other lessons keep theirs. Older
  cards restore with the moves the site had while it printed them (v2, v1: none). A v3 card does not
  say whether it was printed with two moves or all eight, so it brings back only what lands on the
  same step either way: a tick on lessons 6 and 8 to 12 after the step that went out is lost, never
  put on another task. A long card's "f=" list (lessons finished, without their steps) ticks only
  the tasks the lesson had at the card's revision, never one added later (`card.ts` › `tasksThen`).
  A step that becomes a task in a live lesson gets a row in `moves.ts` that takes it out and puts it
  back in (`removed: [n], inserted: [n]`), so no card's tick lands on it. The server keeps v4 word
  codes (`cleanCardText`); deploy `server/` with the site.
- **The end page says "Lesson finished" only when it is (recheck 2026-12-21, finding 7).** It said
  "That's it. Lesson finished." even with all five tasks skipped. Now it asks the one rule of
  `src/lib/progress/state.ts`: finished (every task of the learner's device ticked) gets the tick
  and "You can now:" as before; otherwise "You reached the end of the lesson." (`player.lessonEnd`,
  new key in every locale), "Tasks done: 0 of 5" and a plain key back to the first task skipped
  ("Continue from step 2"). It draws itself again after a tick in another tab or a sync. The page
  is built saying the end is reached (heading, browser title, no tick), so without JavaScript and
  in the tab's title it never says finished at 0 of 5; the script says "Lesson finished" when it
  is. The last lesson no longer says every lesson is finished: "This is the last lesson, for now."
  (`player.lastLesson`, new key in every locale; the same under its Check yourself).
- **An old tab no longer brings deleted progress back or gives it to another learner (recheck
  2026-12-21, blocker).** An end page or a step left open in one tab loaded again after "Delete my
  progress", "Add a learner" or another learner picked in a second tab, and on loading marked its
  lesson finished or its step seen again, for whoever was learning now. Each tab now keeps a
  ticket in its own `sessionStorage` (`<siteId>:progress:tab`: the generation of the progress and
  the learner it last worked for). A tab whose ticket is not what is stored now, because it loaded
  again by itself or the browser brought it back after a restart, writes nothing by itself until
  the learner presses something on the page (`src/lib/progress/local.ts` › held). The new key is
  on the storage allow-list (docs/SECURITY-MODEL.md) and named in the privacy notice. Each tab
  also keeps its own learner: a learner added or picked in another tab never takes over an open
  tab, so a press and a tick there stay with that tab's learner (before, the first press made it
  work for the new one). A tab opened after the pick starts with the learner picked last. "Download
  my data" reads the device's part before it asks the account, and makes the file only when the tab
  still works for the same learner.
- **The account's finished lessons agree with the ticks (second recheck 2026-12-21).** The server
  kept a lesson finished after its ticks were taken away, and took an end sent with a tick taken
  away. Now a tick taken away withdraws the lesson's end (its row is marked `undone`, so the
  download says so), an end that comes while a tick of it is taken away is not stored, and the
  site's next end, once every task is ticked again, makes it hold again (`planMerge`). Deploy
  `server/` with the site; rows kept before stay until the next sync of their lesson.
- **The live catalog check counts lessons only.** `deploy.yml` counted the topic list
  (`/lessons/topics/`) as a lesson, and the README test took either count; now the check reads only
  lesson addresses (an id starts with its number) and the test wants the count of this build
  (the larger one with `features.emailCodeLogin`).
- **Progress you can trust (outside review 2026-12-20, findings 1, 3, 4, 7, 12, 14).**
  - **Two tabs** (BLOCKER): a tick in an older tab erased what a newer tab saved, and after "Delete
    my progress" in another tab it brought the deleted history back. Every change now reads the
    storage again and applies only itself; deleting progress, removing a learner or picking another
    one makes other tabs reload (the browser's storage event, or at their next change).
  - **Done means done**: a lesson is finished only with every task ("I did it" step) of the
    learner's device ticked, on the lesson lists, the cover, home, My progress and the printed card
    alike. With a task skipped the lesson says "Reached the end" and "Continue" leads to that task.
    The card's lines count the tasks done, in the words of My progress.
  - **The progress card keeps the ticks** (card v3: `5=1-7.2,4-7!`, steps seen, "." ticks, "!"
    end reached); older v2 and v1 cards still restore what they hold.
  - **"Download my data" holds only the learner who is learning**, not every learner of the
    device. Deleting progress or a learner also forgets that learner's word code and login on the
    device (with sync on, the page says the account keeps its copy: `progress.deletedDeviceAccount`).
  - **No email offer when saving with email is off**: My progress offered it with no way to do it.
    `progress.otherDeviceText` is now the card sentence; the email one is `progress.otherDeviceEmail`.
  - **Sync keeps visits on the device** (BLOCKER for turning sync on; it stays off here): the
    account gets the "I did it" ticks (the later change of each wins, so a tick taken away goes away
    on the other devices too; council 2026-12-20) and the finished lessons, never the steps only
    opened. Privacy notice, ROPA and the export's explanation say so.
  - Forks: translate `progress.otherDeviceEmail` and `progress.deletedDeviceAccount`, update
    `progress.otherDeviceText`, `progress.exportAbout` and `save.privacy`, and your privacy page's
    sync and card paragraphs as in `content/en/pages/privacy.md`. **With sync on**, the backend's
    new migration `1766220000_ticks_not_visits.js` runs at the next start: it adds the `undone`
    field and deletes the stored step rows (they were steps seen, which the notice never allowed and
    which would now read as ticks); the finish rows stay, and each device sends its ticks with its
    next sync. Deploy the site and the backend together.
- **A key under Back / Next that runs out of the window waits whole below it** (phone). A block that
  starts under the sticky keys but reaches past the bottom of the window (the hint key of the Try
  it on lessons 16 and 18 in English) was half hidden for axe (target-size); it now moves down out
  of the window, like a block the keys would cut in two (`src/scripts/fit.ts`).
- **An iPhone held sideways: its tab at the top.** Safari sideways shows the tabs in a row at the
  top, not behind ⋯ → All Tabs (found on a real iPhone, iOS 26). The iPhone's line for both ways
  between the tabs (`wayBack.site.iphone`), its note in "Show me how to switch tabs" and lesson 0's
  iPhone step now say so ("phone sideways: its tab at the top"). The line under the Open key stays
  as it was: one more row there pushes the picture below the fold on a 320 × 568 phone. The Open
  key's new tab and the tab's name are confirmed on that iPhone (docs/USER-TESTING.md).
- **Ticks stay on their step when a lesson gets a new one.** Progress is saved by step number, so
  the new "take names and numbers out" step in lessons 10 (step 2) and 12 (step 3) would have shown
  a learner's old tick on the wrong step. The device now renumbers saved steps once per row of
  `src/lib/progress/moves.ts` and notes the row's id; a new device starts on today's numbers. Forks:
  inserting or removing a step of a live lesson needs a row there (docs/LESSONS.md); a fork that
  keeps its own version of lessons 10 and 12 deletes those two rows.
- **Nothing under the iPhone clock, notch or home bar.** The page asks for the whole screen
  (`viewport-fit=cover`) but kept only the bottom keys out of the home bar. Now the side gutters
  make room for a notch held sideways, the footer's last line and every bar stuck to the bottom
  clear the home bar and the iOS 26 floating address bar, and a home-screen web app starts below
  the clock (a Safari tab looks as before). The insets go through `--safe-top`, `--safe-right`,
  `--safe-bottom`, `--safe-left` and `--gutter-left` / `--gutter-right` (`tokens.css`); new
  checks `tests/unit/safe-area.test.ts` and `tests/e2e/safe-area.spec.ts`. Forks with their own
  CSS: use those names, not `env()` or `--gutter` on a side.
- `lessons:check`'s hint for a bare screen word in a short version gave every language a Lithuanian
  example ("nustatymai (**Settings**)"); it now shows the lesson's own screen word. A unit test
  keeps Lithuanian words out of every tool message.
- The English site showed notes for translators ("Adapt for your country: …") to learners in eight
  lessons.
- A new site (after `npm run setup`, `allowUnverified: false`) did not build: the English lessons 16,
  18 and 19 carry `unverified:`, which was an error for every published lesson. Such a lesson now
  shows only its short version where the site does not allow it, its steps (with the note) where it
  does; `lessons:check` lists it as a hint either way.
- `lessons:check` and `i18n:status` checked every folder in `content/`, so a fork that kept
  `content/lt/` (docs/FORKING.md lets it) failed on Lithuanian lessons it does not publish. They now
  check the languages of `locales` in `site.config.yaml` and print one line for any other folder
  (`--lang` still checks a language that is not switched on yet).
- A new fork failed its own gate in the browser tests: every lesson shows "not translated yet", and
  that note did not wrap with text twice as big in the lesson lists, and above each step's text it
  pushed the first line under Back / Next on small phones (and shrank the picture). The note now
  wraps, and on a step it comes after the text; the fork test runs those two checks on the fork.
- docs/FORKING.md step 5 said `git commit -am`, which leaves new files out: a fork pushed that way
  had no `content/es/` or `locales/es.json`. It now says `git add -A` first.
- `npm run setup` for a new site kept the old site's name in its other languages: a Spanish fork
  set up as in docs/FORKING.md called its English pages "Simple Steps". A new site's other
  languages now start from its own name (`--name-<lang>` or the question still changes each).
- Lithuanian lessons 16 to 19 put English menu names first in places ("**Saved memories**
  (išsaugoti prisiminimai)"), and the ChatGPT and Copilot lessons said names were written in
  English: now Lithuanian first, the screen word in brackets.
- Step pictures numbered their marks and the text never said which was which (lessons 0 to 14 and 19):
  each number is now written after the thing it marks.
- Unit tests no longer fail on a busy machine for want of time (30 s per test, 60 s per hook; the
  lesson tools copy their scratch lessons once).
- README counted eight topics with lessons; there are six (a test now compares its numbers with
  the content).
- Lessons list with very big text on a phone: the "Steps: 10" line under a lesson no longer sticks
  out of its card (it breaks, like every other long word). Seen with the first ten-step lesson.
- A wrong address under `/en/` said "not found" in Lithuanian: the page now follows the language
  of the address, its menu and footer too (every configured language is tested).
- A lesson whose `needs:` switch is off on the site (e.g. logging in) was still on home, in the
  lists and in the sitemap. Its own address still opens, with a plain note.
- Wide screens: Back / Next cut the top of the "I did it" tick in two; it now starts whole below them.
- Wide screens: a step's text stood under its picture instead of beside it.
- Browser Back after "I did it, next" showed the step unticked, although the tick was saved.
- The table on the privacy page was 20px too wide at 320px: on a narrow phone its rows now stack,
  each value under its column's name (every page is checked at 320px now).
- Home and the "not found" page had a second `h1` in their HTML (inside a template).
- Learners saved as emoji are now stored as the name of their picture (read once and written back).
- A step picture's link was named by its whole description; now by what it does ("Show the whole
  picture"), the description is read as its description.
- **Learner safety (outside review 2026-12-20, findings 2, 5, 8, 9).**
  - **A look-alike address counted as right** (finding 5): lesson 5's practice took
    **chátgpt.com** for **chatgpt.com**, but it is another site (xn--chtgpt-qta.com). An accepted
    answer that is a web address now counts only as the very same host name, as the browser reads
    it (punycode, small letters), and the same path: accents and typos are never forgiven there, a
    letter off says "Almost", and so do `www.` and dots after it (another host name; a punycode
    answer such as `example.xn--p1ai` is an address too). Capitals, `https://` and an end slash
    still do not matter.
  - **Practice targets under Back / Next** (finding 8): at 360 × 740 lesson 1's **Create account**
    and the answers of lessons 3, 4 and 6 needed scrolling (a walk on five phones found more: later
    taps, the typing field's Enter key). Now what a task asks to press is whole above the keys
    before the learner presses it: the screen shows its page scrolled down to the part (a dashed
    line says there is more above; on the first iPhone SE the screen is a window around it), the
    answers of a question move right under it, above the screen, on a phone where they would
    be under the keys, each next task is scrolled into view with its target, a first task that
    still does not fit makes the step's head close up as on a short phone, and as the step opens
    no part of the screen waits half under the keys (not shown until the page scrolls).
    `tests/e2e/fold.spec.ts` presses every task of every Try it, on five phones, in every language
    and the 40%-longer one, checking first that the target is whole and on top. On the first
    iPhone SE (second review, finding 5: lesson 3's right answer was behind the keys) the head
    gives way further when the first task still does not fit: the lesson's name and "Task 1 of 2"
    are left to screen readers, the question and its answers take the smallest text (20px).
  - **iPhone Chrome got Safari's way back** (finding 9): the line under the Open key, both ways in
    the "Help" fold, "If you opened another app" and **Show me how** now follow the browser (read
    from its name for itself): Chrome, Firefox and Edge on an iPhone press the square with a number
    at the bottom ("Switch tabs" in Chrome) and come back to "the browser", never Safari; Samsung
    Internet gets its own **Show me how** (the square at the bottom). New strings
    `wayBack.tab|site|app.iphoneOther`, `wayBack.how.iphoneOther`, `wayBack.how.androidSamsung`;
    forks: translate them. Real-phone checks for these browsers in docs/USER-TESTING.md.
    Second review: lesson 0's iPhone step itself still taught Safari's ⋯, All Tabs and "press
    Safari" under the right hint. A step can now carry a version for a browser (`browsers:`
    with `iphoneOther` or `androidSamsung`: its own text, picture and tip, docs/LESSONS.md "One
    lesson, several devices"), shown by the browser's name for itself; lesson 0's iPhone step has
    one for Chrome, Firefox and Edge (the square with a number at the bottom, then the lesson's
    tab; new drawing `media/shared/how-to-use/new-tab-iphone-other.svg`). Forks: translate it.
  - **AI lessons let private details through** (finding 2): lesson 6 asked for a whole bank or
    insurance letter with three numbers covered; lessons 10 and 12 pasted a message into the AI
    app and only then deleted names in its field. Now lessons 6 and 11 cover the name, address, ID
    number and every account, card, contract or reference number on the paper first; lessons 10
    and 12 have a step of their own, before the AI app opens, that cleans a copy in a notes app
    (paste, delete names and numbers, copy again; new drawing `media/shared/phone/note-delete-names.svg`)
    and only then paste it into AI; a computer copies a document's text through a note the same
    way (lesson 11). Each short version says so, and lesson 6's practice asks it. Every lesson
    has a made-up example in its steps, not in a tip: a client's message (10), a parcel message
    with a name in it (12), and a three-line bill (6) or contract (11) to write on a sheet and
    photograph; lesson 6 no longer suggests a bank letter. New `lessons:check` rule
    `private-data` with step marks `shares:` (`document`, `example`, `nothing-private`) on the step
    where it goes into the AI app (pasted or added, not sent) and `covers: true`, which must come
    before the step that opens the AI app (docs/LESSONS.md#private-details), and the optional word
    list `meta.coverWords`; forks: mark your own AI lessons the same way. Lesson 10's example
    says "Tell the client", not "Tell him".
  - **A wrong try seemed to do nothing** (second review, finding 6): at 360 × 740 the answer to a
    wrong answer, wrong words typed or another part of the screen pressed (lessons 3, 4 and 6)
    stood behind Back / Next. The page now scrolls it into view above the keys, with the answers or
    our field when both fit; `tests/e2e/fold.spec.ts` tries every task wrong first on five phones.

## [0.1.0] - 2026-12-14

The first public release.

### Added
- Static Astro site: Lithuanian and English, lesson player (one step per screen, pictures, captioned
  videos, "I did it" tick, "Stuck?" help, printable lesson), home with the start question, lessons list,
  learners on a shared device, legal page templates.
- Design system (DESIGN.md), WCAG 2.2 AA checks, fork test, capture pipeline for screenshots and clips.
- Lesson lifecycle: one folder per lesson, `status: draft | review | published`, `npm run new-lesson`,
  `npm run lessons:check`, `npm run i18n:status`, `translatedFrom` for outdated translations.
- Fork in minutes: `npm run new-locale`, `npm run setup` (writes `site.config.yaml`, built-in EU data
  protection authorities), fork test runs both.
- Publishing: deploy workflow to GitHub Pages (public forks, zero config) or to a separate Pages repo
  (private source, deploy key), `noindex` switch; docs for Netlify, Cloudflare Pages and any web server.
- Security: stricter CSP checked on every page, `public/_headers`, browser test for no cookies and
  namespaced storage, `npm audit` in CI, Dependabot, SECURITY.md, docs/SECURITY-MODEL.md.
- Project standards: principles, code of conduct, governance, issue and pull request templates,
  DCO sign-off, Biome lint and format in the gate, docs/ARCHITECTURE.md.
- `sitemap.xml` and `robots.txt` from the build (sitemap only on a public build).

### Security
- Lesson Markdown shows raw HTML as text and `lessons:check` fails on it; outside links must be
  `https:`, `mailto:` or `tel:` and every outside host is listed per lesson; `{{placeholder}}` values
  are HTML-escaped; JSON data blocks escape `<`.
- Trusted Types in the CSP (no HTML strings reach the DOM; the QR code is built with `createElementNS`);
  a same-origin frame guard hides the page inside another site's frame (GitHub Pages sends no headers).
- Progress-card links: at most 4 KB, only this site's lessons and steps, and nothing is added before
  the learner says yes.
- A browser test loads every page and fails on any request to another origin, any cookie, any CSP or
  Trusted Types violation and any stored key not on the allow-list in docs/SECURITY-MODEL.md.
- **Forks:** a public build (`npm run build` without `NOINDEX=true`) stops while `site.config.yaml`
  has template operator or host values; `npm run build:test` builds a hidden test site whose legal
  pages say "test site". `legal.hostingProvider` / `emailProvider` gain `outsideEEA`, `safeguard`,
  `logRetentionDays`, `privacyUrl`: the privacy notice's transfer and retention sentences follow them.
- Optional backend: request body limits, atomic code checks (5 tries even under parallel requests),
  24 h lockout after 15 wrong tries, a site-wide cap on code emails, card lookup by `POST`, logout ends
  the session on the server, only `/api/ss/*` and `/api/health` public, logs only warnings and errors,
  HMAC code hashes, encrypted settings, digest-pinned images, memory and process limits.
- The word code on the progress card is made only on a press ("Make the words").
- CI: deploy key in the GitHub Environment `pages` (main only), `zizmor`, pinned `reuse`, `.npmrc`
  (`save-exact`, `ignore-scripts`), `css-what` override (npm audit: 0).

### Changed
- Public release: new README, generic `AGENTS.md`, decision records in neutral words,
  SECURITY.md without a placeholder contact.
- **Forks: run `npm run migrate:lesson-folders` once after pulling.** Lessons moved from
  `content/<lang>/lessons/<id>.md` to `content/<lang>/lessons/<id>/index.md`; loose `.md` files are
  no longer loaded (a unit test says so). The command moves them with `git mv` and adds `status: published`.
- A lesson or page missing in a language now falls back to the default language, then to any other
  published language (before: the default language only).
- Scripts validate `site.config.yaml` like the build does.

### Removed
- `features.analytics`: Simple Steps has no analytics (principles). `false` still loads; `true` is rejected.
- `hasString()` in `src/lib/i18n.ts` (unused).

[Unreleased]: https://github.com/kndrz/simple-steps/compare/f782649...HEAD
[0.1.0]: https://github.com/kndrz/simple-steps/commit/f782649
