# Simple Steps

Free, open-source lessons for anyone who is just starting with computers, phones and AI. Any age,
any job: a mechanic who never needed a computer, a plumber who wants AI to write a price quote, a
pensioner with a first smartphone.

- **The answer first.** Every lesson opens with a short version (3 to 5 lines). The full lesson, one
  step per screen with pictures, is one press away.
- **Nobody is made to feel small.** Plain adult words, nothing about age, big text and big keys.
- **Made to be adapted.** One config file and a text folder per language. Your country's site can be
  live in about 10 minutes.

<p>
  <img src="docs/screenshots/home-phone-light.png" alt="Home on a phone: one big Start here key, what stays private, then every lesson by name" width="230">
  <img src="docs/screenshots/lesson-short-work-phone-light.png" alt="A lesson's short version: photo of a broken part, ask AI what it is" width="230">
  <img src="docs/screenshots/player-image-phone-dark.png" alt="A lesson step in the dark theme: Step 2 of 7, a picture, Back and Next" width="230">
</p>

## Principles

**Free forever. No ads. No tracking. No monetization.** No cookies, no analytics, no third-party
scripts or requests, no dark patterns. Progress stays on the learner's device. The build checks
most of this, and contributions that break it are closed. Details: [docs/PRINCIPLES.md](docs/PRINCIPLES.md).

## Live example

**[Ir aš moku](https://irasmoku.denaskinderis.lt)**: the Lithuanian site built from this repo
(test phase). *Simple Steps* is the project; every country site picks its own name.

## Quick start

```bash
npm ci
npm run dev                          # http://localhost:4321
scripts/in-container.sh npm run gate # all checks: types, lint, tests, build, accessibility, privacy, fork test
```

The checks run in one pinned container image (`Containerfile`: Node, Chromium, dependencies), the
same one CI uses; you need [Podman](https://podman.io) or Docker. `npm run gate` without the
container also works (Node 22.23+, see `.nvmrc`; `npx playwright install chromium` once), but the
container is the reference. VS Code / Codespaces: "Reopen in Container" uses the same image.

## Start your own in your language

Fork it, run `npm run new-locale -- es --from en` and `npm run setup`, translate, deploy.
Step by step: **[docs/FORKING.md](docs/FORKING.md)**.

## Contribute

1. **Suggest or write a lesson**: open a "Lesson idea" issue, or follow [docs/LESSONS.md](docs/LESSONS.md).
2. **Translate**: [docs/TRANSLATING.md](docs/TRANSLATING.md).
3. **Fix code or design**: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [DESIGN.md](DESIGN.md).

Rules and sign-off (DCO, no CLA): [CONTRIBUTING.md](CONTRIBUTING.md) ·
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) · [GOVERNANCE.md](GOVERNANCE.md) · [CHANGELOG.md](CHANGELOG.md)

## Licenses

- Code: [MIT](LICENSE).
- Lesson texts and our own pictures: [CC BY 4.0](LICENSE-CONTENT.md).
- Screenshots of other companies' apps (`public/third-party/`): **not** covered; they belong to
  their owners (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
- Font, icons and colours by others: [CREDITS.md](CREDITS.md). Machine-readable: `REUSE.toml`.

## Security

Please report privately: **Security → Report a vulnerability** on this repository.
More: [SECURITY.md](SECURITY.md).
