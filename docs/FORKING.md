# Forking: your own site in your language, live in 10 minutes

Simple Steps is the open-source project. A country site is a fork with its own name, domain and
legal pages (our Lithuanian one is called *Ir aš moku*). You never edit `src/`: everything that is
yours lives in `site.config.yaml`, `locales/<lang>.json` and `content/<lang>/`.

**Example:** Lucía, a developer in Spain, wants the site for beginners in Spanish on her own
domain `pasosfaciles.es`. She keeps English as a second language.

This page is a script too: `npm run fork-test` runs every command block of steps 2 and 3 below
as written (and the optional ones), with Lucía's values, in a clean copy of the repository, and
nothing else. Then it runs her site's checks (lessons, translations, unit tests, a public build,
and in a browser: text twice as big, the smallest phone and the pictures of this website, with
nothing translated yet) and fails if anything of the original deployment (Lithuanian text, our
name, operator, domain) shows up in the Spanish site. It is part of the gate, so these steps are checked on every change.

## The 10 minutes

- [ ] **1. Fork and run** (2 min)
  ```bash
  gh repo fork kndrz/simple-steps --clone && cd simple-steps   # or "Fork" on GitHub, then git clone
  npm ci && npm run dev                 # http://localhost:4321
  ```
  Node version: `.nvmrc`. The checks in step 4 run in a container (Podman or Docker), so you
  don't need to install browsers.

