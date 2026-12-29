# Translating

You need a text editor or GitHub's web editor. No programming.

A new language starts with one command (or ask a maintainer to run it):

```bash
npm run new-locale -- es --from en     # copies locales/en.json and content/en/ to es; lessons start as drafts
                                       # any BCP 47 code: pt-BR, es-419 (Latin America), zh-Hant, el, de-CH-1996
npm run i18n:status                    # per language: what is missing, draft or outdated
```

`new-locale` leaves the language's own marks and words empty in `locales/es.json` (`meta.quotes`,
`meta.letters` and six word lists): `lessons:check` fails until you write them
([The site's own words](#the-sites-own-words)), or give them as flags
([FORKING.md](FORKING.md#the-10-minutes), step 2).

Before the lessons go out, give the language a wording round ([WORDING.md](WORDING.md)): copy
[`docs/style/TEMPLATE.md`](style/TEMPLATE.md) to `docs/style/<lang>.md`, fill in its glossary, and let
a fixer and fresh reviewers read every line until one finds nothing.

## Files

| File | What | Notes |
|---|---|---|
| `locales/<lang>.json` | Buttons, menus, short texts | Copy `en.json`. Keep the keys, translate the values. Keep every word in braces as it is (`{n}`, `{total}`, `{title}`, `{name}`, `{level}`, `{device}`, `{address}`, `{site}`, `{icon}` …: the site fills them in), and keep `\u00a0` (a space that does not break the line, so "Step 3" stays together). |
| `content/<lang>/lessons/<id>/index.md` | One lesson | Keep the folder name, `id:`, `order:`, `group:`, `level:`, `ai-stage:`, `teaches:`, `uses:`, `platforms:` and `needs:` (and a step's `only:`), the number and order of the steps and the file names of the pictures. Translate `title`, `summary`, every line under `short:` (the short version, 3 to 5 lines), each step's `title`, `text`, `tip`, `warning`, `alt` (also under a step's `browsers:`, its version for one browser; keep the ids `iphoneOther`, `androidSamsung`). Keep each step's `kind:` (do, read or spot: it decides the "I did it" tick) and the lesson's `recipe:` as they are: they are the same in every language, and `lessons:check` stops a lesson whose kinds differ from the English. Leave `translatedFrom` as it is (`--mark` updates it, see [Check](#check)). `reviewed:` (only some lessons have it) is the day the facts were last checked: set it to the day **you** checked them for your language and country ([Keeping facts fresh](LESSONS.md#keeping-facts-fresh)). `draft: true` means the steps are not written yet: only the short version is shown (not the same as `status: draft`). When the lesson is translated and checked, change `status: draft` to `status: published` (see [LESSONS.md](LESSONS.md)). |
| `content/<lang>/lessons/<id>/practice.yaml` | "Check yourself" (every lesson) and "Try it" (some) | Translate the words; keep every id, `screen:`, `step:`, `do:`, `target:`, `show:`, `icon:`, `right:`, `typos:`, `switch:` and the picture paths. See [Try it and Check yourself](#try-it-and-check-yourself) below. |
| `content/<lang>/groups.yaml` | The topics: the list by topic and the topic on each lesson | Translate `title` and `summary`. Keep the `id` and `icon`. |
| `content/<lang>/levels.yaml` | The levels, the AI ladder and the questions of "Where do I start?" | Translate `title`, `summary`, `canAlready`, `ladder` and the `questions`. Keep every `id`, the order and the number of questions of each level. |
| `content/<lang>/skills.yaml` | The name of each skill (`content/skills.yaml` holds the ids) | Translate the names, starting with a verb. Keep the ids. A skill without a name here shows the default language's. |
| `content/<lang>/pages/*.md` | Privacy, terms, accessibility, imprint | Keep every `{{...}}` placeholder exactly. |
| `public/media/<lang>/` | Your pictures, clips, captions (`.vtt`) | Made by `npm run capture -- --lang <lang>` ([CAPTURE.md](CAPTURE.md)). Captions come from the step text: keep button names in **bold**. |
| `public/third-party/<lang>/` | Other companies' screenshots | Each needs `<file>.license` (owner + source). |

Before you translate a lesson, read its front-matter comments: `# Country:` marks the tips with
facts from one country (rewrite them for yours, don't translate them), `# Translating:` the parts
that must change together. The rules a lesson keeps in every language:
[translation-ready checklist](LESSONS.md#translation-ready-checklist).

A lesson or a step with an `explain:` block (the "Explain it simply" key) has two more things to
translate: see ["Explain it simply"](#explain-it-simply) below.

## Levels, topics, skills and devices

What a learner reads about where a lesson sits comes from four places
([CURRICULUM.md](CURRICULUM.md)):

- **`levels.yaml`**: each level's `title` (short: it is a heading and a link), `summary` (one
  line), `canAlready` ("You can already …"), `ladder` (the everyday word for someone at that level)
  and `questions`, the yes/no questions of "Where do I start?". Write each question so that "yes"
  means "I can already do this", in plain words, with no word a beginner would not know. Then the
  AI ladder under `aiStages`: `title` and `summary`.
- **`groups.yaml`**: each topic's `title` and `summary`.
- **`skills.yaml`**: each skill's name, starting with a verb ("Spot a scam"). It shows under "Good
  to know first" as the reason to read a lesson first.
- **`locales/<lang>.json`**: the words around them (`lessons.*`, `levels.*`, `where.*`), the device
  names (`platforms.<id>.name`, short: "iPhone"; `platforms.<id>.long`, for the device question:
  "iPhone or iPad") and the device screens (`devices.*`).

**Never translate an id:** `id:` in these files, and in a lesson `level:`, `ai-stage:`, `group:`,
`teaches:`, `uses:`, `platforms:` and a step's `only:`. They are the same in every language;
`lessons:check` reports a lesson whose ids differ from the original.

## The site's own words

`locales/<lang>.json` holds every word of the site that is not in a lesson. Most of it is plain
translation; the groups below need a closer look, because they line up with something else or the
lesson checks read them.

**`meta`: the language itself.** The lesson checks hold every lesson of the language to these;
`new-locale` leaves them empty, and `lessons:check` fails until each is written (a list copied
from English is an error too: English words never match a sentence in your language, so the rules
that read them would say nothing). So is one English word left in a list, and a list of one word.
A word your language really shares with the English list ("sms") goes in `sameWords` as well.

| Key | What to write | English | Lithuanian |
|---|---|---|---|
| `quotes` | the two quotation marks, opening then closing | `“”` | `„“` |
| `letters` | the alphabet in small letters, each once | `abc…z` | `aąbcčd…ž` |
| `positionWords` | where a control is on the screen | at the top, top left, on the right … | viršuje, kairėje, viršutin* … |
| `controlWords` | the browser's controls; `**back**` only in bold | address bar, tab, tabs, \*\*back\*\* | adreso eilut\*, skirtuk\*, \*\*atgal\*\* |
| `addressWords` | the address bar and a web address | address bar, web address | adreso eilut\*, interneto adres\* |
| `typeWords` | typing and pressing | type, enter, press, tap, write | įrašyk\*, įvesk\*, paspausk\* … |
| `appWords` | a message from another app | text message, sms, notification\* | sms, pranešim\* |
| `goWords` | going to a place | open, go to, visit | atidaryk\*, eik\*, apsilank\* … |
| `sameWords` | words of the lists above your language shares with English on purpose; may be empty | sms | sms |
| `textBudget` | how many letters a step may show in sight (its text and warning; the tip is folded), a whole number as text; `new-locale` copies the template's | 220 | 240 |
| `textBudgetStrict` | `"true"`: a step over `textBudget` is an error; `"false"`: a hint; `new-locale` sets `"false"` until you have set your own `textBudget` | true | true |
| `patternStrict` | `"true"`: a lesson off [See, Do, Your own, Test](LESSONS.md#see-do-your-own-test) is an error (rule `pattern`); `"false"`: hints; `new-locale` copies the template's | false | false |

The lists are comma-separated, in small letters. A word ending in `*` is a stem (`skirtuk*`:
skirtukas, skirtuke, skirtukų), so one entry covers every ending your language adds, inside a
phrase too (`kod* iš banko`: kodą iš banko, kodu iš banko); a word in
`**…**` counts only when a lesson writes it in bold (the screen word **Back**, not "go back").
Write the forms your lessons use: the polite command ("escriba", "pulse") as well as the plain one.
The rules that read them: `position` and `control` (where a browser's control is), `open` (an
address typed into the lesson's own tab), `come-back` (a text message: the step says `away:`).

`textBudget` is a number, not words: set it from your own language. Languages differ in length
(Lithuanian says in about 30% fewer words what English says, but in about as many letters). Take
the template's (English 220) times how much longer your translated steps are, or count your own
steps' text and warning letters and take the middle one ([LESSONS.md](LESSONS.md#less-to-read)).
`new-locale` sets `textBudgetStrict` to `"false"`, so a step over the budget is a hint while you
translate; once your published steps fit your own number, set it to `"true"` (English and
Lithuanian did on 2026-12-19, after the second clarity round trimmed every step).

**Eleven more lists are optional.** `new-locale` leaves all but `cookieWindows` empty too, and an
empty list keeps its rule silent, so fill them when your lessons are written. It copies
`cookieWindows`: the Open keys name those keys until you translate them; then write the keys as
the windows say them in your language:

| Key | What to write | English | Lithuanian |
|---|---|---|---|
| `computerWords` | what names a computer or what is done on one, so a paragraph that gives a computer's own route reads as one (rule `mark-on`, `unmarked: device`) | computer, mouse, ctrl | kompiuter\*, pele, ctrl … |
| `hardWords` | phrases beginners of your language misread, each with plainer words after `=` | by default = unless you change it, above all = most important … | jungiatės = prisijungiate |
| `avoidWords` | words your style guide (`docs/style/<lang>.md`) replaced, each with the word to write after `=`: a lesson that uses one fails (rule `glossary`); a label in bold is left alone | tap = press, toggle = switch … | atverk\* = atidarykite, ženkliuk\* = piktograma … |
| `cookieWindows` | websites that show a stranger a window about cookies first, each with the key to press there after `=`, as the window says it in your language; a key pressed on the way to it in the same window follows after `+` (the line under the Open key then names it too: `open.cookiesVia`) | google.com = Reject all, gemini.google.com = Reject all + Read more … | google.com = Atmesti viską … |
| `offWords` | what tells to switch something off or untick it | switch off, turn off, untick … | išjunk\*, nuimkite varnel\* … |
| `phoneWords` | what names a phone, so a paragraph that gives a phone's own route reads as one (rule `mark-on`, `unmarked: device`; computer words and the device names count too) | phone, phones … | telefon\* |
| `handWords` | work done by hand, away from any screen, so a step that names it is checked for `away: none` (rule `come-back`); may stay empty, which turns the hint off | pack, packing, packed, stick on, post office, by hand, the lid | supakuok\*, priklijuok\*, pašto skyri\*, ranka, dangtel\* |
| `countryWords` | words that place a text in your country: common first names, towns, dishes, shops, banks, national apps, a surname ending after a leading `*`. No lesson rule reads it: a unit test fails when the English template (content/en, locales/en.json) uses one outside a comment, so an English lesson translated from yours keeps none of them. Leave out a word whose letters without accents spell an English word (bitė = bite). | (stays empty: the template names no country) | jonas, cepelin\*, vilni\*, \*auskas … |
| `secretWords` | what a screen shows that nobody else may see (a password, a PIN, a code, a card or a bank, an app that lets a stranger in): a step to do that names one must say `sensitive: true` or `false` (rule `sensitive`), so "Stuck?" never says to photograph a password or a bank's confirmation for an AI app. Where a word also means something harmless (a map's card, a QR code), write the phrase instead; an entry in capitals counts only in capitals | password\*, PIN\*, card detail\*, code\* from your bank, remote access | slaptažod\*, pin, kortelės duomen\*, kod\* iš banko, nuotolin\* prieig\* |
| `rightWords` | what only says an answer is right, so a Check yourself `why:` that starts with it (then a full stop, comma or exclamation mark) fails: the page already says your `check.right` in front of it (rule `practice`) | right, correct, yes | teisingai, taip |
| `wrongWords` | the same for a wrong answer (the page says `check.wrong`) | no, wrong | ne |

Rule `plain` (a hint): a phrase of `hardWords` anywhere a learner reads, with the plainer words
to write instead. Add a phrase when a reader of your language stumbled on it (review round
clear-r1 found the English ones: a reader for whom English is a second language read "by default"
and "another name" wrong). The Open key to a site of `cookieWindows` names the window's key itself
("A window about cookies? Press **Reject all**"), so the step need not. Whether a site shows the
window depends on the country you serve: read the site signed out, from there, and list only what
you saw.
Rule `switch-state` (an error): a step with a word of `offWords` whose drawing rings a switch draws
that switch on, as the learner finds it ([CAPTURE.md](CAPTURE.md#drawings-without-words)).

**Between the lesson and a website: `open`, `wayBack`, `comeBack`.** A learner reads a step here
and does it on a website in another tab ([LESSONS.md](LESSONS.md#doing-it-on-the-same-device)).

| Key | Where it shows | Keep |
|---|---|---|
| `open.button` | the big key, "Open {address}" | `{address}`: the address on the key, gmail.com |
| `open.opens`, `open.newTab` | "It opens in a new tab." under the short version's key; "(opens in a new tab)" after a link, for screen readers | |
| `wayBack.tab.*` | under the Open key: one way, "Back to this lesson: …" (the key is the way there) | `{icon}` |
| `wayBack.site.short` | first line under the title of each step done in the site's tab: which tab, "Work in the {site} tab." It ends with `wayBack.site.reopen`, a link: "Tab gone? Open {site} again" | `{site}` |
| `wayBack.site.go.*` | on a phone, in that first line after "Work in the {site} tab.": the key to that tab in a few words, "Press {icon} and choose it." (none for a computer: its tabs are in sight). With the short line it keeps to three rows on a 320px phone (`tests/e2e/fold.spec.ts`): shorten both if yours takes more | `{icon}` |
| `wayBack.site.*` | in that step's "Help" fold: both ways, "Switch to the {site} tab: press {icon} and choose it. Come back the same way: choose this lesson." | `{site}`, `{icon}` |
| `wayBack.app.*` | in the "Help" fold of a step that involves another app: "If you opened another app: …" | |
| `wayBack.icon.<device>` | the name of the drawn tabs key, read by screen readers where `{icon}` stands | |
| `wayBack.how.*` | "Show me how to switch tabs": a sheet with lesson 0's drawing and its numbered lines | the numbers |
| `comeBack.*` | the card on the first step that sends the learner out without an Open key | |

Each of `wayBack.tab`, `site` and `app` has a `label` (the words in bold) and the way for `any`
device (no JavaScript), `android`, `iphone` and `computer`. `{site}` is the site's name as its tab
shows it (a lesson's `open: {name: Google}`, else the address), so write the label to take any name
("Switch to the {site} tab:", in Lithuanian „Perjunkite į „{site}“ skirtuką:“). `{icon}` is a small
drawing of the tabs key: put it where the key's name stands in your sentence. The app's label
starts with its condition ("If you opened another app:", „Jei atidarėte kitą programą:“): the
step has already said what to do, and this line is only for the learner who left. Write "this
lesson" as the learner finds it among the tabs: its tab is named by `player.tabTitle` below.

Some phone browsers have a way of their own: `iphoneOther` is Chrome, Firefox or Edge on an iPhone
(the square with a number at the bottom, `{icon}` draws it; never Safari's ⋯ or "All Tabs"), and
`wayBack.how.androidSamsung` is Samsung Internet's "Show me how" (the same square, at the bottom).
Their `wayBack.how.<way>` has a `name` (the heading over it without JavaScript) and no numbers: no
drawing goes with it. The line under the Open key (`wayBack.tab.iphoneOther`) may not be longer
than the device's (`wayBack.tab.iphone`): it is on the first screen of the smallest phones.

**Words that must line up with something else.**

- `wayBack.how.<device>.<n>` ↔ lesson 0's drawings (`public/media/shared/how-to-use/new-tab-<device>.svg`)
  and the text of its step about tabs: line `n` says what the number (n) in the drawing marks, in
  the same order ("Press the square with a number (1)", then "this lesson's tab (2)"). Keep the
  numbers; a drawing that changes changes these lines in every language.
- `email.hint` ↔ `email.copy`: the hint names the Copy key by its words ("Press “Copy”, then paste
  …"), so write the same word in both. `email.copyName` and `email.copiedSay` keep `{address}`.
- `player.tabTitle` is the name of a step's tab, "{site} · {n}/{total} {lesson}": keep the site's
  name and the step number first, so the lesson's tab is found in a list of tabs.
- `home.featured` is the key to the lesson the home page shows first, "Jump straight in: {title}".
- `player.extra.summary` is the key of a step's "Help" fold, "Help: {parts}": `{parts}` is the
  names of what is inside (`player.extra.tabs`, `app`, `tip`, small letters, as words in a
  sentence), joined the language's own way ("tabs and tip", „skirtukai ir patarimas“).
- `player.canNow` heads the end of a lesson, "You can now:", over the names of the skills the
  lesson teaches (`content/<lang>/skills.yaml`): write it so a verb phrase can follow it, as the
  skill names start with a verb. `lessons.tryFirst`, "Try it right away", is the Start key of a
  lesson that opens with its practice (`practiceFirst:`).
- `player.next`, `player.didItNext`, `help.open` and every other key of this website that a lesson
  names in bold: lesson 0 and the steps use the same words ([below](#writing-for-beginners-of-any-age)).
- `platforms.*` are the device names of the device question (`devices.*`) and of a lesson's
  `platforms:`; `levels.*` and `lessons.*` name what `levels.yaml` and `groups.yaml` hold.

**Every group, and where it shows.** `npm run test` fails on a group this table does not name.

| Group | Where |
|---|---|
| `meta` | the language itself (above) |
| `nav`, `footer` | the menu and the foot of every page |
| `home`, `start` | the home page and the start question ("What do you want to do?", its tasks under `start.choices`) |
| `welcome` | "Before you start", the page "Start here" opens: what the site is, why, what one learns, how it works |
| `lessons`, `levels`, `where` | the list of lessons, the levels page and "Where do I start?" |
| `platforms`, `devices` | device names, and the question "Which device?" on a step |
| `player` | a step: its keys, "Step 3 of 8", the tab's name, the lesson's end |
| `open`, `wayBack`, `comeBack` | between the lesson and a website (above) |
| `help`, `explain`, `print` | "Stuck?", "Explain it simply", the printed lesson |
| `practice`, `check` | Try it and Check yourself |
| `prompt`, `example`, `compare` | the box of words to copy for an AI app, the labels of a worked example (a chat, a received message, a phone call) and of the side-by-side cards |
| `practicePage`, `lookBack` | The Practise page (`/practice/`) and the quick look back: "A 1-minute look back: {title}" (the lesson's name goes where `{title}` stands) and the way back from its questions |
| `who`, `progress`, `card`, `restore`, `save` | who is learning, my progress, the progress card, and "Save my progress" (when the site has it) |
| `email` | the Copy key next to an email address in a lesson |
| `capture` | a step whose picture is not made yet |
| `notFound`, `moved` | the page that does not exist, and a page with a new address |

## Numbers and plural forms

A count in a sentence takes the form your language needs for that number. English has two ("1
more time", "3 more times"); Lithuanian three (1 kartą, 2 kartus, 10 kartų); Polish, Czech or
Russian more. So a UI string with a count writes its forms in one value, the plural part of ICU
MessageFormat, and the site picks one by the number with the browser's own `Intl.PluralRules`
(`src/lib/strings.ts` › `formatMessage`, on the pages and in their scripts alike):

```json
"wrong": "This code is not right. You can try {left, plural, one {# more time} other {# more times}}."
```

```json
"wrong": "Kodas neteisingas. Dar galite bandyti {left, plural, one {# kartą} few {# kartus} other {# kartų}}."
```

- Keep the name before `plural` (`left`) as the template has it: it is the number the site puts in.
  `#` in a form is that number; a form may hold other `{slots}`.
- Write every form your language has for whole numbers: the categories `Intl.PluralRules` names for
  it (`one`, `two`, `few`, `many`, `other`; in a browser's console:
  `new Intl.PluralRules('pl').resolvedOptions().pluralCategories`). A form only fractions take (the
  Lithuanian `many`) is not needed. Two forms may have the same words (Lithuanian "iki 2 žmonių"
  and "iki 10 žmonių"): write both anyway. `=0 {…}` matches one number exactly, if you want it.
- Every slot of the template stays in your string, with no new ones: a unit test compares the slots
  and the forms of every language with `locales/en.json`
  (`tests/unit/i18n.test.ts`) and names a form you left out. A language with more forms than
  English (Polish, Russian, Arabic …) starts with that test failing right after
  `npm run new-locale`: the copied English strings have only `one` and `other`. It passes once
  you write your language's forms in each plural string. `other` is always needed, even where only
  fractions take it.
- `#` is the number written your language's way (`Intl.NumberFormat`: "1,000" in English,
  "1 000" in Lithuanian).
- A count that has no plural part in the template is written so that no form is needed: a label
  before the number ("Steps: {n}", "Žingsnių: {n}") or a unit's abbreviation ("About {n} min.").
  Keep it that way in your language, or ask for a plural part in the template.

Amounts, dates and numbers in lessons follow your language: your currency and decimal mark (en
writes "1.99" with no currency, lt "1,99 €"), your order of day and month, your thousands separator
("10,000,000" is "10 000 000" in many languages).

## Writing for beginners of any age

The reader may be 35 or 80, a mechanic, a plumber, a nurse or retired. They are an adult who knows their own trade and has simply not needed a computer yet. Nobody should feel ashamed for being here.

- Adult, direct, respectful. A little dry humour is fine. Never talk down: no "easy", no "don't worry", no "even you can".
- Nothing about age ("for seniors", "grandma", "older people") and no praise for children ("Well done!", "Good job"). No exclamation marks. A test checks this.
- Short sentences. One action per step. Say which button to press, in **bold**, with the exact word on the screen.
  For this website's own buttons that word is in your `locales/<lang>.json` (`player.next`, `player.didItNext`, `help.open` …): lesson 0 must use the same words.
- The short version (`short:`) must be useful on its own: what to do, the exact words to say to AI, the one thing to be careful about. Someone who reads only that should already be able to try.
- Short button texts: two to four words. A phone screen is narrow.
- No jargon. If a word is needed (for example "browser"), explain it once.
- **Words to send to AI** (`prompt:`, the words to copy in "Stuck?") are the learner talking to a
  program: use the informal "you" of your language for the AI (lt "Parašyk…", "Sakyk…"), while the
  lesson speaks to the learner in the polite form. Write them so they fit anyone who sends them:
  no word that shows the speaker's gender ("without a technician", not "by myself" where your
  language marks it on the verb or adjective). A prompt with such a trap carries a `# Translating:`
  comment in the template.
- **Keys on a keyboard** are written as keyboards sold in your country print them (Ctrl is "Strg"
  in German, Shift is "Maj" in French), and one way everywhere: "press Ctrl and V", never "Ctrl+V"
  in one lesson and "hold Ctrl and press V" in another. Name keys as people say them where the
  print is a symbol ("the Windows key"). Lesson 127's steps 1 and 2 and their two drawings show where @ is
  printed: redraw them for your country's keyboards.
- **A site that has an edition per language** (en.wikipedia.org, lt.wikipedia.org) gets your
  edition, in the step's `open:` and in every line that names the key ("Open lt.wikipedia.org").
  The template opens the neutral address (www.wikipedia.org) so a fork starts from no language;
  a unit test stops a source language's edition in it.
- **One spelling and one word per thing.** The English template is British (metres, licence,
  practise); keep one variety of your language too. Name each thing one way in every lesson: the
  screenshot, the box you type in, the site's own key. The per-language style guide and glossary of
  the sitewide wording work hold the chosen words; follow them where they exist for your language.
- **A slot inside a sentence** (`{site}`, `{address}`, `{name}`) is put in unchanged, with no
  ending. Place it where your language needs none: in quotes, after a colon ("Tab: {site}"), or as
  the subject. A word in the next string that points back ("choose it" after "the {site} tab")
  needs the same gender as the word it points at in your language: read the two strings together
  (`wayBack.site.short` and `wayBack.site.go.*` stand on one line).
- Picture descriptions (`alt`) say what the picture shows, not "image of".
- The places listed under **`country:`** in a lesson's front matter hold facts of one country
  (`step 8 tip: where to report a scam`). Rewrite each with the facts of your country (the police
  number, the tax office's phone, free legal advice), checked with official sources, and put the
  source in a comment at the top of the file. Keep it in the same place. Then add the place to
  `countryChecked: [step 8 tip, …]` (next to `translatedFrom`): `npm run lessons:check` stops a
  published translation until every place of its source is there, and one whose country place is
  still word for word its source's. A fact you cannot write yet: put `{{country}}` there (a draft
  shows it; a published lesson may not keep it). A link to a site of one country (a national
  domain, a government site) goes only in such a place.
- Language of shared links: `meta.ogLocale` in `locales/<lang>.json` (`og:locale`, which
  Facebook, Messenger and Viber read). `new-locale` fills in the language's likeliest country
  (`es_ES` for `es`): change the country part if your site is for another one (`es_MX`).
- Quotation marks of your language: set `meta.quotes` in `locales/<lang>.json`, the opening mark
  then the closing one (“” in English, „“ in Lithuanian, «» in Spanish or French). `new-locale`
  leaves it empty, and `npm run lessons:check` fails until you fill it (with the source's marks the
  check would hold your lessons to another language's). It stops a published lesson with a straight
  `"`, a mark of another language, or a quote that is never closed.
- Letters of your language: `meta.letters`, its alphabet in small letters (empty after
  `new-locale` too; `lessons:check` fails until you fill it). A line of the short
  version that keeps an English screen word (`**Settings**`) with none of your letters beyond a to z
  and nothing in brackets gets a hint: write your word next to it, as the steps do
  (`nustatymai (**Settings**)`).
- A button that keeps another language's word on your screen (the app has no menus in your
  language): your words first, the screen word in bold in brackets after them, `nustatymai
  (**Settings**)`, never `**Settings** (nustatymai)`. `lessons:check` stops the second order in a
  published lesson. So the English template never puts words in brackets right after a word in
  bold (a unit test): your copy starts without that order.

## "Explain it simply"

Every lesson (and a few of the steps) has an `explain:` block: an everyday comparison that opens when the
learner presses **Explain it simply** (the key's own words are `explain.open` in your
`locales/<lang>.json`). You translate two things and leave one:

```yaml
explain:
  image: media/shared/explain/own-keys.svg   # leave: one wordless drawing for every language
  alt: Three doors, each with its own key …   # translate: what the drawing shows
  lines:                                      # translate: 2 to 4 short sentences
    - A password is a key. Your email, your bank and every other account are doors.
    - If one key fits every door, a single copy opens them all.
```

- The comparison must work in your language and country. A key and a door do everywhere. If one
  does not (a shop nobody has, a saying that means something else), write the lines so they fit
  the same drawing, or ask upstream for another drawing. Do not point to another picture in one
  language only: `lessons:check` stops that.
- You may use fewer or more lines than the original, between 2 and 4.
- Keep the words of the lesson: if the lesson says "account", the explanation says "account".
- No drawing needs remaking: there are no letters in them, and they turn dark with the dark theme
  by themselves.
- Some explanations have a diagram instead of a drawing (`diagram:` and its `parts`, `left`,
  `right`, `rows` …). Copy that part exactly as it is, like `image:`: it is the picture, the same in
  every language. Translate only `alt` and `lines`.

## Translation-ready checklist

The lessons are written so that you only translate text. Keep it that way (the full list is in
[LESSONS.md](LESSONS.md#translation-ready-checklist); `npm run lessons:check` tells you when a
translation has drifted from the original):

- [ ] Same steps, in the same order. Do not merge, split, add or drop a step, a tip or a warning.
- [ ] Same picture file names (`1.webp`, `2.webp` …); only the folder is yours (`media/<lang>/`,
      `third-party/<lang>/`). Remake the pictures with `npm run capture -- --lang <lang>`: the
      copies `new-locale` left there show the other language's screen, and `lessons:check` stops a
      published lesson that still has one.
- [ ] Button names in **bold** are the words **your** screen shows. Look at the re-made picture, or
      at the app in your language; for this website's own buttons, copy them from `locales/<lang>.json`.
      Copy a phone's or a website's label, never translate it ("Directions" is „Nuorodos“ in Lithuanian
      Google Maps). Sources and the words already checked: [ui-labels.md](ui-labels.md). Can't see the real
      screen? Say so in the lesson's `unverified:`.
- [ ] Never put words into a picture: rings, arrows and numbers only. The words are in your text.
- [ ] Every `explain:` block of the original is in your file, with the same `image:` (or the same
      `diagram:` and parts); its `alt` and `lines` are in your language.
- [ ] Every place under `country:` (a tip, a warning, a line of the short version) holds the fact
      of **your** country (where to report a scam, a phone number), with its source in a comment at
      the top of the file, and is listed under `countryChecked:`. A fact of your country that is
      not in the list yet: add its place. No `{{country}}` left.
- [ ] Examples (a first name, a dish, a word from a letter) may become ones people in your country
      know. Keep them as plain as the original.
- [ ] A lesson with a `practice.yaml` has it in your language too: same ids and tasks, your words,
      your `accept:` answers.

## Try it and Check yourself

Every lesson has a `practice.yaml` next to its `index.md`: two or three questions at the end
("Check yourself"), and in some lessons a look-alike screen to practise on under one step ("Try it").
Everything on the screen is a word in this file, so the screen speaks your language once you
translate it.

```yaml
try:
  step: 6                     # leave
  screen: search              # leave
  words:
    address: search.example   # leave: made-up addresses stay as they are
    placeholder: Search       # translate: the grey word in the box on your screen
    results:
      - id: pots              # leave every id
        ad: Sponsored         # translate: the word search pages in your language put on an ad
        title: Soup pots at half price          # translate
  tasks:
    - do: type                # leave do:, target:, show:, typos:
      target: address
      accept: [soup recipe, recipe for soup]   # rewrite: what people in your language type
      ask: Type **soup recipe**, then press Enter.   # translate, with the same words as accept:
      feedback: { right: …, again: …, hint: … }      # translate
check:
  - question: …               # translate the question, each answer's text and why:
    image: { src: media/shared/search/results-plain.svg, alt: … }   # leave src, translate alt
```

- The words on the screen are what **your** screen says: the button of a search page, the label of
  an ad, the name of a setting. Write them as the step text names them.
- `accept:` is a list of answers that count. Write the ones people of your language type (word
  order, singular and plural). Case, accents, extra spaces and a small typo already do not matter.
- Keep the number and order of tasks, answers and `right: true`. `lessons:check` stops a file
  whose ids or tasks differ from the original. The site shows a question's answers in a mixed
  order, the same in every language, so a learner of any language finds the right one in the same
  place.
- The site's own words around the screen ("Show me a hint", "Task 1 of 3", "Right.") are in
  `locales/<lang>.json` › `practice` and `check`.

## Placeholders

In content files you can use values from `site.config.yaml`:
`{{site.name}}`, `{{site.domain}}`, `{{site.url}}`, `{{site.home}}` (this language's home page, ending in `/`), `{{operator.name}}`, `{{operator.email}}`, `{{operator.address}}`, `{{legal.lastUpdated}}`, `{{legal.dataProtectionAuthority.name}}` …
and blocks: `{{#if features.progressSync}} … {{else}} … {{/if}}`. A typo stops the build with the file name.

## Check

```bash
npm run i18n:status              # missing UI keys, lessons missing / draft / outdated / untracked
npm run i18n:status -- --strict --history origin/main  # what CI also checks on a pull request: a squash merge drops the versions a branch had in between, so run --mark last
npm run i18n:status -- --strict  # the gate: every published translation has translatedFrom, every stamp names a real version of its original, the template is up to date
npm run lessons:check -- --lang es   # pictures, captions, links, TODOs left, long sentences
npm run test                     # missing/extra keys, schema, placeholders
npm run dev                      # look at it (drafts too): http://localhost:4321/<lang>/ (the default language: /)
```

Untranslated and draft lessons show the default language with a "not translated yet" note, so you can publish lesson by lesson.

Every translated lesson keeps a stamp of what it was translated from (`new-locale` and `--mark`
write it, never type it by hand):

```yaml
translatedFrom: {lang: en, source: "4b50b73d8057", practice: "39e656f52124"}
```

`lang` is the original's language; `source` is the original `index.md` as it was then, by its git
blob id, and `practice` its `practice.yaml` (only a lesson with one has it). A blob id is the
address of a file's content, not of a commit: rebasing your branch, squashing it or GitHub's
"Rebase and merge" never makes it wrong.

When the original changes later, `i18n:status` marks your translation **outdated**. Only its words
count: a new status, comment, id, tag or picture path does not. It also says how to see what
changed: `git diff 4b50b73d8057 HEAD:content/en/lessons/01-email/index.md`. Update your
translation, then `npm run i18n:status -- --mark es/01-email`: the stamp now names the original
as it is (the original's change need not be committed first; commit both together).

The gate (`i18n:status -- --strict`) fails on:

- a published lesson of a language other than the site's default one without `translatedFrom`;
- a stamp that names no version of the original in this branch's history (typed by hand, copied
  from another repository, or a text that was never committed): check the translation, then `--mark`;
- a stamp it cannot check because the history is not here (a shallow clone, `git clone --depth 1`):
  `git fetch --unshallow` (CI checks out the whole history), or `--allow-shallow` to let it pass.
  Most stamps need no history at all: they name the original as it is now;
- in the template language (below): a published lesson that is outdated, or an old stamp.

**The old stamp** (until 0.1.x) was a commit: `translatedFrom: {lang: en, rev: 1a2b3c4}`. A rebase
rewrites commits, so those broke. `i18n:status` still reads them, with a hint, until 0.3.0, which
drops `rev:`. Convert them once with `npm run migrate -- stamps` (in a clone with its history: it
looks up each commit).

The template language (`templateLocale` in `site.config.yaml`, English upstream) is what forks copy,
so the gate holds it to more: a published lesson of it may not be outdated. Change a Lithuanian
lesson upstream and the English one changes in the same pull request (a fact of one country stays in
general words in English), then `--mark en/<id>`. A fork's own translations stay a to-do list.
