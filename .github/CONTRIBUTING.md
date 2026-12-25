# Contributing

Thank you! Lessons, translations, fixes and accessibility reports are all welcome. Please read the
[principles](../docs/PRINCIPLES.md) first: free, no ads, no tracking, no monetization, no dark
patterns, no third-party scripts. A pull request that adds any of these is closed.

## What you can do

| You want to… | Read | You need |
|---|---|---|
| Suggest a lesson | "Lesson idea" issue | a browser |
| Write or improve a lesson | [docs/LESSONS.md](../docs/LESSONS.md) | a text editor (GitHub's web editor is fine) |
| Translate | [docs/TRANSLATING.md](../docs/TRANSLATING.md) | a text editor |
| Run the site for your country | [docs/FORKING.md](../docs/FORKING.md) | Node, Podman or Docker, 10 minutes |
| Change how something looks | [DESIGN.md](../docs/DESIGN.md) | Node |
| Change code | [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md) | Node |
| Find a small first task | [docs/GOOD-FIRST-ISSUES.md](../docs/GOOD-FIRST-ISSUES.md) | depends on the task |
| Report a security problem | [SECURITY.md](SECURITY.md) (privately, please) | |

Lessons and translations are written for an adult beginner of any age: nothing about age, no talking down.

## A lesson pull request

A lesson is done when it passes the four layers of [docs/LESSONS.md](../docs/LESSONS.md#the-four-layers).
In the pull request:

- [ ] The lesson follows [See, Do, Your own, Test](../docs/LESSONS.md#see-do-your-own-test) and every
  step has its `kind:` (do, read or spot); `npm run lessons:check -- --lesson <id>` has no errors
  (a new lesson: no `pattern` hint; other hints answered or explained).
- [ ] Its `order:` is free: `npm run lessons:orders` (needs the GitHub CLI) finds no clash with main
  or with another open pull request. Each pull request's checks see only itself, so two new lessons
  on one number both pass and break main once both are merged.
- [ ] The lesson sheet is attached: `npm run lesson:sheet -- <id> --lang <code> --build` writes
  `.cache/lesson-sheets/<code>-<id>.png`. On it: a tick only on `do` steps, the picture or the
  Try it screen above the red line on every step.
- [ ] Optional but welcome: a review with [the rubric](../docs/review/LESSON-RUBRIC.md) (by you, a
  native speaker or an AI assistant you already use), its FAIL lines in the pull request with what
  you changed or why you kept it.
- [ ] The same lesson in the other languages has the same steps and kinds, or is marked outdated.
- [ ] Button names you could not read off the real screen (taken from a help page): the lesson says
  so in `unverified:` ([LESSONS.md](../docs/LESSONS.md)); drop the line once someone checked them.
- [ ] New or changed pictures: `npm run marks` (or `scripts/in-container.sh npm run marks`) and
  commit `capture/picture-marks.json` ([CAPTURE.md](../docs/CAPTURE.md#run)).

## A translation pull request

- [ ] Each lesson you translated or brought up to date: `npm run i18n:status -- --mark <lang>/<id>`
  after your last change to it. Its `translatedFrom` then names the original's text as it is now
  (by git blob id; never type it by hand). Changed the original in the same pull request? Run
  `--mark` after both changes and commit them together.
- [ ] `npm run i18n:status -- --strict` passes ([TRANSLATING.md](../docs/TRANSLATING.md#check)).
- [ ] Rebasing your branch, squashing it or "Rebase and merge" is fine: the stamp names text, not commits.

## Code and screens

```bash
npm ci
npm run dev                            # http://localhost:4321 (draft lessons too)
npm run lint                           # Biome: lint + format check (npm run format fixes formatting)
scripts/in-container.sh npm run gate   # everything CI runs, in CI's image; must be green before a pull request
```

- **Build and check in the container.** `scripts/in-container.sh <command>` runs any command in the
  project's pinned image (`Containerfile`: the Playwright image for our `@playwright/test`, the Node
  of `.nvmrc`, dependencies from `package-lock.json`). It needs Podman (rootless is fine) or Docker
  and builds the image the first time. CI runs the gate and the deploy build the same way, so a
  green gate here is a green gate there. Shortcuts: `npm run gate:container`, `npm run build:container`.
  Plain `npm run gate` works too, but it is not the reference (your Node and browser may differ).
  VS Code / Codespaces: `.devcontainer/` opens the repo inside the same image.
- Bumping Playwright: change `@playwright/test` and the `FROM` tag + digest in `Containerfile` in
  the same pull request (a unit test fails while they differ).

- Keep `src/` free of any language, brand, operator, domain or country text: it goes in
  `site.config.yaml`, `locales/` or `content/` (the fork test checks this).
- No external requests: no CDNs, web fonts from other servers, embeds or analytics. The gate fails on them.
- Anything you can see: follow [DESIGN.md](../docs/DESIGN.md) (one amber key per screen, everything pressable
  looks like a key, text from 20px) and attach screenshots, phone and desktop, light and dark
  (`npm run build && npm run shots`).
- Small pull requests, one change each, with a clear title. When users or forks will notice, add
  one new file to `changes/` (see [changes/README.md](../changes/README.md)); never edit `CHANGELOG.md`.
- New dependencies need a reason in the pull request; versions are exact (`npm i -E`).

## Screenshots of other apps

Test accounts only, personal data blurred, UI unaltered except arrows, circles and step numbers,
and a `.license` file next to each (see `public/third-party/NOTICE.txt`).

## Sign-off (DCO)

We use the [Developer Certificate of Origin](https://developercertificate.org/) instead of a
contributor licence agreement. Add a `Signed-off-by` line to every commit to say you wrote the
change (or may submit it) and agree to release it under the project's licences:

```bash
git commit -s -m "Lesson 3: shorter steps"
# adds: Signed-off-by: Your Name <you@example.org>
```

Forgot? `git commit --amend -s` (last commit) or `git rebase --signoff main` (all of them).

By contributing you agree that your code is released under MIT and your lesson texts under CC BY 4.0.

## How decisions are made

[GOVERNANCE.md](../docs/GOVERNANCE.md). Be kind: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
