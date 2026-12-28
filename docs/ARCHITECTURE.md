# Architecture

Simple Steps is a **static site**: at build time Astro turns one config file and plain-text
content into HTML, CSS and a little JavaScript. There is no server code unless a deployment turns
on the optional progress backend. This page is the map; the rules behind it are in
[PRINCIPLES.md](PRINCIPLES.md), the look in [DESIGN.md](DESIGN.md), how the lessons fit together
(levels, topics, skills, devices) in [CURRICULUM.md](CURRICULUM.md).

## The pipeline

```mermaid
flowchart LR
  subgraph Inputs["What a fork edits"]
    C[site.config.yaml<br/>name, domain, languages,<br/>operator, features]
    L[locales/&lt;lang&gt;.json<br/>buttons and menus]
    K[content/&lt;lang&gt;/<br/>lessons/&lt;id&gt;/index.md, pages/*.md<br/>levels.yaml, groups.yaml, skills.yaml]
    M[public/media/&lt;lang&gt;/&lt;id&gt;/<br/>pictures, clips, captions]
  end
  subgraph Checks["Validation"]
    S[schema<br/>src/lib/config.ts<br/>src/lib/schema.ts]
    R[lesson and curriculum rules<br/>src/lib/lesson-check.ts<br/>src/lib/curriculum.ts]
  end
  subgraph Build["astro build"]
    F[filter: published only<br/>fallback per language]
    T[placeholders + links<br/>src/lib/template.ts]
    O[walking order, good to know first,<br/>steps per device<br/>curriculum.ts, progress/devices.ts]
    P[pages: src/pages/]
  end
  C --> S
  K --> S
  S --> R
  L --> P
  R -->|errors stop the build| F
  F --> T --> O --> P
  M --> D
  P --> D[(dist/<br/>static HTML, CSS, JS)]
  D --> H[any static host<br/>GitHub Pages, Netlify,<br/>Cloudflare, nginx]
  D -. "optional (features.progressSync)" .-> B[(PocketBase backend<br/>email + ticks + finished lessons)]
```

Around it: `npm run gate` on every pull request (typecheck, lint, unit tests, doc links, media
budget, `lessons:check`, build, `check-dist`, browser checks with axe, steps per device
(`devices-e2e`), fork test, backend tests), and the Deploy workflow on `main`
([DEPLOY.md](DEPLOY.md)). Both run inside one pinned container image (`Containerfile`, through
`scripts/in-container.sh`), the same image contributors and `.devcontainer/` use.

## Repository layout

The root keeps only what tools look for there; everything else sits in a folder.

```text
.github/        CI, templates, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY
.devcontainer/  the pinned image for Codespaces and editors
capture/        makes lesson pictures and clips from the real pages
content/        lessons, levels, topics and legal pages, one folder per language
deploy/         Docker Compose for the optional progress backend
docs/           guides (this one, DESIGN, GOVERNANCE, CREDITS, licences), decisions, reviews
LICENSES/       full licence texts (REUSE)
locales/        UI strings, one JSON per language
public/         pictures, clips and other files served as they are
scripts/        command-line tools (setup, checks, fork test, deploy)
server/         the optional PocketBase backend
src/            the site: pages, components, styles, lib
tests/          unit, browser and backend tests; config/ holds the Playwright and Vitest configs
site.config.yaml  the one file a fork edits first
```

## Folder map

