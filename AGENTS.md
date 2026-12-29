# AGENTS.md: Simple Steps

Brief for AI coding agents (and a quick start for human contributors). Read it first.
Look and behaviour of every screen: `docs/DESIGN.md` (read before touching UI). Map of the code:
`docs/ARCHITECTURE.md`; how lessons fit together: `docs/CURRICULUM.md`. Rules nobody may break: `docs/PRINCIPLES.md`. Past decisions: `docs/decisions/`.

## What it is
Static Astro site teaching any adult beginner computers, phones and AI: the short version first, then one step per screen. Lithuanian first, fork-friendly for any country. No backend needed; optional "save my progress" (6-digit email code) uses the PocketBase in `server/` through `ProgressSyncAdapter` (`features.progressSync`).

## Audience: the rule
The site is for any adult who is just starting, not only for old people: a 35-year-old mechanic who never needed a computer, a plumber who has never used AI, a pensioner with a first smartphone. Nobody should feel ashamed that they came to learn, and they should get the information quickly.
- Any age, any job. Never write "seniors", "older people", "easy for grandma"; never childish praise ("Well done!"). A unit test fails on these.
- Adult, direct, respectful, a bit of humour allowed, zero condescension. Say once (on home) that nobody keeps score; don't repeat it everywhere.
- Fast: every lesson opens with its short version (`short:`, 3 to 5 lines), nothing is locked, "Start here" asks three short questions (device, how far you are, what to learn first) and suggests three lessons, beginners first "How this website works" (decision 014).
- Each lesson has a level (`content/<lang>/levels.yaml`), a topic (`groups.yaml`) and the skills it teaches and uses: content, not code (`docs/CURRICULUM.md`). A lesson without written steps is `draft: true` and publishes only its short version.

## Gate (run before calling work done)
```bash
scripts/in-container.sh npm run gate   # THE reference: the pinned image CI uses (Containerfile; podman or docker)
npm run gate        # same checks on the bare machine: astro check + Biome + REUSE + zizmor (they skip where not installed) + vitest + doc links + media budget + lessons:check + i18n:status --strict + build + check-dist + playwright (axe) + devices-e2e (steps per device) + fork test + sync-e2e (backend)
scripts/gate.sh     # bare, from a clean npm ci
```
Build and every check run in ONE pinned image (`Containerfile`, `.devcontainer/`, CI). Bare runs are fine for speed, not as proof. Playwright bump = `package.json` + `Containerfile` FROM (tag + digest) together; `tests/unit/container.test.ts` fails while they differ.

## Fork test: the hard rule
A developer in Spain forks the project, adapts it to Spanish, buys a domain and has a fully working Spanish website.
- Never hardcode language, brand/site name, operator, contact, domain, country legal text or country-specific links in `src/`.
- Deployment values → `site.config.yaml`. UI text → `locales/<lang>.json` (`en.json` = template, same keys everywhere). Lessons/legal → `content/<lang>/` with `{{placeholders}}`.
- `content/en` + `locales/en.json` stay country-neutral (they are what forks copy). A unit test enforces it.
- `npm run fork-test` runs the command blocks of `docs/FORKING.md` (tagged `sh fork-step`) word for word in a fresh copy, then the fork's checks and builds, and fails on any leak. A fork needs one more action to pass? Add it to FORKING.md, never to the test.

## Privacy / legal red lines
- No third-party requests: no CDNs, remote fonts, YouTube, analytics, pixels. `check-dist` + CSP + e2e enforce it.
- No data beyond profile label + finished steps on the device; with sync: email + ticked tasks and finished lessons (+ created/last-used dates for the purge) only; steps only opened never leave the device. Change the server data model → update `docs/ROPA.md` + privacy pages in the same commit.
- No comments/UGC, AI chat box, donations or newsletters in v1 (see `docs/LEGAL-CHECKLIST.md`).
- Third-party screenshots only in `public/third-party/<lang>/`, each with a `.license` sidecar.

## Accessibility
WCAG 2.2 AA target: all text ≥ 20px, keys ≥ 64px (56px for a small key: Copy, the come-back card's keys, a step's Open key on a phone under 700px tall) and anything pressable ≥ 48px, no hover-only UI, no timeouts/auto-advance, captions on by default, works without JS (Back/Next are links). Big and clear helps everyone (dirty hands on a phone included); the copy never points at it. The gate fails on: axe serious/critical (light, dark, dialogs open), sideways scroll at 320px, anything cut off with text twice as big.

## Deploy
CI (`ci.yml`) runs the gate, then `deploy.yml` on `main`: GitHub Pages of the repo, or `PAGES_REPO` + secret `PAGES_DEPLOY_KEY` (+ `NOINDEX`). Never create or print secrets; see `docs/DEPLOY.md`.

## Conventions
- Small commits and pull requests, one change each, DCO sign-off (`git commit -s`, see `.github/CONTRIBUTING.md`). Don't push to `main` directly.
- No AI attribution in history: no `Co-Authored-By`, session or generated-by trailers in commits, no footers in PR bodies. `.claude/settings.json` turns Claude Code's off (`attribution`); other agents follow this line.
- Pinned exact npm versions. No new runtime dependency without a reason in the commit message.
- User- or fork-visible changes get one new file in `changes/` (see `changes/README.md`), never an edit to `CHANGELOG.md`: a release gathers them.
