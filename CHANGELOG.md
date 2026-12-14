# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/) (0.x: anything may still change between minor versions;
forks should read **Changed** and **Removed** before pulling).

## [Unreleased]

### Added
- One pinned container image for every build and check (`Containerfile`: Playwright's image for our
  `@playwright/test`, Node from `.nvmrc`, dependencies from the lockfile). `scripts/in-container.sh
  npm run gate` (Podman or Docker) is the reference gate; CI's gate and deploy build run in the same
  image, and `.devcontainer/` opens it in VS Code / Codespaces. A unit test keeps the image and
  `package.json` / `.nvmrc` in step.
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

### Added
- `sitemap.xml` and `robots.txt` from the build (sitemap only on a public build).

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

## [0.1.0] - 2026-12-13

### Added
- Static Astro site: Lithuanian and English, lesson player (one step per screen, pictures, captioned
  videos, "I did it" tick, "Stuck?" help, printable lesson), home with the start question, lessons list,
  learners on a shared device, legal page templates.
- Design system (DESIGN.md), WCAG 2.2 AA checks, fork test, capture pipeline for screenshots and clips.

[Unreleased]: https://github.com/kndrz/simple-steps/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/kndrz/simple-steps/releases/tag/v0.1.0