| Path | What | Who edits it |
|---|---|---|
| `site.config.yaml` | The one deployment file. Checked by `src/lib/config.ts` | a fork (`npm run setup`) |
| `locales/<lang>.json` | UI strings; `en.json` is the template, every locale has the same keys | translators |
| `content/<lang>/lessons/<id>/index.md` | One lesson: front matter (level, topic, skills, devices, steps) + optional intro | authors, translators |
| `content/<lang>/lessons/<id>/practice.yaml` | Optional: a "Try it" screen on one step and "Check yourself" questions ([LESSONS.md](LESSONS.md#try-it-and-check-yourself)) | authors, translators |
| `content/<lang>/levels.yaml`, `groups.yaml`, `skills.yaml` | The levels with the AI ladder and the questions of "Where do I start?", the topics, the skill names ([CURRICULUM.md](CURRICULUM.md)) | authors, translators |
| `content/skills.yaml` | The skill ids every language shares | authors |
| `content/<lang>/pages/<slug>.md` | Privacy, terms, accessibility, imprint, with `{{placeholders}}` | a fork (legal) |
| `public/media/<lang>/<id>/` | A lesson's own pictures, clips, captions (`media/shared/` for drawings every language shares) | authors (`npm run capture`) |
| `public/third-party/<lang>/<id>/` | Other companies' screenshots, each with a `.license` | authors |
| `public/_headers` | HTTP headers for hosts that read it | rarely |
| `src/lib/` | Config, schema, content loading, lesson and curriculum rules, i18n, URLs, templates, progress store | developers |
| `src/pages/` | Routes ([Pages](#pages)); `[legacy]/[...rest]` forwards old addresses | developers |
| `src/components/`, `src/layouts/`, `src/styles/` | The look ([DESIGN.md](DESIGN.md)) | developers |
| `src/scripts/` | Small browser scripts (progress, tick, zoom, video, help, "Explain it simply", "Try it", the device a learner was on, the lessons list's search box). Everything works without them | developers |
| `scripts/` | Command-line tools: [the list](#command-line-tools-scripts) | developers |
| `capture/` | Makes lesson pictures and clips from the real pages ([CAPTURE.md](CAPTURE.md)) | authors |
| `server/`, `deploy/` | The optional progress backend: PocketBase hooks and migrations, its image, and the Docker Compose file + `.env.example` to run it ([FORKING.md](FORKING.md#optional-turn-on-saving-progress)) | operators who turn saving on |
| `tests/unit/`, `tests/e2e/`, `tests/config/` | Vitest; Playwright + axe on the built site; the configs of both, and the browser tests' measured times (`browser-times.json`) | developers |
| `tests/e2e-devices/`, `tests/fixtures/devices/`, `tests/fixtures/practice/` | Browser tests for steps per device and for the "Try it" screens no real lesson uses yet, on test lessons that only a scratch copy gets (`npm run devices-e2e`) | developers |
| `tests/e2e-sync/` | Browser tests with the backend on (`npm run sync-e2e`) | developers |
| `.github/` | CI (gate → deploy), Dependabot, issue and PR templates, [CONTRIBUTING](../.github/CONTRIBUTING.md), code of conduct, security policy | maintainers |
| `Containerfile`, `.devcontainer/`, `scripts/in-container.sh` | The pinned image every build and check runs in (local, CI, Codespaces) | maintainers |
| `docs/` | This and the other guides; `decisions/` for recorded choices; `review/` for audits | everyone |

### Command-line tools (`scripts/`)

Every file and folder of `scripts/`, with the npm script that runs it. A unit test
(`tests/unit/architecture.test.ts`) fails when one is missing here.

| File | Run with | What it does |
|---|---|---|
| `setup.ts` | `npm run setup` | Writes `site.config.yaml` for a site: name, address, languages, operator, authority ([FORKING.md](FORKING.md)) |
| `new-locale.ts` | `npm run new-locale -- es --from en` | Copies a language: UI strings, content (lessons and pages as drafts that remember their source), media |
| `new-lesson.ts` | `npm run new-lesson` | Starts a lesson as a draft in the lesson pattern, See, Do, Your own, Test ([LESSONS.md](LESSONS.md#1-start-npm-run-new-lesson)) |
| `lessons-check.ts` | `npm run lessons:check` | The lesson rules, errors and hints ([LESSONS.md](LESSONS.md#3-check-npm-run-lessonscheck)) |
| `lessons-list.ts` | `npm run lessons:list -- unverified` | The lessons of a language that carry `unverified:` (with its note) or `country:` places (each place and what it holds), read from the lessons, so docs/FORKING.md keeps no list that every lesson pull request edits; `--lang` for another language than English |
| `lessons-orders.ts` | `npm run lessons:orders` | Each lesson's `order:` here and in every open pull request (GitHub CLI): two lessons on one number in a language fail the content test once both are merged, though each pull request passes alone. Names each clash with the nearest free numbers; `--list` prints every order. Run before auto-merge of a lesson pull request |
| `i18n-status.ts` | `npm run i18n:status` | What is translated, missing or outdated per language ([TRANSLATING.md](TRANSLATING.md)); `--strict` (in the gate) fails on a published translation without `translatedFrom`, on a stamp that names no version of its source or cannot be checked (no whole git history; `--allow-shallow`), and on an outdated lesson of the template language. Stamps are git blob ids of the source's files (`scripts/lib/lessons.ts`), so a rebase never breaks them |
| `step-moves-order.ts` | `npm run step-moves:order -- --base HEAD^1` | On a pull request (CI): main's step moves (`src/lib/progress/moves.ts`) come first in the merged list, each unchanged; the unit test `step-moves-shipped.test.ts` can only compare them with its own list |
| `step-moves-needed.ts` | `npm run step-moves:needed -- --base HEAD^1` | On a pull request (CI): a lesson live on main whose steps changed places (one came in, went out or moved, or turned into a task or stopped being one), or that got a new task at its end, has new step moves that put each step where it is now and, where a number moves, a server migration that moves the server's ticks the same way (run on an in-memory copy of the progress table, `node:sqlite`) ([LESSONS.md](LESSONS.md#changing-a-published-lesson)); no live lesson is gone unless a new `changes/` file says it was removed, and `siteId`, the name learners' progress is saved under, stays |
| `changelog.ts` | `npm run changelog` | The changelog pieces in `changes/` ([changes/README.md](../changes/README.md)): checks them and shows Unreleased as it will read; `-- --release <x.y.z>` gathers them into `CHANGELOG.md` and deletes them |
| `migrate.ts`, `migrations/` | `npm run migrate -- <name>` | One-time upgrades for forks and branches from before a change of the content model |
| `lesson-sheet.mjs` | `npm run lesson:sheet -- <id>` | One lesson on one sheet (phone, light and dark), plus its review pack |
| `wording-prompt.md` | (read by hand) | The prompt for a wording round's fixer and reviewer ([WORDING.md](WORDING.md)) |
| `lesson-review-prompt.md` | (copied by `lesson:sheet`) | The prompt for an AI reader of the rubric, layer B of the checks |
| `steps-overview.mjs` | `node scripts/steps-overview.mjs` | Every step picture on one sheet, for reviewers |
| `screenshots.mjs` | `npm run shots` | The pictures in `docs/screenshots/` |
| `ux-walk.mjs` | `npm run ux:walk` | A new learner walks several lessons in a row on phones and a laptop; flags what single-page checks miss ([ux-audit-checklist.md](ux-audit-checklist.md)) |
| `picture-marks.mjs` | `npm run marks` | Finds the marks on step pictures for the phone's bigger window around them: `capture/picture-marks.json` ([CAPTURE.md](CAPTURE.md#run)) |
| `check-dist.mjs` | `npm run check:dist` | The built site: no outside requests, CSP, no leaks, every email address with its Copy key, every sprite icon with its symbol, drawings that are only drawings and no file of an unknown kind, no lookbehind in a script (old iPhones drop the file), sitemap and robots |
| `check-media.mjs` | `npm run check:media` | The size budget of pictures and clips |
| `check-doc-links.mjs` | `npm run check:docs` | Relative links and anchors in every Markdown file; full addresses only in the pull request and issue templates |
| `python-tool.mjs`, `python/` | `npm run check:licenses`, `npm run check:workflows` | The gate's two Python tools, installed in the image from `python/requirements.txt` (versions and hashes pinned): `reuse lint` (every file licensed, `REUSE.toml`) and `zizmor` (the workflows' security). On a bare machine without them they say they skipped |
| `fork-test.mjs` | `npm run fork-test` | The fork test: runs the command blocks of [FORKING.md](FORKING.md) word for word in a fresh copy, then the fork's checks and builds (with and without Lithuanian, at a domain and under a path) and four browser tests of its untranslated screens (text twice as big, the smallest phone, lesson 0's pictures checked against the pages in the language they show, and no picture with another site's name) |
| `devices-e2e.mjs` | `npm run devices-e2e` | Browser tests of steps per device and of Try it screens, on test lessons |
| `sync-e2e.mjs` | `npm run sync-e2e` | Browser tests with the backend on (PocketBase and a fake mail server) |
| `build-server.mjs` | `npm run build:server` | `server/generated/site.json`: the emails and texts of the backend, per language |
| `prepare-pages.mjs` | (the Deploy workflow) | Turns `dist/` into what a static host serves |
| `deploy-pages.sh` | `scripts/deploy-pages.sh` | A deploy by hand to a separate Pages repository ([DEPLOY.md](DEPLOY.md)) |
| `in-container.sh` | `npm run gate:container` | Runs a command in the pinned image (the reference gate) |
| `container-link-deps.sh` | (the image's entrypoint) | Links the image's dependencies into the mounted checkout |
| `gate.sh` | `scripts/gate.sh` | The gate on the bare machine, from a clean `npm ci` |
| `gate-scope.sh` | CI only (the scope job of `ci.yml`) | Which lessons a run walks page by page: a pull request of lessons' own files walks only theirs, in nine browser jobs (`GATE_LESSONS`, `tests/e2e/helpers.ts` › `inScope`); anything else walks every lesson, in seventeen |
| `browser-part.ts` | `npm run a11y:part -- <part> <of>` (each browser job of `ci.yml`) | One part of the browser tests, cut by time: each test weighs what it took when last measured (`tests/config/browser-times.json`; `-- --times <report.json>` measures again), and the parts end at about the same time. Playwright starts a part's tests in one queue (laptop before phone, files by name), so each project gets parts of its own and the cut weighs when each test would start; runs the part with Playwright's `--test-list` |
| `lib/` | (imported) | Shared helpers: lesson files and git, config, emails, media budget, doc links, dist scans, free ports, `--help` of every tool (`cli.ts`), the command blocks of FORKING.md (`fork-steps.mjs`) |
| `data/` | (read by `setup`) | The data protection authorities of the EU and EEA |
| `templates/` | (read by `new-lesson`) | The lesson in the pattern (lesson 12's shape), its extra step and its Test (`practice.yaml`) |

## Key modules

- **`src/lib/config.ts`** reads `site.config.yaml` (or `$SITE_CONFIG`) and validates it with Zod.
  Nothing else in `src/` knows a site name, domain, operator or language.
- **`src/lib/schema.ts`** is the content model: lesson (id, status, level, AI stage, topic, skills
  taught and used, devices, translatedFrom, reviewed, needs, steps with
  kind/image/video/tip/warning/only; the lesson's recipe), page, and the levels, topics and skills files.
  `src/content.config.ts` loads them as collections.
- **`src/lib/content.ts`** gives pages their lessons and pages per language: leaves out what is not
  `published` (unless `npm run dev` / `SHOW_DRAFTS=true`), falls back to the default language and
  then to other published languages (marked, with the right `lang`), runs the lesson rules on every
  published lesson once per build, fills placeholders and resolves `lesson:`/`page:` links.
  **`src/lib/lesson-versions.ts`** (pure) decides which language version is shown and when only the
  short version: a lesson in `review` that no language has published, or one whose `needs:` switch is off.
- **`src/lib/lesson-check.ts`** holds the publishing rules (pure functions), shared by the build and
  `npm run lessons:check`. **`scripts/lib/lessons.ts`** holds the file layout and git helpers for
  the tools.
- **`src/lib/curriculum.ts`** (pure, no Astro) holds levels, topics and skills: the lesson that
  teaches a skill first (`teacherOf`), "Good to know first" (`learnFirst`), a level's suggested
  order (`suggestedOrder`), the walking order of the whole site (`levelPath`), the questions of
  "Where do I start?" (`whereWalk`) and the checks the build and `lessons:check` share
  (`curriculumIssues`). [CURRICULUM.md](CURRICULUM.md) explains the model.
- **`src/lib/start.ts`** (pure) is how a newcomer starts: the lesson whose practice "Start here"
  opens at step 1 (`firstTry`: `start.first`, else the first lesson of the walking order that opens
  with its practice) and the tasks of the start question (`startChoices`), each checked at build
  time with the reason when it cannot be.
- **`src/lib/progress/devices.ts`** (pure) holds steps per device: each device's step list
  (`deviceSteps`, `variantsOf`), which device a learner is on (`deviceFor`: the address, else the
  steps already seen) and what they see counted over that list (`viewFor`: "Step 4 of 5", where to
  continue, finished). Pages hand the lists to the browser scripts as `data-variants`.
  **`src/lib/progress/my-device.ts`** keeps the device a learner pressed on "Which device do you
  have?" (one phone, one computer, in localStorage); **`src/scripts/my-device.ts`** sends a page that
  would ask again straight to that device's page (decision 011).
- **`src/lib/practice.ts`** is the model of `practice.yaml`: the look-alike screens (browser,
  search, app-store, phone-home, settings, messages) with their parts, fields and states, the tasks
  (press or hold, type, choose) and the "Check yourself" questions, whose answers it mixes by the
  lesson's id and the question's number (`answerOrder`, the same in every language). **`src/lib/practice-match.ts`** (pure) judges a
  typed answer: case, accents, spaces and small typos do not matter, except in a web address, which
  counts only as the very same host name and path (punycode: chátgpt.com is not chatgpt.com, nor is www.chatgpt.com).
  **`src/lib/practice-run.ts`** (pure) is the order a practice asks its tasks in: each once, then
  the ones missed on their first go once more, in the order missed, as their `variant:` when they
  have one. `src/components/TryIt.astro`
  and `src/components/practice/` build the screen with every state and every answer in the page (a
  variant that changes the screen's words, `variantTry`, on a screen of its own);
  **`src/scripts/try-it.ts`** only shows and hides them (no HTML from strings, nothing stored).
- **`src/lib/i18n.ts`** looks up UI strings with fallback; **`src/lib/template.ts`** is the tiny
  `{{placeholder}}` / `{{#if}}` language (an unknown placeholder fails the build).
- **`src/lib/locale-path.ts`** is the one rule for addresses (see *Addresses* below);
  **`src/lib/urls.ts`** (`localeHref(lang, …)`) builds every page link with it and the base path.
- **`src/lib/paths.ts`** lists every static page to build: per language, lesson, device, level and
  question of "Where do I start?".
- **`src/lib/progress/`** keeps progress in `localStorage` under `<siteId>:`; `card.ts` writes and
  reads the printed card's QR code; `ProgressSyncAdapter` is the seam for the optional backend.
  - Every change reads the storage again and applies only itself (`local.ts`): an old tab never
    writes an old copy back. Deleting progress, removing a learner or picking another one changes
    the device's `generation`, and a tab that saw an older one reloads instead of writing.
  - One definition of done (`state.ts` › `lessonView`): finished = the end reached with every task
    ("I did it" step) of the learner's device ticked. Lesson lists, cover, home, My progress, the
    printed card (v3 and v4 keep the ticks) and sync all use it. A finished lesson stays finished when
    we change it ([decision 012](decisions/DECISIONS.md#012-a-finished-lesson-stays-finished)): the
    device notes the steps that came in after its end (`added`, from the step moves below) and does not
    ask for them; the lists say "Updated" until they were opened.
  - Sync sends the ticks (with the time each changed, a tick taken away too) and the lessons
    finished by that rule, never the steps only seen nor the end of a lesson with a task skipped
    (`merge.ts` › `syncPayload`, with the site's lessons from `site-settings`); a finished lesson
    that comes back with a task of today not ticked was finished before that task came in
    (`fromAccount`); the later change of each tick wins on both sides (`mergeProgress`,
    `server/pb_hooks/lib/core.js` › `planMerge`, one test table). A word code keeps the same of
    the card (`card.ts` › `forServer`, the server's `cardWithoutVisits`).
  - A tab keeps a ticket in `sessionStorage` (the generation it last saw and the learner it works
    for). A tab whose generation is not what is stored now (it loaded again by itself, or came back
    after a browser restart) writes nothing by itself until the learner presses something
    (`local.ts` › held). Each tab keeps its learner: one picked in another tab never takes over an
    open tab (`local.ts` › learnerOf); a new tab starts with the learner picked last.
  - The server keeps a lesson finished only while no tick of it is taken away (`planMerge`): a tick
    taken away marks the lesson's end `undone`, the site's next end makes it hold again.
  - The quick look back (`look-back.ts`, pure): `dueLookBack` picks the one lesson whose questions
    to offer (1, 7 and 30 days, fixed); the store keeps `lookBack: { count, at }` per lesson on the
    device only (never in `syncPayload` or on a card). The pages hand it the lessons with questions
    (`src/lib/practice-page.ts`, `src/components/LookBack.astro`, `src/scripts/look-back.ts`).
  - Steps are saved by number, so a step inserted into (or removed from) a live lesson needs a row
    in **`moves.ts`**: the device store renumbers its saved steps (seen, ticks and their times)
    once per row and notes the row's id (a new device notes them all); in a lesson already
    finished it also notes what the row brought in (`added`; `noteAdded` does it once for the
    lessons rewritten before devices noted it). A printed card names its revision (how many rows
    it follows, `v4~m8~…`) and restoring it applies the rows that came after it, so a card printed
    today keeps meaning the same tasks; its "f=" list ticks only the tasks the lesson had then
    (`card.ts` › `tasksThen`), a lesson in the list and written out as well keeps its own ticks,
    and a v3 card keeps what both of its possible histories agree on. A step that becomes a task
    gets a row that takes it out and back in; a task's new version for other devices gets the old
    tick copied (`copied`). The server doesn't know the rows; see `moves.ts` for what such a row
    also needs there.

## Addresses

The default language (`defaultLocale` in `site.config.yaml`) lives at the root, every other
language under its language code, all under `basePath`. A code is a BCP 47 tag written the
standard way: `es`, `pt-BR`, `es-419`, `zh-Hant` (`src/lib/locale-code.ts`, the one rule the
config, the folders, the lesson stamps and every tool use):

| Page | Default language (`lt`) | Other language (`en`) |
|---|---|---|
| Home | `/` | `/en/` |
| Lessons list | `/lessons/` | `/en/lessons/` |
| Step 3 of a lesson | `/lessons/01-email/3/` | `/en/lessons/01-email/3/` |
| Step 4 of a lesson on an iPhone | `/lessons/<id>/iphone/4/` | `/en/lessons/<id>/iphone/4/` |
| A level | `/levels/everyday/` | `/en/levels/everyday/` |
| A page | `/privacy/` | `/en/privacy/` |

- Routes live in `src/pages/[...lang]/`: the default language has no segment, so its `lang`
  param is `undefined` (`langParam()` / `langOf()` in `src/lib/urls.ts`).
- Every link, the language switch, `canonical` and `hreflang` (+ `x-default` = the default
  language), the QR code on the progress card and the capture/screenshot tools use
  `src/lib/locale-path.ts`. Never write `/${lang}/` by hand.
- **Old addresses** with the default language in them (`/lt/lessons/…`, from before 2026-12-13)
  still work: `src/pages/[legacy]/[...rest].astro` builds a forwarding page for every page of the
  default language (meta refresh + `rel=canonical` + `noindex`, and a tiny script that keeps
  `?query` and `#hash`, so old printed progress cards still restore). Hosts with a `_redirects`
  file can add a real 301 too ([DEPLOY.md](DEPLOY.md#old-addresses)). The same route forwards the
  addresses of a lesson folded into another (`replaces:` on the lesson that took its place,
  `foldedLessons()` in `src/lib/paths.ts`): every page of that lesson gets a twin under the old id,
  in each language, that leads to its first page.

## Pages

Every route is in `src/pages/[...lang]/`; addresses below are for the default language.

| Address | File | What it shows, and with which component |
|---|---|---|
| `/` | `index.astro` | Home: one key to start or continue, every lesson by name level by level |
| `/lessons/` | `lessons/index.astro` | Lessons by level, in the walking order (`LessonCard`, `LessonViews`) |
| `/lessons/topics/` | `lessons/topics.astro` | Lessons by topic (`LessonCard`, `LessonViews`) |
| `/lessons/<id>/` | `lessons/[lesson]/index.astro` | A lesson's first page (`LessonCover`: short version, `LearnFirst`, and `DevicePicker` for a lesson with steps per device) |
| `/lessons/<id>/<n>/`, `…/done/`, `…/print/` | `lessons/[lesson]/[step].astro`, `done.astro`, `print.astro` | Player, end, print sheet (`Player`, `LessonDone`, `PrintSheet`). For a lesson with steps per device, a step and the print sheet ask for the device (`DeviceQuestion`). The step named in `practice.yaml` shows "Try it" (`TryIt`) |
| `/lessons/<id>/check/` | `lessons/[lesson]/check.astro` | "Check yourself" (`CheckYourself`): every lesson with questions in `practice.yaml` (a lesson without is a `lessons:check` hint) |
| `/lessons/<id>/<device>/…` | `lessons/[lesson]/[device]/` | The same four screens over one device's steps; only lessons with steps per device have them |
| `/levels/`, `/levels/<id>/` | `levels/index.astro`, `levels/[level].astro` | The ladder with the AI ladder; one level (`LessonCard`) |
| `/where/`, `/where/<n>/` | `where/index.astro`, `where/[n].astro` | "Where do I start?": one question per page (`WhereQuestion`) |
| `/practice/` | `practice.astro` | "Practise": every lesson with a Try it or questions, level by level (`src/lib/practice-page.ts`), and the quick look back (`LookBack`) |
| `/start/`, `/who/`, `/progress/`, `/card/`, `/restore/`, `/save/` | `start.astro` … | The start question ("What do you want to do?"), who is learning, my progress, the progress card, restoring from it, saving with email |
| `/<page>/` | `[page].astro` | Privacy, terms, accessibility, imprint |

## Runtime

The browser gets static pages. Scripts are bundled modules (no inline code, a strict CSP per
page), read a small JSON block the layout writes (`siteId`, feature flags) and store progress
locally. No cookies, no requests to other servers ([SECURITY-MODEL.md](SECURITY-MODEL.md)). With
`features.progressSync`, the CSP's `connect-src` adds exactly the backend's origin.

## Extension points

**A new lesson:** `npm run new-lesson -- --lang lt --slug send-a-photo` → write → `lessons:check`
→ pull request ([LESSONS.md](LESSONS.md)). No code.

**A new language:** `npm run new-locale -- es --from en`, translate, add it with `npm run setup`
([TRANSLATING.md](TRANSLATING.md)). No code.

**A new country site (fork):** [FORKING.md](FORKING.md). No code.

**A new level, topic or skill:** an entry in `content/<lang>/levels.yaml`, `groups.yaml` or
`content/skills.yaml` (+ its name in `content/<lang>/skills.yaml`), the same id in every language
([CURRICULUM.md](CURRICULUM.md)). No code.

**A new page** (e.g. "about"): `content/<lang>/pages/about.md` with a `title`; it appears at
`/about/` in the default language and `/<lang>/about/` in the others. Slugs must not collide with
routes (`lessons`, `levels`, `where`, `topics`, `start`, `who`) or language codes; a unit test checks.

**A new route** (e.g. `src/pages/[...lang]/glossary.astro`): `getStaticPaths` from
`src/lib/paths.ts` (`localePaths()`), `const lang = langOf(Astro.params.lang)`, links with
`localeHref(lang, …)`. Its old `/<defaultLocale>/glossary/` redirect is made for you.

**A new step type** (e.g. an audio clip, a checklist):
1. Schema: add the optional field to `stepSchema` in `src/lib/schema.ts` (paths with `publicPath`).
2. Rules: check its files and text in `checkLesson` (`src/lib/lesson-check.ts`) + a unit test.
3. Translation: if it holds words, add them to `translatableText` (`scripts/lib/lessons.ts`) so
   `i18n:status` notices changes.
4. Render it in `src/pages/[...lang]/lessons/[lesson]/[step].astro` and the print sheet `print.astro`
   (a component in `src/components/`, following [DESIGN.md](DESIGN.md)); it must work without
   JavaScript and pass the browser checks.
5. Document the field in [LESSONS.md](LESSONS.md) and [TRANSLATING.md](TRANSLATING.md).

**A new host:** anything that serves `dist/` works ([DEPLOY.md](DEPLOY.md#other-hosts)).

**Progress sync:** implement `ProgressSyncAdapter` (`src/lib/progress/types.ts`), return it from
`syncAdapter()`, turn on `features.progressSync` ([FORKING.md](FORKING.md)).

## Rules the code keeps (and the checks that hold it to them)

| Rule | Enforced by |
|---|---|
| Nothing language-, brand-, operator- or country-specific in `src/` | fork test (follows FORKING.md word for word, builds the Spanish fork, scans for leaks) |
| `content/en` and `locales/en.json` stay country-neutral (forks copy them) | unit test |
| Same UI keys in every locale | unit test, `i18n:status` |
| A published lesson passes the lesson rules | the build itself, `lessons:check` in the gate |
| A published translation names its source (`translatedFrom`, by blob id) | `i18n:status --strict` in the gate |
| Known levels, topics and skills, no skills waiting for each other, the same ids in every language | the build itself, `lessons:check` |
| Steps per device: counts, where to continue, finished, print sheet and card follow the device's steps, with and without JavaScript | unit tests, `devices-e2e` in the gate |
| No third-party requests, strict CSP, no cookies, storage under `siteId` | `check-dist`, browser tests |
| WCAG 2.2 AA, text ≥ 20px, targets ≥ 48px, no sideways scroll at 320px | Playwright + axe in the gate |
| Every email address has its "Copy" key (no bare `mailto:` link, no address as plain text) | `check-dist`, browser tests (`email-copy.spec.ts`) |
| Media within budget (pictures 120 KB, clips 2 MB / 30 s) | `check:media`, `lessons:check` |
| Exact dependency versions, no install scripts in CI, `npm audit` | `package.json`, CI |
| Licences machine-readable | `reuse lint` in the gate (`check:licenses`, in the image) |
| Every relative link and `#anchor` in the docs exists | `check:docs` in the gate |
| Lessons ready for every language (same steps and pictures, no words of ours in a picture) | unit test ([LESSONS.md](LESSONS.md#translation-ready-checklist)) |

## Known limits

How far the code goes as the site grows. Each number is checked by a test or was tried out.

- **Lessons:** ids have 2 to 4 digits (`00-…` to `9999-…`); after `99-…`, `new-lesson` gives `100-…`.
- **Build:** a trial with 522 lessons in one language (500 made-up ones with two steps each) built
  5,483 pages in 25 seconds, with at most 420 MB of memory (`NODE_OPTIONS=--max-old-space-size=900`);
  `lessons:check` took 1.5 seconds. The lists that show every lesson grow with it: the lessons list
  was 1.2 MB of HTML (26 KB compressed). The browser checks of the gate open every page, so the
  gate's time grows with every lesson.
- **Progress card:** the QR code holds at least 600 finished lessons; when a learner's progress
  does not fit, it keeps the lessons finished with every task done first (without their steps),
  then the others
  touched last, never grows past what a QR code holds, and the card says in one line how many
  lessons did not fit (the word code holds the same text). The printed card lists only the lessons
  started or finished (about 25 fit one sheet, a longer list goes on to a second) and one line
  with how many are not started; the code is always on the first sheet.
- **Saving with email (optional backend):** up to 1000 lessons and 12,000 rows (ticks and finished
  lessons) per learner, 500 steps per lesson ([SECURITY-MODEL.md](SECURITY-MODEL.md)). A full
  account is read as plain SQL rows: nine parallel reads of one (the most a single learner was seen
  to need to stop the server in its 512 MB, when the rows were read as records) stay far under that
  limit, and `tests/e2e-sync/y-load.spec.ts` measures it. Site and backend sync only when they use
  the same step numbering (`moves`, the number of rows in `STEP_MOVES`): a backend built from
  another version answers 409, stores nothing, and the save page says the two are being updated.
  Rebuild the backend whenever an update adds a row there ([FORKING.md](FORKING.md#staying-up-to-date)).
- **Server log (optional backend):** only the server's own messages (a failed email, a limit
  reached, a setting missing, one line per start). Requests are not logged, neither refused nor
  failed ones (a 500 neither): every refused request used to add a row of up to 15 KB, so one
  visitor could fill the disk.
- **Word code of the card (optional backend, off by default):** the server keeps the same short
  text as the card's QR code (at most 1,800 characters, `CARD_MAX` in `src/lib/progress/card.ts`
  and `server/pb_hooks/lib/core.js`), so the words hold what the square code holds, however many
  lessons there are. The backend has to run the same version as the site: an older one refuses the
  text and the card says "The words could not be made right now. The square code works anyway."
  Words made before still restore.