- [ ] **2. Add Spanish** (1 min)
  ```sh fork-step
  npm run new-locale -- es --from en --quotes «» --letters aábcdeéfghiíjklmnñoópqrstuúüvwxyz \
    --position-words "arriba, abajo, izquierda, derecha, superior*, inferior*" \
    --control-words "barra de direcciones, pestaña*, **atrás**" \
    --address-words "barra de direcciones, dirección web, dirección de internet" \
    --type-words "escrib*, introduzc*, puls*, toque, toca" \
    --app-words "sms, mensaje de texto, mensajes de texto, notificaci*" \
    --go-words "abr*, vaya a, ve a, visit*" \
    --same-words "sms"
  ```
  Copies `locales/en.json` → `locales/es.json` and `content/en/` → `content/es/`. Every Spanish
  lesson and page starts as `status: draft`, so nothing untranslated is ever presented as Spanish:
  until Lucía publishes a lesson, learners see the English one with a "not translated yet" note.
  Pictures are copied to `public/media/es/`, and other companies' screenshots (with their
  `.license` files) to `public/third-party/es/`, to start from.
  `--quotes` are Spanish quotation marks, opening then closing, and `--letters` the Spanish
  alphabet in small letters; they go into `locales/es.json` (`meta.quotes`, `meta.letters`), and
  `lessons:check` holds every Spanish lesson to them. The six word flags are the Spanish words the
  lesson checks look for (`meta.positionWords` … `meta.goWords`): where a control is ("arriba"),
  the browser's controls ("pestaña"), the address bar, typing and pressing ("escriba", "pulse"), a
  text message, going to a place ("abra"). Comma-separated, small letters; a `*` ends a stem
  (`pestaña*`: pestaña, pestañas), a word in `**…**` counts only in bold. With English words there
  the checks never match a Spanish sentence, so "Escriba example.org en la barra de direcciones"
  would pass ([TRANSLATING.md](TRANSLATING.md#the-sites-own-words) says what each list is for).
  A word a list shares with the English list is an error too (an English word left in), unless
  `--same-words` names it: "sms" is Spanish as well (`meta.sameWords`).
  Leave any flag out and `lessons:check` fails until you write that value into `locales/es.json`
  yourself.

  Translating comes after the 10 minutes ([below](#after-the-10-minutes-make-it-spanish)); the
  site already works with English text.

- [ ] **3. Set it up** (3 min)
  ```bash
  npm run setup
  ```
  It asks, with sensible defaults, and writes `site.config.yaml`:

  | Question | Lucía answers |
  |---|---|
  | Site name | Pasos Fáciles |
  | Languages, main one first | `es,en` |
  | Domain | `pasosfaciles.es` (or GitHub Pages without a domain: `--github-pages lucia/simple-steps`) |
  | Who runs the site, address, email | Asociación Ejemplo, Calle Mayor 1, 28013 Madrid, hola@pasosfaciles.es |
  | Data protection authority | `ES` → AEPD, from the built-in EU/EEA list (`npm run setup -- --list-authorities`) |
  | Hosting provider | where the files will be served (it sees visitors' IP addresses): its country, whether it is outside the EEA (then the legal safeguard, e.g. "EU-US Data Privacy Framework"), how many days it keeps its logs (its terms say; Lucía's host: 30), its privacy notice. A host that names no period: one sentence per language saying how long, as its terms put it (`--host-log-retention`). `--github-pages` fills in GitHub, Inc. (USA) and its English sentence |

  The same without questions (CI, scripts):
  ```sh fork-step
  npm run setup -- --yes --name "Pasos Fáciles" --domain pasosfaciles.es --langs es,en \
    --operator-name "Asociación Ejemplo" --operator-address "Calle Mayor 1, 28013 Madrid, España" \
    --operator-email hola@pasosfaciles.es --authority ES --host-name "Hosting Ejemplo S.L." --host-country España \
    --host-log-days 30
  ```
  The privacy notice builds its "outside the EEA" and "how long" sentences from these answers, so
  they are true for your host. It never guesses: when the host names no period and a language of
  the site has no sentence for it, a public build stops until you write what its terms say. Until the operator is filled in, `npm run build` (a public build)
  stops; `npm run build:test` (`NOINDEX=true`) makes a hidden test site whose legal pages say
  "test site" instead ([DEPLOY.md](DEPLOY.md#settings-repository--settings--secrets-and-variables--actions)).
  The other languages' names start from the main one (Pasos Fáciles in English too); give one of
  its own with `--name-en "Easy Steps"`. The same goes for your address and the authority's name:
  the English pages show them as written in Spanish unless you add `operator.addressIn` and
  `legal.dataProtectionAuthority.nameIn` by hand (`en: Madrid, Spain`); setup drops upstream's.
  A new site starts with `allowUnverified: false`: the three lessons whose button names nobody has
  read off a real screen yet (`unverified:`) show only their short version until you decide
  ([below](#after-the-10-minutes-make-it-spanish), point 5).
  Editing `site.config.yaml` by hand instead of `npm run setup`? Change every value above, set
  `allowUnverified: false`, and take out `countrySites:` (upstream's country's websites). Upstream's line names upstream's address (`allowUnverified:
  https://…`), so on your address it already counts as false and `lessons:check` says so. Under
  `operator:`, write your own name, address and email (and delete upstream's `addressIn:`) and set `forUrl:` to your `url`: it says
  whose site the details are for, and a public build stops while it still names upstream's address
  (so no site goes live with our name and email on its legal pages).

  At a new address setup never keeps the file's operator or authority on its own (they are
  upstream's, and the legal pages print them): without questions it stops and names the flags
  still missing, and with questions it asks whether the same people run the new site. Moving your
  own site to a new address? Add `--same-operator`.

  No domain yet? Start on GitHub Pages: the same command with `--github-pages` in place of
  `--domain` and the host's flags:
  ```sh fork-option
  npm run setup -- --yes --name "Pasos Fáciles" --github-pages lucia/simple-steps --langs es,en \
    --operator-name "Asociación Ejemplo" --operator-address "Calle Mayor 1, 28013 Madrid, España" \
    --operator-email hola@pasosfaciles.es --authority ES \
    --host-log-retention "GitHub no fija un plazo. Guarda los registros mientras los necesita para su seguridad, sus obligaciones legales y las disputas."
  ```
  The site is then at `https://lucia.github.io/simple-steps/`, and its privacy notice names GitHub,
  Inc. (USA) as the host. GitHub names no period for its logs, only criteria
  ([LEGAL-CHECKLIST.md › Hosting](LEGAL-CHECKLIST.md#hosting-what-is-checked-and-what-is-not)):
  `--host-log-retention` says them in your main language (English is built in). Once you have a
  domain: `npm run setup -- --yes --domain pasosfaciles.es --same-operator` (the other answers
  stay; give the host's flags too if the files move to another host).

  Lithuanian stays in the tree but is not built (`lt` is not in `locales`), and `lessons:check` and
  `i18n:status` skip it with one line. Delete it if you like; the gate holds either way (the fork
  test checks both):
  ```sh fork-option
  rm -rf content/lt locales/lt.json public/media/lt public/third-party/lt
  ```

- [ ] **4. Check** (2 min to start it)
  ```bash
  scripts/in-container.sh npm run gate   # typecheck, tests, lesson checks, build, privacy + accessibility checks, fork test
  # (needs Podman or Docker; CI uses the same image. Without either: npm run gate)
  ```
  It runs on its own for half an hour or more ([README](../README.md#quick-start)); go on with step 5,
  CI runs it again before anything goes live. In your fork the fork test skips itself with one line:
  it runs these steps on upstream's tree, and your `site.config.yaml` (its own address and
  languages) shows that yours has done them. (In upstream's own CI it never skips, whatever the
  config says: `GITHUB_REPOSITORY` there is upstream's.)

- [ ] **5. Go live** (2 min) — push to `main` of your fork:
  1. GitHub → your fork → **Settings → Pages → Source: GitHub Actions** (and **Actions → enable workflows**).
  2. `git add -A && git commit -m "Pasos Fáciles: Spanish site" && git push` (`-A` takes the new
     `content/es/` and `locales/es.json` along; `commit -a` alone would leave them out).
  3. The **Deploy** workflow publishes the site when the gate is green. With your own domain:
     **Settings → Pages → Custom domain** `pasosfaciles.es`, then the DNS record at your registrar
     ([DEPLOY.md](DEPLOY.md#mode-a-public-repository-its-own-github-pages-zero-config)). Other hosts
     (Netlify, Cloudflare Pages, your own server): [DEPLOY.md](DEPLOY.md#other-hosts).

**Live.** The site has Lucía's name, domain, operator and authority, Spanish as the main
language, and English lesson text (marked as such) until the Spanish is published.
Spanish, the default language, is at the root (`pasosfaciles.es/`, `/lessons/`, `/privacy/`);
English is under its ISO code (`pasosfaciles.es/en/`). Change `defaultLocale` later and the old
addresses forward by themselves ([ARCHITECTURE.md](ARCHITECTURE.md#addresses)).

## After the 10 minutes: make it Spanish

This is the real work, and it can go lesson by lesson; every merge goes live.

1. **UI strings:** translate the values in `locales/es.json` ([TRANSLATING.md](TRANSLATING.md)).
2. **Legal pages** (`content/es/pages/`): translate *and* adapt to Spanish law with
   [LEGAL-CHECKLIST.md](LEGAL-CHECKLIST.md), then set `status: published` on each.
3. **Lessons:** translate one, `npm run lessons:check -- --lang es`, set `status: published`
   ([LESSONS.md](LESSONS.md)). Rewrite, don't just translate, the country-specific parts: every
   place a lesson lists under **`country:`** (`npm run lessons:list -- country` prints each lesson, its places
   and what each holds: whose name scammers use, where to report a scam, the website that books doctors'
   visits and the like; the English template says it in general words, and `lessons:check` stops a published translation
   that keeps them word for word, or does not list each under `countryChecked:` once rewritten), the
   examples in lessons 8 to 12 a tradesperson in your country would recognise, the button names
   in lessons 16 to 19 (as the AI apps show them in your language), the cinema website of lesson 26
   (step 3's Open key: English searches Google; give it your biggest cinema chain), and
   `footer.notAffiliated` in `locales/es.json` (the companies your lessons mention). Each lesson's
   [translation-ready checklist](LESSONS.md#translation-ready-checklist) says where country facts sit.
   Lesson 2 (logging in on this website) shows its steps only where logging in is switched on
   (`features.emailCodeLogin`); otherwise your site shows its short version, with nothing to do.
4. **Levels, topics, skills and "Where do I start?"** ([CURRICULUM.md](CURRICULUM.md)), all in
   `content/es/`:
   - `levels.yaml`: the four levels (title, summary, the "you can already …" line, the everyday
     word for someone at that level), the AI ladder and the yes/no questions of "Where do I
     start?". Translate the words and adapt them to your country. A level's questions are things
     someone at that level can already do; keep 5 to 7 in all. Keep the ids: the lessons you get
     from upstream use them, and a unit test expects them.
   - `groups.yaml`: the topics. Translate, rename, reorder, or add one of your own (a new id, the
     same in every language of your site; a lesson joins it with `group: <id>`). A topic without
     lessons is not shown.
   - `skills.yaml`: the name of each skill in `content/skills.yaml`, starting with a verb. A skill
     of your own lessons goes in the lesson that teaches it (`skills:`, docs/LESSONS.md).

   Start each lesson of your own with `npm run new-lesson`: it writes the lesson pattern, See, Do,
   Your own, Test, in lesson 12's shape ([LESSONS.md](LESSONS.md#1-start-npm-run-new-lesson)).
   Your own lessons get a `level:`, `group:`, `teaches:` and `uses:` line
   ([LESSONS.md](LESSONS.md#levels-tracks-and-skills)).
5. **Pictures:** make Spanish ones with `npm run capture -- --lang es` ([CAPTURE.md](CAPTURE.md));
   other companies' screenshots go in `public/third-party/es/` with a `.license` file each.
   The lessons that `npm run lessons:list -- unverified` prints carry `unverified:`: their button names come from help pages,
   nobody signed up to write them. Check them on the real screen in your language and drop the line, or
   set `allowUnverified:` in `site.config.yaml` to your site's url (or `true`) to publish their
   steps with a note (`npm run setup` sets it to `false` for a new site; while it is, they show only
   their short version, and `lessons:check` lists them as hints).
   Lessons 0, 1, 2, 17 and 19 have screenshots. The others show drawings that every language
   shares: nothing to make, only their `alt:` text to translate. `new-locale` puts the English
   screenshots in your folders as stand-ins; `npm run lessons:check` stops a published lesson that
   still has one byte for byte, so keep such a lesson in `status: review` until its pictures are yours.
6. **Your country's own websites:** `countrySites:` in `site.config.yaml` names them, and the
   English lessons open them in place of a general site. `doctorBooking` is the site that books
   doctors' visits (lesson 32: without it, its key opens a search engine and the text says to look
   for your clinic); `publicTv` the public broadcaster's video site (lesson 73); `taxFiling` the tax
   office's site for filing the yearly return (lesson 135). `npm run setup` takes upstream's out for a new site; add yours, with the address
   on its key (`label:`) and the word on its tab (`name:`, about twelve letters).
7. **Progress:** `npm run i18n:status` shows what is still missing, draft or outdated.
8. **Tell us:** open a "New country" issue upstream so we can link to you.

Home offers one lesson above its title, a short link for visitors who came for it: `featured:` in
`site.config.yaml` (the link shows the lesson's title). Upstream has none, because "Start here"
already leads to lesson 5, a first question to AI. Name a lesson, or leave the line out for none.

Your own look, if you want one: the logo is `public/favicon.svg` (the build draws the Home screen
icons from it, and their name is `siteName`; a shared link shows it too, on the page colour, unless
`shareImage` in `site.config.yaml` names a picture of your own), the colours are the role names in
`src/styles/tokens.css` (rules and contrast numbers in [DESIGN.md](DESIGN.md)). The drawings in
`public/media/shared/` (this website's screen, passwords and scams, a generic AI app, a generic
sign-up page, a generic browser, a messaging app on a phone, the screens of ChatGPT, Gemini, Claude
and Copilot) have no words of ours in them, only web addresses and product names, so you can keep
them. Only lesson 0's tab drawings (`public/media/shared/how-to-use/new-tab-*.svg`) carry the logo,
on this lesson's tab: with a logo of your own, copy it there too, or "the lesson's tab, with this
website's icon" points at ours. You teach another AI
app? Draw its screen by [the same rules](CAPTURE.md#drawings-without-words).

### The start question

**"Start here" opens a practice at once.** For a newcomer the big key on home opens step 1 of
`start.first` in `site.config.yaml` (upstream: lesson 23, typing in the box of a drawn messages
app), so a first right answer comes within a minute. It must be a lesson that opens with its Try it
(`practiceFirst: true`) and is published in every language of your site (a Spanish draft shows the
English it was translated from, which counts). Leave the line out and the first such lesson of your
walking order is used; with none, "Start here" opens the question below, or your first lesson. The
build stops with the reason when `start.first` cannot be opened that way.

**"What do you want to do?"** (`/start/`, linked from home) offers the tasks of `start.choices`, at
most four: each its words (a key under `start.choices` in every `locales/<lang>.json`, the task as
your learners would say it) and the lesson it opens, named under it. Change them to what people in
your country come for; a new task needs its words in every locales file:

```yaml
start:
  first: 23-type-text
  choices:
    - { words: device, lesson: 23-type-text }
    - { words: email, lesson: 01-email }
    - { words: forms, lesson: 30-tax-form }    # locales/<lang>.json › start.choices.forms
```

Leave `choices` out for no question page; home then links "Where do I start?" in its place.

### The quick look back

A day, a week and a month after a learner reaches the end of a lesson, one plain link on home, My
progress and the Practise page offers that lesson's questions again ("A 1-minute look back"). The
browser keeps, per lesson, how many were opened and when the last one was; it is never sent, and
switching it off does not erase what a browser already keeps (it goes with "Delete my progress")
([SECURITY-MODEL.md](SECURITY-MODEL.md#what-the-browser-stores-allow-list)), and your privacy
notice says so (switched off, it still says that a browser may keep them from before). Don't want
it? One line in `site.config.yaml`:

```yaml
features:
  lookBack: false    # no link, nothing new written; the Practise page stays
```

## Staying up to date

Pull upstream now and then (`git pull upstream main`; `gh repo fork` added the `upstream` remote,
otherwise `git remote add upstream https://github.com/kndrz/simple-steps.git`), run
`scripts/in-container.sh npm run gate`, and read
[CHANGELOG.md](../CHANGELOG.md) and, for what is not released yet, the files in
[changes/](../changes/README.md) (`npm run changelog` shows them as one list): **Changed** and
**Removed** entries say what a fork must do.
`npm run i18n:status` then shows which of your translations are outdated because the English
lesson changed. Your files (`site.config.yaml`, `content/es/`, `locales/es.json`) rarely conflict
with ours.

Running the backend? Rebuild and restart it after a pull that adds a row to
`src/lib/progress/moves.ts` ([Look after it](#look-after-it)): until then it stores nothing.

After each pull, bring the lessons you have not translated yet along:
```bash
npm run new-locale -- es --update
```
It copies the lessons and pages that are new upstream as drafts, and makes every draft that is
still word for word its first copy again from the English lesson as it is now. A lesson you have
started (still a draft or published) stays as you left it. It lists the keys `locales/en.json` has
and `locales/es.json` lacks: copy them over and translate them (the `changes/` files name them as
"new words to translate"). A draft that has gone stale only gives warnings in `lessons:check`; it
never stops the published English lesson it was copied from.

### Upgrading a fork from before the start question by task

Until December 2026 the start question asked "Do you have an email address?" (`start.noEmail`,
`start.hasEmail` in `site.config.yaml`). A build with those keys stops and says what to do: delete
the two lines (`npm run setup` does it too, and says so), then list the new question's tasks under
`start.choices` ([The start question](#the-start-question)). "Start here" needs nothing: it opens
the first lesson that starts with its practice.

### Upgrading a fork from before levels

A fork from before levels, topics and skills (December 2026) does this once, after
`git pull upstream main`:

1. **The new files.** `content/skills.yaml` comes with the pull. For each of your languages, copy
   `content/en/levels.yaml` and `content/en/skills.yaml` to `content/es/` and translate the words
   (until then the default language's words stand in).
2. **The topics.** The old groups became eight topics. Copy `content/en/groups.yaml` to
   `content/es/groups.yaml` and translate it. Keep any group of your own in it: its lessons keep
   their `group:`.
3. **The lessons:** `npm run migrate -- curriculum`. Upstream lessons get their level, topic and
   skills. Your own get a level for their old one (`beginner` → `everyday`, `intermediate` →
   `confident`, `advanced` stays), `group: start` becomes `internet` (the first group is gone),
   and `teaches: []` is added for you to fill in. It changes nothing else, can run twice, and names
   any topic a `groups.yaml` still lacks.
4. **The check:** `npm run lessons:check`. Errors (a published lesson with one does not build): a
   `level:`, `group:` or skill that no file names; a lesson whose level, AI stage, skills or devices
   differ between two languages; a `levels.yaml` or `groups.yaml` whose ids differ from the default
   language's, or a level that asks another number of "Where do I start?" questions. Hints: a
   skill without a name in a language, a skill used but taught by no lesson, a level without a
   lesson in Stay safe. Then fill in `teaches:` and `uses:` of your own lessons.
5. **The words:** `npm run i18n:status` lists the new keys of `locales/es.json` (`lessons.*`,
   `levels.*`, `where.*`, `platforms.*`, `devices.*`, `card.notStarted`, `card.leftOut`).
6. **The backend, if you run one:** rebuild and restart it together with the site
   (`docker compose -f deploy/docker-compose.yml up -d --build`). It now takes up to 1000 lessons
   per learner, the progress card's QR code names lessons by number (cards printed before still
   restore), and a word code keeps the card's QR text, so the words work for any number of
   lessons. Until the backend is redeployed, the new site cannot make words (the card says so
   plainly, the square code works); words made before still restore.

New pages appear by themselves: `/levels/`, `/lessons/topics/`, `/where/`. The slugs `levels`,
`topics` and `where` are taken: rename a page of yours that uses one.

### Upgrading a fork from before step kinds

Since December 2026 every step says what it asks of the learner (`kind: do`, `read` or `spot`)
and every lesson names its recipe ([LESSONS.md](LESSONS.md#step-kinds)). The old `confirm:` line is
gone: the "I did it" tick follows the kind. Until a fork upgrades, the build stops with
`confirm: is gone … Run npm run migrate -- step-kinds once` and `every step needs kind: …`. Once,
after `git pull upstream main`:

1. **The lessons:** `npm run migrate -- step-kinds`. Every step gets `kind:` right under its `title:`,
   and `confirm:` lines go. Upstream lessons get the kinds chosen by hand for each step, and their
   `recipe:`, in every language (as long as they still have upstream's number of steps). Your own
   lessons get `read` where they had `confirm: false` and `do` everywhere else, and the summary
   lists them. It changes nothing else and can run twice.
2. **Look at your own lessons**, step by step: a step that shows an example to recognise (a fake
   message, a fake app) is `spot`; advice for later is `read`; only what the learner does now is
   `do`. Give each lesson a `recipe:` (how-to, stay-safe, understand or app-tour).
3. **The check:** `npm run lessons:check`. New errors in a published lesson: a `do` step whose
   picture is missing or marks nothing (a drawing with `data-mark="none"` counts as no mark there),
   a `spot` step without a marked picture, a Try it screen on a step that is not `do`, a kind that
   differs between languages. New hints: a long `read` step, a lesson without a `do` step, no recipe,
   steps that do not have the recipe's shape. `npm run lesson:sheet -- <id>` shows a lesson's
   steps with their kinds on one sheet.

### Upgrading a fork from before blob-id stamps

Until 0.1.x a translation's `translatedFrom` named a commit (`rev:`). A rebase rewrites commits, so
those stamps broke. Since December 2026 they name the original's text by git blob id
([TRANSLATING.md](TRANSLATING.md#check)). `i18n:status` still reads `rev:` until 0.3.0, with a hint.
Once, after `git pull upstream main`, in a clone with its whole history:

```bash
npm run migrate -- stamps          # each rev: becomes source: (and practice:) at that commit
npm run i18n:status -- --strict    # nothing became outdated by this
```

A commit it cannot find is named, and that lesson is left as it is: check it against its
original, then `npm run i18n:status -- --mark es/<id>`.

## The rules every fork keeps

The licences let you do almost anything, but please keep the [principles](PRINCIPLES.md): free,
no ads, no tracking, no monetization, no third-party scripts. The gate enforces most of it. Choose
your own name: "Simple Steps" is the project, not a country site.

## Optional: turn on saving progress

Off by default: the site then stores nothing outside the learner's own browser, and the printable progress card still works (its QR code carries the progress itself). Turn it on and learners can also:

- "Save my progress" with a **6-digit code sent by email** (no passwords, no magic links); their ticks and finished lessons then follow them to other devices (device + account are merged; a tick taken away goes away everywhere; the steps only opened stay on each device);
- download their data and delete their account themselves (deleted at once);
- type a short **word code** from the printed card on a device without a camera.

What the server keeps: email, the "I did it" ticks and finished lessons, created/last-used dates. Nothing else: the steps a learner only opened stay on each device (see [ROPA.md](ROPA.md)). The browser keeps a login key in localStorage; no cookies, so no banner.

You need: a small Linux server in the EU with Docker, a second address for the backend with HTTPS (e.g. `api.pasosfaciles.es`), and an EU email sender (SMTP) whose data processing agreement you accept.

### Config

```yaml
features:
  progressSync: true
  emailCodeLogin: true
backend:
  url: https://api.pasosfaciles.es    # no trailing slash
legal:
  emailProvider: { name: Your EU mail sender, country: España }
  inactiveAccountMonths: 24           # idle accounts and word codes are deleted after this
```

The privacy page switches on its account, card and cookie sections, and the CSP allows the backend.

### Emails in your language

`cp -r content/en/emails content/es/emails` (done already if you copied `content/en`) and translate `login-code.txt|html` and `inactive-warning.txt|html`. First line of each `.txt` is `Subject: …`. Keep `{CODE}`, `{CODE_SPACED}`, `{MINUTES}`, `{MONTHS}`, `{DAYS}`; `{{site.name}}` etc. are filled from your config. Also write `content/es/words.txt` (≥ 256 short everyday words in small letters, all different even without accents; any alphabet works, Greek or Cyrillic too) for the word codes.

Lesson 2 (saving your progress) now shows its steps, and its pictures show this site's name: the
login email, "the newest message from Simple Steps". Take them again on your site, for each of
your languages (`npm run capture -- --lesson 02-save-progress --lang es`, [CAPTURE.md](CAPTURE.md)):
the gate fails while a page shows a picture with another site's name or address. (While saving
is off, no page shows them and the build leaves them out.)

### Build the server files

```bash
npm run build:server               # writes server/generated/site.json (emails + retention)
cp deploy/.env.example deploy/.env # then fill it in (never commit it)
```

In `deploy/.env`: `SITE_ORIGIN=https://pasosfaciles.es` (only this site may call the backend), `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_TLS`, `SMTP_FROM`, and two secrets: `CODE_HASH_SECRET` (`openssl rand -hex 32`, login codes are stored as an HMAC) and `PB_ENCRYPTION_KEY` (`openssl rand -hex 16`, encrypts the stored SMTP password; keep a copy off the server, backups need it).

### Try it with a fake mailbox

Set `SMTP_HOST=mailpit` and `SMTP_PORT=1025` in `deploy/.env`, then:

```bash
docker compose -f deploy/docker-compose.yml --profile dev up --build
```

Emails land in mailpit at http://127.0.0.1:8025, nothing goes out. `npm run gate` also runs the full backend browser tests (login, merge, export, delete, limits) without Docker.

### Run it

```bash
docker compose -f deploy/docker-compose.yml up -d --build
```

The container listens on `127.0.0.1:8090` only (512 MB memory, 128 processes at most). Put a reverse proxy with HTTPS in front and pass only what the site uses, e.g. Caddy:

```
api.pasosfaciles.es {
	@site path /api/ss/* /api/health
	handle @site {
		reverse_proxy 127.0.0.1:8090
	}
	respond 404
}
```

or nginx:

```nginx
location ~ ^/api/(ss/|health$) {
    proxy_pass http://127.0.0.1:8090;
    proxy_set_header X-Forwarded-For $remote_addr;   # replace, never append what the visitor sent
    proxy_set_header User-Agent "";                   # optional: the backend then never sees it
}
location / { return 404; }
```

Keep `TRUSTED_PROXY_HEADERS=X-Forwarded-For` so the per-IP limits see real visitors. The proxy must **set** that header to the visitor's address (Caddy does by default; nginx's `$proxy_add_x_forwarded_for` appends what the visitor sent, so visitors could pick their own IP). Per-IP limits count single addresses: someone with a whole IPv6 network can spread over many, which is why the per-email and site-wide limits exist too (PocketBase's limiter cannot group by network).

The backend itself also answers 404 to everything outside `/api/ss/*` and `/api/health` when the request came through a proxy (it carries `X-Forwarded-For`), so a proxy mistake does not open the dashboard.

### Admin dashboard

Usually not needed. When it is: `ssh -L 8090:127.0.0.1:8090 your-server`, then open `http://127.0.0.1:8090/_/`. Requests without proxy headers from the machine itself count as the operator. The first time, PocketBase prints a one-time setup link in `docker compose -f deploy/docker-compose.yml logs pocketbase`: open it through the tunnel and create the admin account there (no password in `.env` or on a command line).

Then build and upload the static site as in step 5.

### Look after it

- **Backups:** the Docker volume `simple-steps_pb_data` (SQLite). Keep them encrypted and in the EU; they contain email addresses. Keep at most 30 days of backups, so a deleted account is gone from them within 30 days (the privacy page and [ROPA.md](ROPA.md) say so).
- **Retention runs by itself** every night at 03:30. By hand: `docker compose -f deploy/docker-compose.yml exec pocketbase /pb/pocketbase simple-steps-purge --dir=/pb/pb_data --hooksDir=/pb/pb_hooks --migrationsDir=/pb/pb_migrations --encryptionEnv=PB_ENCRYPTION_KEY`.
- **Logs** hold only the server's own messages (a mail that failed, a limit reached, a setting missing, one line per start), no requests, no IP or email addresses, no account ids, 7 days (`LOG_MAX_DAYS`). A refused request leaves no row: it used to, and one visitor could fill the disk with them.
- **Upgrades:** change the PocketBase version and checksums in `server/binaries.json` and `server/Dockerfile` together (a test checks they match), run the gate, rebuild. Versions after 0.40.6 are published only at `ganigeorgiev.com/pocketbase/pocketbase`, no longer on GitHub ([SECURITY-MODEL.md](SECURITY-MODEL.md)).
- **With every update of the site that adds a row to `src/lib/progress/moves.ts`** (`changes/` says so, and so does a new file in `server/pb_migrations/`): rebuild and restart the backend too. Until then the site and the backend use another step numbering, so the backend stores nothing (409), and the save page says the site and the server are being updated; the progress stays on each device meanwhile and is saved once both match.
- **Paperwork:** fill [ROPA.md](ROPA.md), keep [BREACH-LOG.md](BREACH-LOG.md), list your email sender and host in `legal.*`.

### Another backend?

Implement `ProgressSyncAdapter` (`src/lib/progress/types.ts`) and return it from `syncAdapter()` in `src/lib/progress/index.ts`. The reference server's API is listed at the top of `server/pb_hooks/lib/app.js`.

Threat model and data held: [SECURITY-MODEL.md](SECURITY-MODEL.md).
