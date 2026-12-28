# Capture: pictures and short clips for the lessons

A lesson picture is one of two things. A **screenshot or clip** of a real page, made by a script
(`capture/<lesson-id>.ts`), so any language can re-make all of them in one command. Or a
**drawing** shared by every language (`public/media/shared/`), for an idea and for a screen no
script can reach (an app that wants an account, a code sent to a phone): see
[Drawings](#drawings-without-words). Captures are **manual and reviewed**: never run them in CI and
never commit them without looking.

## What a step picture shows

**A step picture shows exactly what the learner does on that step**: the real web address, the real
page, the real button or icon, and the spot marked (a ring, an arrow, a number). A beginner must
see from the picture alone where to look and what to press. A browser with an empty address bar
above a grey box teaches nothing.

| In a picture | |
|---|---|
| **Yes** | Text that reads the same in every language: web addresses (`claude.ai`), names of products and companies (ChatGPT, Gemini), numbers, example codes |
| **Yes** | The real interface of a page **in the lesson's language**, in a screenshot made for that language |
| **No** | Words **we** add: labels, captions, speech bubbles, "press here". They live in the step text, so a translation never needs a new picture |
| **No** | Any word at all in an ["Explain it simply"](LESSONS.md#explain-it-simply) drawing |

How each step gets its picture, in this order:

1. **A public page a visitor sees without signing in** (the front page of an AI app, a store page,
   the first screens of a sign-up): a real screenshot by script, once per language, with the
   address shown above it ([the browser bar](#writing-a-capture-script)).
2. **Everything else** (a screen behind an account, a site that turns scripts away, the browser's
   own menus): a drawing that is *specific*: the real address in the address bar, the product's
   name, the real places and shapes of its buttons (microphone, plus sign, send arrow, the path
   through the settings as icons), the exact spot marked. Never a logo, never a brand colour.
   List the step in `capture/manual/<lesson>.md` as "real screenshot later (by a person)".
3. **An idea** (a strong password, what an extension can see): a drawing with ticks, crosses and
   numbers.

**Respect the sites.** A script only opens pages any visitor may open, declines the cookie window,
looks, and leaves. It never signs up, never logs in, never sends a question to an AI app and never
installs anything. If a page answers with a check for robots, a CAPTCHA or a block page, the script
stops there: **never work around a check**. That step gets a drawing (2). Seen on 2026-12-15:

| Site | A plain script gets | So the lesson shows |
|---|---|---|
| gemini.google.com, chromewebstore.google.com, accounts.google.com (sign-up), login.live.com | The page, in the language asked for | Real screenshots (lessons 1, 17, 19 step 2, 20) |
| chatgpt.com, claude.ai | A check for robots (HTTP 403) | Drawings of the app's own screen (lessons 5 to 12, 16, 18) |
| copilot.microsoft.com | A sign-in page for companies, in English, not the app a visitor at home gets | Drawings (lesson 19) |

Every step of every lesson on one sheet, to check that rule by eye:
`node scripts/steps-overview.mjs` writes [screenshots/steps-overview.png](screenshots/steps-overview.png)
(`--lang`, `--lesson a,b`, `--columns`, `--cell`, `--out`). Look at it after any change to pictures.

## What you need

- Pictures: the project's container is enough (`scripts/in-container.sh npm run capture -- --lang es
  --no-video`). Without it: `npm ci` and `npx playwright install chromium` once.
- A page that looks different in Google Chrome than in Chromium (the Chrome Web Store greys out "Add
  to Chrome" in Chromium) needs **Google Chrome** itself: `npx playwright install chrome`, or
  `CHROME=/path/to/chrome`; `cap.chromePage()` opens it in a fresh profile. No lesson uses it today
  (lesson 20 shows drawings since 2026-12-24).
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

Then find the marks on the new pictures: `npm run marks`, or in the project's container
`scripts/in-container.sh npm run marks` (add `-- --sheet .cache/marks.png` to see what it found).
It writes where the rings, arrows and numbers are to `capture/picture-marks.json`; a phone shows a
bigger window around them ([DESIGN.md](DESIGN.md), "Player"). The same goes for a picture made by
hand. A unit test fails while a picture is missing from the file, and while the file still holds
one that is gone (a replaced or deleted picture: `npm run marks` drops it); a wrong find can be
fixed in the file by hand (x, y, width, height in pixels). It also fails when the same step picture
has a different number of marks in two languages: the site's own amber step circle, for one, can
pass for a number. Look at the sheet (`-- --sheet`) and delete the wrong box by hand (`--again`
would find it again).

**Pictures of this website** (lesson 0 shows its player and home, lesson 2 its login) travel to
every fork, so they never show the site's name, logo or contact: the capture hides the header's
(`[data-brand]`) and the footer's contact (`.footer-contact`, the operator's email), keeping their
place. Where the name is part of what a picture shows (the login email, a sentence that names the
site), the capture finds it (and the operator's email) on screen and keeps it in
`capture/site-words.json`; a site with another name or address that shows such a picture fails the
gate ("run npm run capture -- --lesson 02-save-progress --lang en") until it is taken again on
that site; the check finds copies by their bytes (the ones `new-locale` put in a new language's
folder). A picture no page shows (lesson 2 while saving is off, the steps of a draft) is left out
of the build, and `check-dist` fails if one is published. Lesson 0's pictures also go stale when the pages they show change: the capture keeps a
fingerprint of those pages (`capture/ui-fingerprint.json`), and the gate compares it with the
build, for the language each page shows its pictures in (a lesson not translated yet shows the
English one, with the English pictures).

**We never write words on a picture or a clip.** Marks are rings, arrows and numbers, so the same
script makes the pictures of every language; what to press is said in the step text and the
captions (the step text uses the same numbers: "press your name (1), then **Settings** (2)").
The only text the tool adds is the web address in the browser bar. Every picture has a mark: the
tool refuses one without. Pictures are named after their step (`3.webp` for step 3) in every language.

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
6. Steps that show a shared drawing (an AI app's screen, the code from a text message) need nothing:
   the drawing is the same in every language. Real screenshots are an option:
   `capture/manual/<lesson>.md`. If a run left a "picture coming" card (a page did not open this
   time), run it again or make that picture by hand: a lesson with a card left cannot be published,
   and `lessons:check` lists them.
7. `npm run marks` (the phone windows around the marks, above).
8. `scripts/in-container.sh npm run gate` (checks sizes, that every referenced file exists, licences, credit lines), then commit.

## Other companies' screenshots (Gmail, ChatGPT, Smart-ID …)

Allowed as a quotation to explain a step (see [LEGAL-CHECKLIST.md](LEGAL-CHECKLIST.md) #10):
- Unaltered interface; only rings, arrows and numbers added. Test accounts and made-up data only;
  cover anything personal with a flat box. The browser bar with the address is drawn by us above
  the screenshot, in the site's own colours, so nobody takes it for a part of the other company's
  page; the `.license` file says so.
- Each file gets a `.license` (the script writes it) and, in the lesson, a trademark line under the
  picture: `credit: Gmail is a trademark of Google LLC.` (a unit test requires it).
- Many sign-up pages block scripts, some AI apps turn scripts away and all want an account for
  photos and settings, and a script must not hold a conversation with an AI app. Scripts never
  finish a sign-up and never log in anywhere. Those steps show a drawing instead (lesson 1, steps 7
  and 8; lessons 5 to 12, 16 and 18; the steps behind an account in lessons 17 and 19), so the
  lesson is complete without anybody's test account.
- A person can replace such a drawing with a real screenshot later. That is optional: the lesson's
  own list says what it must show (`capture/manual/<lesson>.md`), with the shared rules in
  `capture/manual/README.md` (lessons 1, 5 to 7), `capture/manual/ai-app.md` (lessons 8 to 12) and
  `capture/manual/ai-providers.md` (lessons 16 to 19: the button names to check on a real screen).
- When a page a script usually reaches does not open (Google stops the sign-up early), the script
  leaves a "picture coming" card for that step. A card is only a stand-in with a mark file next to
  it (`<name>.webp.placeholder`): a later run refreshes cards but never overwrites a real picture
  (a file without the mark), and a published lesson may not have one.

## Drawings without words

(The heading keeps its old name for links. The rule today: no words *of ours*; see
[What a step picture shows](#what-a-step-picture-shows).)

A step that explains an idea (a strong password, the signs of a scam, "check the number
yourself") has no screen to show. It gets a drawing from `public/media/shared/`: only rings,
ticks, crosses and numbers, so **one file serves every language** and a translation needs no new
picture.

The drawings behind the **Explain it simply** key (`public/media/shared/explain/`) are something
else: an everyday scene instead of a screen, with their own style, colours and a dark version in
the same file, and never a word. Their rules: [DESIGN.md](DESIGN.md#explain-simply-illustrations);
how a lesson uses one: [LESSONS.md](LESSONS.md#explain-it-simply).

A screen no script can reach gets a drawing too. A new lesson describes its own drawings in its header
comment (the `# Pictures:` line: the folder, what each drawing shows, that it has no words), not in this
table, so lesson pull requests don't all edit the same rows; add a row here only for a folder that several
lessons share.

| Folder | What is drawn |
|---|---|
| `shared/chatgpt/`, `shared/claude/`, `shared/copilot/`, `shared/gemini/` | **One app's own screen** (lessons 5 to 12, 16 to 19 and 28): a browser window with the real address in the address bar, the app's name, its real layout (where the side menu, the message field, the plus sign, the microphone and the send key sit) and the real shapes of its icons. Open, sign up, send, voice, plus, the path to the privacy switch (numbered), a temporary chat, deleting a chat. `chatgpt/phone-*.svg` (lessons 6 to 12): ChatGPT in a phone's browser, with chatgpt.com at the top and the part that matters enlarged beside the phone: plus, the way to the camera, a photo with a question, send, a long text, shorter, copy, paste, the answer. `chatgpt/paste-picture.svg` (lesson 28): on a computer, a picture pasted into the text field. `chatgpt/paste-computer.svg` (lessons 7, 9, 10 and 13, computer steps): a computer window with Ctrl and V ringed on its keyboard; phone steps use `chatgpt/phone-paste.svg`. `chatgpt/paste-devices.svg` (lesson 30): pasting on both devices side by side, the phone's menu with its paste choice ringed beside a computer window with Ctrl and V ringed on its keyboard (the letters drawn as lines), as `plus-devices.svg` does for the plus |
| `shared/ai/chat-*.svg` | A generic AI chat app, for the lesson about **any** AI app (13): a message field with a plus sign, a microphone and a round send key; a question, an answer |
| `shared/ai/` (the others) | Things done away from the screen: a phone above a sheet of paper, a blurred and a sharp photo, notes, a covered document, checking an answer against its source, asking an expert |
| `shared/email/` | A generic sign-up page: the code from a text message, the offer of a recovery address and the long page of terms |
| `shared/browser/` | A generic browser: its add-ons (the puzzle key, the window that says what an add-on may see, pin, remove) and its AI panel (what it reads, an agent at work, the stop key, the switch in the settings). These are the browser's own windows, not web pages, so a script cannot reach them |
| `shared/search/` | A generic browser and search page (lesson 22): the field in the middle of a search page on a phone and the keyboard's search key, results with an ad on top (marked by a dark label, never a word), a recipe page and its way back, one drawing per device (`back-*.svg`). `type.svg`: the address bar and the Enter key (lesson 23) |
| `shared/tickets/` | A generic cinema website on a phone (lesson 26): the five things every one asks for, the day, film and time, the plan of the hall, the order with email and payment, the ticket in an email, and a learner's screenshot of the films page sent to AI (`screenshot-films.svg`, step 1's example) |
| `shared/safety/`, `shared/how-to-use/` | Passwords, scams, calls; this website's own screen |
| `shared/ai-basics/` | Lessons 13 to 15. Ideas about AI, not screens: how it picks the next word, what it is good and bad at, where your words go, what never to type; an agent at work (a pointer with a small four-point star means "AI does this by itself"), its stop key, its question before it acts; the four AI apps, two in a row, each with its name; an offer to pay, a setting switched off |
| `shared/phone/` | A messaging app on a phone (lessons 7, 10 and 12): a message held and Copy in its menu (also a message from an unknown sender, the finger on its words, not on its link), Paste over the field, the send key. Drawn like `chatgpt/phone-*.svg` |
| `shared/basics/` | The first basics (lessons 23 to 25): a messages app with its box and keyboard, a note with the blinking line after a word and the delete key, the camera, a photo sent; and a computer's own (`computer-*.svg`): typed lines in a window, the blinking line after a word and the Backspace key, text selected with the mouse, pasted text. A phone's settings (lesson 27): the same message in small and in big letters, the search at the top of Settings, the line about the screen, the slider between a small and a big letter A. The buttons and keys that take a picture of the screen (lesson 28, `screenshot-*.svg`), one drawing per device: the letters and signs on the keys are drawn as shapes, never typed |
| `shared/services/` | An app that confirms a login on the phone (lesson 29), drawn after no one bank or country: two codes and their jobs (four circles to come in, five to sign or pay), a bank's page with the way to log in by phone and the control code it then shows (a QR code beside it), the request on the phone (who asks, the same code), the code screen with its key that cancels at the bottom left, a payment to read before the second code. The bank is a sign of a building and grey lines, never a name |
| `shared/services/doctor-*.svg` | A website that books doctors' visits, on a phone (lesson 32), drawn after no one country: the search form with its boxes, a few letters typed for the kind of doctor and the search button, numbered 1 to 3; the list of free visits, wider than the screen, with a finger that slides it, and beside the phone the end of the list enlarged: the earliest time (a day and an hour) and the number of free times; a large calendar with the first free day chosen and the time list under it with a finger that slides the times (no phone, so the marks stay readable on a small screen), and enlarged the button at the end of a time's line; the end of the list without marks, its first time a month away, for the test. Grey lines stand for names: no doctor, clinic or country is drawn |
| `shared/tax/` | A tax office's filing site in a computer's browser (lesson 135), drawn after no one country: the menu with its filing item open and the line that fills in a form; the form's boxes with numbers beside a paper slip with the same number; the summary with the sum and a down arrow; the dark submit button, then a green tick with a download button; a text message with a sum and a link button, for the test. Grey lines stand for names: no office, form or country is drawn |
| `shared/health/` | A country's health app on a phone (lesson 133), drawn after no one country: a list of sections that open in place, one marked; the prescriptions section opened, three prescriptions each with a name line, a grey form line and a calendar sign with a date line, the button for all of them at the bottom; a call from an unknown number beside a speech bubble asking for a code (four dots), for the test. Grey lines stand for names: no app, medicine or country is drawn |
| `shared/health/` | A country's health app on a phone (lesson 133), drawn after no one country: a list of sections that open in place, one marked; the prescriptions section opened, three prescriptions each with a name line, a grey form line and a calendar sign with a date line, the button for all of them at the bottom, the first prescription enlarged beside the phone; a call from an unknown number beside a speech bubble asking for a code (four dots), for the test. Grey lines stand for names: no app, medicine or country is drawn |
| `shared/basics/storage-*.svg`, `shared/basics/apps-remove-*.svg` | Room on a phone (lesson 33), one drawing per device: the two lines that lead to an iPhone's storage (the Android step reuses `settings-search.svg`), the videos with a finger held on a long one and the trash can, the trash (on Android its line on the storage page and the window that empties it, on an iPhone the photos app in the storage list and the key on its page), the page of an app with the key that removes it (on an iPhone the lower of two lines), and a full storage page without marks for the test. Lengths of videos are numbers; every name is a grey line |
| `shared/translate/` | A conversation through a translation app (lesson 79), drawn after no one app: the app with two language buttons and arrows between them at the top, the microphone in the middle of the bottom row and the round button with two people on its right; two phones in a conversation, the blue microphone with waves while one speaks, and the text box with a speaker to tap to hear it again; the microphone turned white to pause and the back arrow at the top left. No words, every text is a bar. `translate-menu.svg`, `translate-pick.svg`, `translate-android-*.svg` (lesson 152): a browser page in another language (dashed grey lines), the right-click menu with a translate line, the translate sign at the right of the address bar, the box with two languages (yours blue); on Android, the three dots, the menu's translate line and the bar with the languages at the top |
| `shared/magnify/` | Reading small print with the camera (lesson 68): a box with small lines and one spot outlined, an arrow to a phone showing the same lines big (`magnify-idea.svg`, no mark); the camera on lines of text with two fingertips moving apart, marked 1. Step 3 reuses `shared/basics/photo-zoom.svg`. No words, every line of text is a bar |
| `shared/basics/loc-*.svg` | Showing someone where you are (lesson 72), drawn after Google's and Apple's help pages: on Android the round picture at the top right of a map, then the line with a location pin; on an iPhone the first tab at the bottom of Find My, then the line with a pin after the plus; three choices with a clock and the blue key; a person's page with the red stop key. Every name is a bar |
| `shared/reset/` | Resetting a forgotten password (lesson 76), drawn after no one site: the blue link under the password box, then the email box; a letter with the six-digit code 482 913, then six boxes with the same digits; two password boxes with an eye sign and the blue key. Every name is a bar, the code is plain digits |
| `shared/basics/speak-*.svg` | Reading aloud (lesson 77), one drawing per device where they differ: on an iPhone the search box at the top of Settings, then a green switch; on Android the blue round button with a person, then a black player with a white triangle; on an iPhone two fingers swiping down from the top, then the small dark player with pause; a dark player with a speed slider between a slow and a fast sign. The Android settings step reuses `settings-search.svg`. Every name is a bar |
| `shared/mail/unsub-*.svg` | Stopping emails (lesson 78), drawn after no one mail app: the blue link next to a sender, then the window with a blue key; a grey sender's letter with the three dots, then the menu line with a red triangle; on a computer the highlighted subscriptions line on the left and a key next to each sender. Every name is a bar |
| `shared/basics/voice-*.svg` | A voice message (lesson 70), drawn after no one chat app: a chat with the blue microphone button at the end of the text box; a finger holding the red microphone with a red dot and an arrow to the left, then the sent blue message with sound waves; the lock above the microphone with an arrow up, then the blue send arrow in its place. Every name and message is a bar |
| `shared/basics/key-hold.svg`, `shared/basics/keyboard-add-*.svg` | Letters with marks (lesson 69): a close-up of a keyboard with one letter held under a finger (1) and the row of the same letter with marks above it, the first chosen (2); adding a keyboard, one drawing per device: on Android three screens: the gear above the keyboard, the settings list with its first (languages) line pressed, and the blue line with a plus, on an iPhone a line in Settings and the blue line on the next page. The letters are drawn as shapes, every name is a grey line |
| `shared/topup/` | Topping up a prepaid phone plan (lesson 74), drawn after no one provider: the big blue top-up key with a phone and a plus; the number box, three amounts as plain numbers (5, 10, 20) with 10 chosen, and the green pay key; four bank signs with the first chosen, then a big green tick. Every name is a bar |
| `shared/tv/` | A show on the public broadcaster's site (lesson 73), drawn after no one site: the magnifying glass in a dark top bar, then the first show under the search box; the page with the player and, enlarged beside it, the white circle with a triangle, then the bottom of the playing picture with the four-corner sign; the schedule with its top enlarged beside it: the menu sign, a row of days with an earlier day chosen, and a show with a triangle. Every name is a bar |
| `shared/basics/group-*.svg` | A family group in Viber (lesson 71), drawn after its help page: the list of chats with the purple pencil button, then the first line with a sign of two people; a list of contacts with two ticked circles, then the purple tick at the top; the box with the group's name under a camera sign, then the purple key at the top. Every name is a bar |
| `shared/language/` | Setting the phone's language (lesson 128), drawn after Google's, Samsung's and Apple's help: Android's Settings search, then a result with a globe sign; the line with a plus under one language, then the list of languages; the box asking to change with its right button, then the three dots and the first line of their menu; an iPhone's Settings line with a gear, then the line with a blue globe; the blue line under the language list, then the list; the two buttons at the bottom, the top one marked. Every name is a bar, because the learner cannot read the menu yet |
| `shared/backup/`, `shared/wifi/` | A phone's own settings, drawn after no one maker (lessons 36 and 37): Google Photos (the account picture at the top right, its window with the line to the settings and the line with a cloud and a tick, the backup switch) and an iPhone's Settings (your name, the cloud line, the photo line, the switch, the Collections tab of Photos); the box from the internet provider with its sticker (the line with a fan sign, the line with a key), the Wi-Fi line in Settings, the list of networks with their locks, the password and the key that joins, the fan sign at the top of the screen. `backup/idea.svg` marks nothing: a broken phone, a cloud, a new phone with the same photos |
| `shared/laptop-wifi/` | A computer joining Wi-Fi (lesson 142), drawn after no one maker: Windows' taskbar signs and the quick-settings window with the Wi-Fi tile's arrow and the list of networks; the Mac menu bar's Wi-Fi sign and its list; the Chromebook time and its window with the Wi-Fi tile's arrow and the list; the password window with a box of dots, a tick box and the blue button. Grey lines stand for names |
| `shared/usb/` | A computer's files window with a USB stick (lesson 143), drawn after no one maker: a window for each system (Windows' window keys, the Mac's three dots, a Chromebook's), folders and the stick on the left, files on the right with a line from one file to the stick; the stick's eject sign (Mac, Chromebook) or the menu that opens on it (Windows). Grey lines stand for names |
| `shared/wifi/wifi-*.svg` | A phone that is already on Wi-Fi shows its password (lesson 140), drawn after no one phone: an iPhone's Wi-Fi list with the blue "i" by the joined network, then its details with the password line of dots; an Android network page with a button with a code sign, then the big code with the password line under it. Grey lines stand for names |
| `shared/wifi/wifi-*.svg` | A phone that is already on Wi-Fi shows its password (lesson 140), drawn after no one phone: an iPhone's Wi-Fi list with the blue "i" by the joined network, enlarged beside the phone, then its details with the password line of dots; an Android network page with a button with a code sign (enlarged beside it), then the big code with the password line under it. Grey lines stand for names |
| `shared/lens/` | Searching with a picture (lessons 97 and 175), drawn after Google's help pages: the camera sign at the right of the search box and the question about the camera, the round key with a plant in the frame; a painting held on a page and the line with the camera sign in the menu (`lens-hold-android.svg`, `lens-hold-computer.svg`), on an iPhone the line with an arrow down that saves it, then the camera sign on Google's page and the saved painting among the photos; the list of answers with the same painting and the website it leads to (`lens-found-*.svg`). The painting is a portrait without a face, every name is a bar |
| `shared/shop/` | A search on a phone for a made-up shop's name and the word for reviews, with stars under the results (lesson 38). No real shop, name or brand |
| `shared/maps/` | The maps app already on a phone (lesson 39), Google Maps on Android and Maps on an iPhone, where their controls really sit: a route with you, the place and the band with the next turn; the search box (at the top on Android, at the bottom on an iPhone); the directions button (Android: blue, an arrow in a diamond; iPhone: blue, a car and the minutes) and the row of ways to travel; the Start button of each, one drawing per phone |
| `shared/safety/fake-*.svg` | An ad with a known face (lesson 30): on a phone, a bust with a star, a rising line with coins and a field for a phone number, numbered 1 to 3; two photos that turn into a talking video through the four-point star of AI. A bust without a face: nobody can be recognised, and no name or brand is drawn |
| `shared/apps/` | A phone's app store (lesson 34), drawn after no one store's look: the store's sign on the home screen (a plain triangle on Android, a letter A on an iPhone, never the logo) and where its magnifying glass is, an app's page with its maker and the key that installs, the same page once the app is installed, search results with an ad on top (a dark label, never a word; `results-plain.svg` is the same without marks, for a question). The only words are the example app's name and its maker (`capture/picture-words.yaml`) |
| `shared/qr/` | A QR code and the phone camera (lesson 44), drawn after no one maker: a sheet with a QR code and a phone with the website it opens (`qr-idea.svg`, no mark); the camera pointed at the sheet with the code ringed; the link under the code with a globe and its address, enlarged and ringed; the camera held so close that only part of the code fits (`too-close.svg`, no mark, for the test). The code is drawn, not a real one (it opens nothing); the address is example.com |
| `shared/album/` | A phone's photos app making a shared album (lesson 150), drawn after no one app: a grid of photos (coloured squares with a hill line) with blue ticks, the list that pops up with an album line, the name box, the share sign at the bottom of the album, the share box with people's circles and a link line; on the iPhone, the albums sign in the bottom bar, the plus by the shared albums, the name window and the album's people list with an invite line and a link line. Grey lines stand for names |
| `shared/permissions/` | A phone's app permissions (lesson 156), drawn after no one maker: Settings search results with a hand line, the list of permission types (a pin, a camera, a microphone, people), the apps under one type (a flashlight first), an app's three choices with the last one selected (Android); the Settings list with the hand line, the same types, and apps with green switches (iPhone). Grey lines stand for names |
| `shared/devices/` | A Google account's list of devices in a phone's browser (lesson 157), drawn after the account page without its words: the address bar, the list with phone and laptop signs, one device's page with its sign, grey detail lines and a blue sign-out button. Grey lines stand for names. `devices-signout-computer.svg`: the same two pages in two browser windows side by side, for the computer steps |
| `shared/alerts/` | A Google account's security events in a phone's browser (lesson 158), drawn after the account page without its words: the address bar, a list with a warning-triangle line first, one event's page with a laptop sign, grey detail lines, a grey and a blue button. Grey lines stand for names. `alert-check-computer.svg`: the same two pages in two browser windows side by side, for the computer steps |
| `shared/calculator/` | A phone calculator (lesson 159), drawn after no one maker: a Home screen with a dark app showing + − × =, the keypad (round keys, orange signs on the right, a brackets key and a delete key at the top), the sum above and the big answer. Only numbers and signs, no words |
| `shared/chat/` (del-*) | Deleting a sent message for everyone (lesson 161), drawn after WhatsApp without its look: a chat with your green message, the selection bar with a bin at the top (Android), the long-press menu with a red bin line and the bin at the bottom left (iPhone), the delete window and the grey "deleted" line with a crossed circle. No words |
| `shared/maps/` (map-*) | Offline maps (lesson 163), drawn after Google Maps without its look: the map with a search bar and a round profile picture, the profile menu with a crossed-out cloud line, the offline maps list with a blue "select" line, the map dimmed around a blue frame with a blue button, and the downloaded area with a green tick. No words |
| `shared/safety/` (link-*) | Reading a link's address (lesson 165), drawn after no one app: a message with a blue underlined link, the iPhone page preview with a blue word at its top right, the long-press window with the address line (globe sign) above open, copy and share lines, and a computer email with the mouse pointer on a link and the address box at the bottom left. No words |
| `shared/chat/` (wa-*) | A WhatsApp chat backup (lesson 166), drawn after WhatsApp without its look: the chat list with three dots and the menu (Android), the bottom bar with a round profile photo (iPhone), the settings list with a message-sign line and an arrows line, the chat settings with a cloud line, the backup screen with a green button and the how-often window. No words |
| `shared/chat/` (wadl-*) | WhatsApp media auto-download (lesson 170), drawn after WhatsApp without its look: the chat list with three dots and the menu (Android), the bottom bar with a round profile photo (iPhone), the settings list with an arrows line, the storage screen with three auto-download lines under a green heading (Android) or four lines under a grey heading (iPhone, wadl-open-iphone), the Android window with four plain lines (the third unticked) and the iPhone media list of four plain lines with the first, ticked choice. No words |
| `shared/crop/` | Cropping and turning a photo (lesson 172), drawn after no one app: a dark photo viewer with a document lying on a table and a bottom bar with share, sliders and bin signs, the editing bar with a crop sign, and the crop frame with white corners, a turn arrow, a blue tick then a blue save button (Android) or a yellow tick (iPhone). No words |
| `shared/lockprev/` | Hiding message text on the lock screen (lesson 191), drawn after no one maker: a locked phone whose message shows the code 482 913 beside the same message without text (an eye between them, no mark); an Android Settings list with the bell line, then the Notifications page with the lock screen line in its lower section; the lock screen page with three choices and the still-on switch ringed; an iPhone's Settings with the red bell line, the Notifications page with the third line (previews) ringed, and the three preview choices with the tick on the first and the second ringed; locked and unlocked phones with the same message without and with the code |
| `shared/spamcalls/` | Letting the phone filter spam calls (lesson 192), drawn after Google's, Samsung's and Apple's help pages: a calls list where saved people are black and two calls with a shield are grey with a crossed-out bell (no mark); one drawing per device where they differ: on Android the menu over the calls list with its second line, then the settings line with a shield; the page with two switches, the second on and blue; on an iPhone the line with a green phone sign in the list of apps, then the separate line in the middle of the next page; three choices with a blue tick on the third. Every name is a bar |
| `shared/contacts/share-*.svg` | Sending a number from your contacts (lesson 193), one drawing per device: on Android a line in the contacts list, then the three dots at the top right of the contact; the second line of the menu, then the green messages sign in the panel that slides up; on an iPhone a line in the contacts list, then the middle blue line on the contact's page; only the first field ticked and the blue key at the top right, then the green messages sign. Every name and number is a bar |
| `shared/flashalert/` | Flash for calls and alerts (lesson 194), drawn after no one maker: a loudspeaker with sound waves beside the back of a phone with its light shining (`flash-idea.svg`, no mark); the Android settings list with the bell line and the notifications screen with a line with a lightning sign; a screen with two switches on and a green button below; the iPhone settings list with the line with a person in a circle and the accessibility screen with the line with a loudspeaker; the line with a lightning sign, a switch on and three choices with a tick by the first; an incoming call beside the back of a phone with its light shining (`flash-test.svg`, no mark) |
| `shared/alerts/` | A Google account's security events in a phone's browser (lesson 158), drawn after the account page without its words: the address bar, a list with a warning-triangle line first, one event's page with a laptop sign, grey detail lines, a grey and a blue button. Grey lines stand for names. `alert-check-computer.svg`: the same two pages in two browser windows side by side, for the computer steps |
| `shared/storage/` | Google storage manager (lesson 173), drawn after no one page, one drawing for a phone and one for a computer's browser window (`-phone`, `-computer`): a red storage bar and three suggested groups (bin, mail and file signs), the first marked; a list with tick boxes and the delete button with a bin at the top right, then the window with a ticked box and the blue key that deletes for good; `storage-full.svg` is the group page without marks, for the test. No words |
| `shared/passwords/` | A phone's saved passwords (lesson 153), drawn after no one maker: Settings with its search box, a result line with a key sign, the list of websites (globe signs), a website's screen with the password as dots and an eye sign (Android); the Home screen with a dark app with a key, the app's boxes (iPhone). Grey lines stand for names; the one password shown is made up |
| `shared/reminder/` | A reminder on a phone (lesson 155), drawn after no one app: on Android, a calendar month with a plus at the bottom right, the menu that pops up with a tick line (a task), the task form (title, a clock line with a blue time, a line with two arrows going round) and the repeat choices; on the iPhone, a list of reminders with a blue plus at the bottom left, a new line with a blue "i", the details with date and time switches and a repeat line. Grey lines stand for words |
| `shared/email/` (undo-*) | Undoing a sent Gmail email (lesson 168), drawn after Gmail without its look: the inbox with a dark bar at the bottom and a blue word on the right (phone), the email open again, the computer inbox with a dark box at the bottom left, and the settings with a 30 box and a blue save button. Only the number 30, no words |
| `shared/calls/` | A video call in a messaging app (lesson 35), drawn after no one app: the four signs of a call in one row, numbered 1 to 4 (a video camera, a microphone, two arrows in a circle, a red key with a handset), the video camera sign at the top of a chat and the red key that ends the call, the small picture of yourself before and after the camera is turned |
| `shared/chat/` | A messaging app's group chat (lesson 146), drawn after no one app: the list of chats with a group's line (a sign of two people), the group's name at the top of the chat, the group's info with a round bell button (one layout, enlarged beside the phone) or a line with a bell and a switch (the other), a box with three choices of how long, and a crossed-out bell by the group in the list (the group's line enlarged). Grey lines stand for names |
| `shared/card/` | A bank app's cards (lesson 148), drawn after no one bank: the home screen with a cards sign in the bottom bar, the list of cards, a card's screen with a row of round buttons (a padlock first), the card grey with a padlock once locked and blue again once unlocked, and a red line at the bottom that blocks it for good. Grey lines stand for names and sums |
| `shared/chat/` | A messaging app's group chat (lesson 146), drawn after no one app: the list of chats with a group's line (a sign of two people), the group's name at the top of the chat, the group's info with a round bell button (one layout) or a line with a bell and a switch (the other), a box with three choices of how long, and a crossed-out bell by the group in the list. Grey lines stand for names |
| `shared/update/` | A phone's system update (lesson 48), drawn after no one maker: a phone with a round arrow and a shield with a tick, the two lines that lead to the update on each phone (`update-path-android.svg`, `update-path-iphone.svg`), the update page with its dark install key enlarged, and a message with a warning triangle and a link for the test. Every name is a grey line |
| `shared/bill/` | Paying a bill in a bank's app (lesson 67), drawn after no one bank: a paper bill with its four parts numbered 1 to 4 (who to pay, the account number, the amount, the reference code) and a QR code (`bill-parts.svg`, done away from the screen); the bank app's bottom bar with the payments sign (two arrows) and the blue new-payment key with a plus; the form with its four fields numbered; the summary with its blue key, then a green tick and the receipt key with a document sign. The bank is the sign of a building; every name is a grey line |
| `shared/public-wifi/` | A public Wi-Fi network (lesson 174), drawn after no one phone: the Wi-Fi list with four networks, three with a lock, the one without a lock outlined (`public-list.svg`); the network's sign-in page with a Wi-Fi sign, an empty tick box and a blue button outlined (`public-portal.svg`). Every name is a grey line |
| `shared/pdf/` | Filling in a PDF form on a computer (lesson 132), drawn after no one app: a page with four light blue boxes and the first one typed in (`pdf-fill.svg`); the save key for each computer: two floppy disk signs at the top right of the window, the second with a pencil (`pdf-save-windows.svg`, after Edge's Save as), the menu bar's second item and one line of its menu (`pdf-save-mac.svg`, after Preview's File › Export as PDF), a blue key at the top right with the arrow on its right side outlined (`pdf-save-chromebook.svg`, after the Gallery app); a file window with two documents, the second with blue lines (`pdf-reopen.svg`). Every name is a bar |
| `shared/subtitles/` | Subtitles on a video (lesson 136), drawn after YouTube's help: a phone with the video at the top and the subtitles sign (a rectangle with two Cs drawn as arcs) above the picture (`cc-phone.svg`); a browser with the player and the sign at the bottom right (`cc-computer.svg`); the gear and its menu with one line outlined (`cc-translate.svg`). Every name is a bar |
| `shared/sound/` | The sound on a computer (lesson 137), drawn after Microsoft's, Apple's and Google's help: the speaker sign by the clock on Windows (`sound-windows.svg`), the two-switch sign at the top right of a Mac (`sound-mac.svg`), the time on a Chromebook (`sound-chromebook.svg`), each with the volume slider in its panel; the slider's arrow and the output list with the headphones line (`sound-output.svg`). Every name is a bar |
| `shared/search/` | Searching on a computer (lesson 138), drawn after Microsoft's, Apple's and Google's help: the search box with a word and the list of results under it, inside the Start menu (`search-windows.svg`), in the middle of the screen as Spotlight (`search-mac.svg`), in the launcher at the bottom left (`search-chromebook.svg`), and the same box with a calculator sign on the first result (`search-calculator.svg`). Every name is a bar |
| `shared/virus/` | A fake virus page and closing the browser (lesson 141), drawn after no one scam page: a red full-screen page with a warning triangle and a white box with a phone sign, the number drawn as a bar so no real number shows (`virus-page.svg`); a blank keyboard with the keys of each closing shortcut outlined: Alt and F4 (`close-windows.svg`), Command, drawn as its four-leaf sign, and Q (`close-mac.svg`), Ctrl, Shift and W (`close-chromebook.svg`). Every name is a bar |
| `shared/computer-update/` | Updating a computer (lesson 144), drawn after Microsoft's, Apple's and Google's help: a settings window with a sidebar, the bottom line with a round arrow sign and a blue key at the top right (`update-windows.svg`, after Windows Update), the sidebar line with a gear and the second row with a round arrow sign (`update-mac.svg`, after System Settings › General), the bottom line with a letter i sign and a white key with a blue edge (`update-chromebook.svg`, after About ChromeOS). Every name is a bar |
| `shared/spam/` | Finding an email in Spam (lesson 147), drawn after Gmail's help: two phones, the menu sign and the drawer line with an exclamation sign (`spam-phone.svg`), an open email's three dots and one line of its menu (`notspam-phone.svg`); a mail window with More and the Spam line in the sidebar (`spam-computer.svg`) and an open email with the oval key at the top (`notspam-computer.svg`). Every name is a bar |
| `shared/drive-link/` | Sending a big file with a Drive link (lesson 149), drawn after Google Drive's help: two phones each, the plus key and the upload sign (`drive-upload.svg`), a file's three dots and the menu line with a person sign (`drive-manage.svg`), the padlock line and the globe line of its list (`drive-anyone.svg`), a file's three dots and the menu line with a chain sign (`drive-copy.svg`). Every name is a bar |
| `shared/docs/` | Writing a letter in Google Docs (lesson 151), drawn after Google Docs' help: a browser with a blank page outlined (`docs-open.svg`), the document name at the top left over a page of text (`docs-name.svg`), the first menu word, a line of its menu and a line of the submenu (`docs-pdf.svg`, after File › Download › PDF Document). Every name is a bar |
| `shared/rename/` | Renaming a file on a computer (lesson 164), drawn after no one system: the file window of each system (`rename-windows.svg`, `rename-mac.svg`, `rename-chromebook.svg`, told apart by the window keys) with one file selected and its name box open, the name part selected in blue and the ending after the dot left grey. Every name is a grey line |
| `shared/favourites/` | Favourite contacts (lesson 171), drawn after no one phone: an Android contact page with its empty star outlined, then filled (`fav-star-android.svg`); an iPhone contact card with the blue line at the bottom outlined and the menu that follows, its second line outlined (`fav-add-iphone.svg`); the Phone app with three people in a row at the top, the first outlined (`fav-call-android.svg`), and on iPhone the first tab at the bottom outlined, then the first person (`fav-call-iphone.svg`). Every name is a grey line |
| `shared/fake-captcha/` | A fake "I'm not a robot" check (lesson 167), drawn after no one site: a browser window with a card, a ticked box and three rows of keys (two key pairs with a plus, then the Enter key) outlined (`fake-check.svg`); the same window faded with the cross on its tab outlined (`close-tab.svg`). Every name is a grey line |
| `shared/voicemail/` | Listening to a voicemail (lesson 160), drawn after Google's Phone help: a notification with the two-wheel voicemail sign (`vm-sign.svg`), a phone keypad with the 1 key and its two-wheel sign outlined (`vm-keypad.svg`), a dark call screen with the nine-dot keypad button outlined (`vm-call.svg`). Every name is a bar |
| `shared/sell-scam/` | The fake "receive your money" link (lesson 162), drawn after no one site or courier: two phones, a chat message with a link card, and a red page with a green tick and boxes for card details (`sell-scam.svg`); the back of a card with the bank's phone line outlined (`card-back.svg`). Every name is a bar |
| `shared/scan/` | Scanning a page with the phone (lesson 129), drawn after Apple's and Google's help: Notes with the paperclip and the menu line with a frame sign (`scan-iphone.svg`); Drive's list with the camera button at the bottom right (`scan-android.svg`); a page in a blue frame with the shutter and the blue tick (`scan-done.svg`, and `scan-done-android.svg` with the shutter numbered too); Drive's save window with a name box, two choices and the blue button (`scan-save.svg`). Every name is a bar |
| `shared/scan/` | Scanning a page with the phone (lesson 129), drawn after Apple's and Google's help: Notes with the paperclip and the menu line with a frame sign, enlarged beside the phone (`scan-iphone.svg`); Drive's list with the camera button at the bottom right (`scan-android.svg`); a page in a blue frame with the shutter and the blue tick (`scan-done.svg`, and `scan-done-android.svg` with the shutter numbered too); Drive's save window with a name box, two choices and the blue button, enlarged beside the phone (`scan-save.svg`). Every name is a bar |
| `shared/unsubscribe/` | Unsubscribing from shop emails in Gmail (lesson 190), drawn after Gmail's help: two phones, an open email with the blue underlined key next to the sender's name and the window with its blue key on the right (`unsub-phone.svg`); the same in a mail window on a computer, with the window over the email (`unsub-computer.svg`). Every name is a bar |

Rules for a new drawing (unit tests check the words and the mark; the rest is for the reviewer):
- **No words of ours.** `<text>` holds only numbers, a web address, or a name listed in
  [`capture/picture-words.yaml`](../capture/picture-words.yaml) (products and companies as every
  language writes them; add a name there when a drawing needs it). Everything else that is text on
  the real screen is drawn as grey or dark lines.
- **One app's screen is drawn as it is**: where things sit and what the icons look like, so the
  learner recognises the real screen. Still **no logo, no brand colour, no copied artwork**: the
  name is plain text in the site's font, the icons are plain line signs. A drawing for "any AI app"
  stays generic and names no company.
- **The spot is marked**: a ring around the thing to press, numbers for an order (and the same
  numbers in the step text), a tick or a cross for right and wrong. When the step text names two
  or more controls in bold that the drawing shows, the drawing numbers them (`<text>2</text>`,
  the amber badge of `shared/chatgpt/settings.svg`, next to the thing, never on it) and the text
  writes each number after its name: "**Settings** (2)". `lessons:check` stops a published lesson
  whose drawing labels none of them (rule `label`; a reminder in a draft). The key of a window the drawing
  does not show, a cookie window's (`meta.cookieWindows`), does not count. A drawing of a `read`
  step with nothing to press (an idea, a thing done away from the screen) says so itself,
  `<svg … data-mark="none">`; `lessons:check` gives the hint `mark` for a step drawing that has
  neither. A drawing of a thing done away from any screen (a sheet of paper, a notebook, a label to
  clean) says that too, `<svg … data-screen="none">`: a step to do that shows it is done on paper
  or by hand, so it says `away: none` and gets no come-back card (rule `come-back`,
  [LESSONS.md](LESSONS.md#doing-it-on-the-same-device)). A `do` or `spot` step's drawing always marks something: there `data-mark="none"` is an
  error ([step kinds](LESSONS.md#step-kinds)).
- **A control is drawn as the learner finds it**: the box still ticked, the switch still on, the
  ring on it; how it looks afterwards is the text's job. A number for a choice of two ("yes or
  no (2)") sits by the row of both keys, not on one of them (review round clear-r2).
  `lessons:check` reads the switches of a drawing (rule `switch-state`): a pill about twice as wide
  as it is high, round at its ends, with a round knob inside; the knob in the right half is on. A
  step (to do or to read) that switches something off (`meta.offWords` of its language) beside a drawing whose ringed
  switch is off is an error. Draw switches that way (`toggle()` of the drawings generator) so the
  check can read them.
  The choice of two is not checked by a machine, on purpose: "**Skip** or **Not now**" may be two
  names of one key (the screen shows one of them, so one mark is right) or two keys side by side
  (the mark goes by both); the words are the same, only a person who knows the screen can tell.
  `marked:` ([LESSONS.md](LESSONS.md#2-write)) lists what the marks are on, so the reviewer sees it.
- The site's light palette on its own background (`#e9e8e6`), so it reads the same in the light
  and the dark theme. Amber only for the marks ([DESIGN.md](DESIGN.md)).
- 1200 × 750, SVG, a few KB. Describe it in `alt:` in every language: name the app and the address.
- **A phone screen is small.** Draw the whole phone, so the address at its top stays in sight, frame
  the part that matters and show it again beside the phone, enlarged, with the mark there
  (`shared/chatgpt/phone-*.svg`). Two steps on two screens: two phones with an arrow between them,
  numbered (`phone-camera.svg`).
- When the app moves a button, redraw: a drawing of one app's screen goes stale like a screenshot
  does (`reviewed:` in the lesson, [LESSONS.md](LESSONS.md)).

Lessons 3 to 16, 18 and 21 use only drawings: their capture scripts say "nothing to capture".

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

Our lesson: `cap.lessonUrl()` (its first page), `cap.lessonUrl(3)` (step 3), `cap.lessonUrl('done')`.
A lesson with steps per device has its steps on the device's address: `cap.lessonUrl(4, 'iphone')`
opens step 4 on an iPhone. The number stays the step's place in the lesson, so its picture is still
`4.webp` ([One lesson, several devices](LESSONS.md#one-lesson-several-devices)); without a device,
such a step address only asks "Which device do you have?".
Other pages of the site: `cap.pageUrl()` (home), `cap.pageUrl('lessons')`, `cap.pageUrl('progress')`.
It follows the site's address rule (the default language at `/`, others under `/<lang>/`), so never
write `${cap.lang}/…` by hand.

A mark: `target` (a Playwright locator), `arrow` (`true` or the side it comes from), `badge` (1, 2, 3),
`pad`, `fit` (ring the text only), `ring: false` (number or arrow only). There is no way to write
words. Colours are the design tokens: the amber marker with an ink line, as on the site
([DESIGN.md](DESIGN.md)). One ringed thing per picture where possible. A picture without a mark
is refused (`{ unmarked: true }` for the rare one that only shows a result).

**Another company's page** (see `capture/17-gemini.ts`):

```ts
const page = await cap.page({ browserBar: true });           // room for the bar from the start
await page.goto(`https://example.com/?hl=${encodeURIComponent(cap.lang)}`);
await cap.shot(page, '1', [], {                              // step 1: "type the address"
  thirdParty: { owner: 'Example Inc.', product: 'Example web page' },
  scroll: false,
  browser: { address: 'example.com', mark: true },           // the address shown and ringed
});
await page.locator('[role="textbox"]').click();
await page.keyboard.type(cap.example(3));                    // the example of step 3, from the lesson text
await cap.shot(page, '3', [{ target: page.locator('button[type="submit"]'), arrow: 'top' }], {
  thirdParty: …, scroll: false, browser: { address: 'example.com' },
});
```

- `browser: { address, mark }` puts the screenshot under a plain browser bar that shows the address
  the learner types. `mark: true` rings it; `mark: { badge: 1 }` numbers it.
- `cap.example(n)` is the paragraph of step n that is bold from end to end (the example question
  in a lesson). The script types it and stops: it never sends it.
- `cap.page({ zoom: 1.25 })` shows a page enlarged, as the browser's own zoom does, when its words
  would be too small to read in a picture. Marks keep their size.
- Wrap the steps in `try` and call `cap.placeholder(name, why)` when the page does not open.

Rules a unit test checks (`tests/unit/translation-ready.test.ts`): a script never looks for the
words of one language (`getByText('Next')`, `hasText: 'Kitas'`), never names a language (`hl=lt`,
`media/lt/`), and opens other companies' pages in the language of the run (`cap.lang`).

**A part of the site that is switched off by default** (lesson 2, logging in): the script says
which switches it needs, `export const features = { progressSync: true, emailCodeLogin: true }`.
The runner then builds a second copy of the site with them on (`dist-capture/`) and the script
answers the backend's requests itself (`page.route(`${cap.backend}/**`, …)`): no server, no real
email. Made-up people for such screens: `testPerson(cap.lang)` (`capture/lib/people.ts`).

**A step no script can reach:** point it at a drawing in `public/media/shared/` (draw a new one by
the rules above when none fits). If a real screenshot would be better one day, say
what it must show in `capture/manual/<lesson>.md` ([capture/manual/README.md](../capture/manual/README.md)).
`await cap.placeholder('4', 'why')` is only for a page that did not open this time: it writes a
"picture coming" card, and the lesson cannot be published until a real picture replaces it.
