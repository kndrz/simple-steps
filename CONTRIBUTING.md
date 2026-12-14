# Contributing

Thank you! Lessons, translations, fixes and accessibility reports are all welcome. Please read the
[principles](docs/PRINCIPLES.md) first: free, no ads, no tracking, no monetization, no dark
patterns, no third-party scripts. A pull request that adds any of these is closed.

## What you can do

| You want to… | Read | You need |
|---|---|---|
| Suggest a lesson | "Lesson idea" issue | a browser |
| Write or improve a lesson | [docs/LESSONS.md](docs/LESSONS.md) | a text editor (GitHub's web editor is fine) |
| Translate | [docs/TRANSLATING.md](docs/TRANSLATING.md) | a text editor |
| Run the site for your country | [docs/FORKING.md](docs/FORKING.md) | Node, 10 minutes |
| Change how something looks | [DESIGN.md](DESIGN.md) | Node |
| Change code | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Node |
| Report a security problem | [SECURITY.md](SECURITY.md) (privately, please) | |

Lessons and translations are written for an adult beginner of any age: nothing about age, no talking down.

## Code and screens

```bash
npm ci
npm run dev          # http://localhost:4321 (draft lessons too)
npm run lint         # Biome: lint + format check (npm run format fixes formatting)
npm run gate         # everything CI runs; must be green before a pull request
```

- Keep `src/` free of any language, brand, operator, domain or country text: it goes in
  `site.config.yaml`, `locales/` or `content/` (the fork test checks this).
- No external requests: no CDNs, web fonts from other servers, embeds or analytics. The gate fails on them.
- Anything you can see: follow [DESIGN.md](DESIGN.md) (one amber key per screen, everything pressable
  looks like a key, text from 20px) and attach screenshots, phone and desktop, light and dark
  (`npm run build && npm run shots`).
- Small pull requests, one change each, with a clear title. Add a line to `CHANGELOG.md` under
  **Unreleased** when users or forks will notice.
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

[GOVERNANCE.md](GOVERNANCE.md). Be kind: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
