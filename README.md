# Simple Steps

[![Gate](https://github.com/kndrz/simple-steps/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/kndrz/simple-steps/actions/workflows/ci.yml)

Free, open-source lessons for anyone who is just starting with computers, phones and AI. Any age,
any job: a mechanic who never needed a computer, a plumber who wants AI to write a price quote, a
pensioner with a first smartphone.

- **The answer first.** Every lesson opens with a short version (3 to 5 lines). The full lesson, one
  step per screen with pictures, is one press away.
- **Pictures that show what to do.** Each step picture shows the real web address, the real page
  and the exact spot to press: real screenshots in each language where a visitor needs no account,
  drawings of the app's own screen where a script cannot go. Every step on one sheet:
  [docs/screenshots/steps-overview.png](docs/screenshots/steps-overview.png).
- **Explained simply, on request.** In every lesson one plain key opens an everyday comparison
  (an email address is a letter box with your name; a scam is a stranger at your door with a
  parcel you did not order): a wordless drawing and a few lines. The same drawing serves every
  language.
- **Nobody is made to feel small.** Plain adult words, nothing about age, big text and big keys.
- **Made to be adapted.** One config file and a text folder per language. Your country's site can be
  live in about 10 minutes.

<img src="docs/screenshots/readme.png" alt="Three phone screens: the home page with one big Start here key; a lesson's short version (photo of a broken part, ask AI what it is); a lesson step in the dark theme with Back and Next" width="720">

## Principles

**Free forever. No ads. No tracking. No monetization.** No cookies, no analytics, no third-party
scripts or requests, no dark patterns. Progress stays on the learner's device. The build checks
most of this, and contributions that break it are closed. Details: [docs/PRINCIPLES.md](docs/PRINCIPLES.md).

## Live example

**[Ir aš moku](https://irasmoku.denaskinderis.lt)** ("I can do it too"): the Lithuanian site, built
and published from this repository on every merge (test phase, hidden from search engines).
*Simple Steps* is the project; every country site picks its own name.

## Quick start

You need [Node](https://nodejs.org) (version in `.nvmrc`) to look at the site, and
[Podman](https://podman.io) or Docker to run the checks.

```bash
git clone https://github.com/kndrz/simple-steps.git && cd simple-steps
npm ci
npm run dev                          # the site at http://localhost:4321, drafts included
scripts/in-container.sh npm run gate # all checks, exactly as CI runs them
```

The **gate** is every check in one command: types, lint, unit tests, doc links, lesson rules, build,
privacy (no request leaves the site), accessibility (axe, big text, 320px), lessons with steps per
device, the fork test and the optional backend. It runs inside one pinned container image (`Containerfile`), the same one CI
uses, so green here means green there. The first run builds the image (a few minutes); a full run
takes about 10 minutes. VS Code / Codespaces: "Reopen in Container" uses the same image. Without a container,
`npm run gate` works too (`npx playwright install chromium` once), but it is not the reference.

## Start your own site in your language

A *fork* is your own copy on GitHub. Fork it, add your language, answer a few questions, push:

```bash
npm run new-locale -- es --from en   # Spanish, copied from the English template
npm run setup                        # name, domain, who runs it → site.config.yaml
```

Step by step, with a worked Spanish example: **[docs/FORKING.md](docs/FORKING.md)**.
Publishing (GitHub Pages, Netlify, Cloudflare Pages, your own server): [docs/DEPLOY.md](docs/DEPLOY.md).

## Contribute

| You want to… | Start here |
|---|---|
| Suggest a lesson | a [Lesson idea](https://github.com/kndrz/simple-steps/issues/new?template=lesson-idea.yml) issue |
| Write or improve a lesson | [docs/LESSONS.md](docs/LESSONS.md) |
| Translate | [docs/TRANSLATING.md](docs/TRANSLATING.md) |
| Fix code or design | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [DESIGN.md](DESIGN.md) |
| Find a small first task | [docs/GOOD-FIRST-ISSUES.md](docs/GOOD-FIRST-ISSUES.md) |

Rules and sign-off (DCO, no CLA): [CONTRIBUTING.md](CONTRIBUTING.md) ·
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [GOVERNANCE.md](GOVERNANCE.md) · [CHANGELOG.md](CHANGELOG.md)

## How it works, in one paragraph

A static [Astro](https://astro.build) site: `site.config.yaml` (name, domain, languages, operator),
`locales/<lang>.json` (buttons and menus) and `content/<lang>/` (lessons and legal pages, Markdown)
go in; plain HTML, CSS and a little JavaScript come out (`dist/`), ready for any static host. No
server, no database. Optional "save my progress" with a 6-digit email code uses a small self-hosted
PocketBase (`server/`), off by default. Map of the code: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Licences

- Code: [MIT](LICENSE).
- Lesson texts and our own pictures: [CC BY 4.0](LICENSE-CONTENT.md).
- Screenshots of other companies' apps (`public/third-party/`): **not** covered; they belong to
  their owners (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
- Font, icons and colours by others: [CREDITS.md](CREDITS.md). Machine-readable: `REUSE.toml`
  (`reuse lint` runs in CI).

## Security

Please report privately: **Security → Report a vulnerability** on this repository.
More: [SECURITY.md](SECURITY.md) and [docs/SECURITY-MODEL.md](docs/SECURITY-MODEL.md).
