# Architecture audit (2026-12-13)

Scope: structure, naming, dead code, TypeScript strictness, lint/format, tests, security, the
lesson and publishing pipeline, fork-friendliness and open-source readiness. State of `main` at
`e0cae76` (design + capture pipeline landed), audited and fixed on an architecture branch.
Commit ids refer to the development history before the public release (squashed into the first
public commit).

Levels: **blocker** (must fix before public / before real lessons), **should** (fix soon),
**nice** (when there is time). Status: ✅ fixed in this branch, ⏳ open.

## Summary

The codebase was already in good shape: one config file, content outside `src/`, a fork test
that builds a Spanish fork and scans for leaks, axe on every page, no third-party requests,
pinned dependencies. What was missing was the **path from a half-written lesson to a live one**
(no status, no checks, no deploy), a few **security proofs** (CSP verified on every page,
no-cookie test), **lint/format**, and the **open-source paperwork**. All blockers are fixed.

## Blockers

| # | Finding | Status |
|---|---|---|
| B1 | No lesson lifecycle: every lesson file in `content/` was live; a half-written lesson could only be kept out by not committing it. | ✅ `status: draft \| review \| published`; drafts only in `npm run dev` / preview builds, with a band ([LESSONS.md](../LESSONS.md)) |
| B2 | Nothing stopped a broken lesson from going live (missing picture, missing captions, a TODO, a broken link). | ✅ `src/lib/lesson-check.ts`: the build refuses published lessons with errors; `lessons:check` in the gate |
| B3 | No way to publish: only a manual `deploy-pages.sh`. | ✅ `deploy.yml` called by CI after a green gate on `main`: GitHub Pages (public forks, zero config) or a separate Pages repo with a deploy key ([DEPLOY.md](../DEPLOY.md)) |
| B4 | The CSP was set by Astro but never verified; a future inline script or `style=""` would fail silently in browsers. | ✅ `check-dist` → `cspProblems`: CSP present on every page, no `unsafe-*`/wildcards, inline scripts only with their hash, no inline handlers, `style=""` or `javascript:` |
| B5 | `features.analytics` ("reserved") contradicted the no-tracking promise. | ✅ removed; `analytics: true` is rejected with a pointer to the principles |
| B6 | No security policy, code of conduct, governance, principles, changelog or templates: not ready for outside contributors. | ✅ .github/SECURITY.md, .github/CODE_OF_CONDUCT.md (Contributor Covenant 2.1), docs/GOVERNANCE.md, docs/PRINCIPLES.md, CHANGELOG.md, issue forms, PR template, DCO |

## Should

| # | Finding | Status |
|---|---|---|
| S1 | No lint or formatter. | ✅ Biome (one dev dependency, no install scripts) in the gate: `npm run lint`, `npm run format` |
| S2 | Forking was a manual copy + hand-written YAML; easy to miss a field or leave the original operator. | ✅ `npm run new-locale`, `npm run setup` (built-in EU/EEA authorities, validated with the build's schema); the fork test runs both |
| S3 | No translation status: no way to see what is missing or outdated. | ✅ `npm run i18n:status` with `translatedFrom: { lang, rev }` and a text-only comparison (status or picture changes don't count) |
| S4 | A language without a translation fell back to the default only; a fork whose default language is still being translated had no lessons. | ✅ fallback to any published language, marked "not translated yet" with the right `lang` |
| S5 | Scripts read `site.config.yaml` without validation (`scripts/lib/config.mjs`). | ✅ they use `parseConfig` from `src/lib/config.ts` |
| S6 | No proof the static site sets no cookies and keeps storage in its namespace. | ✅ `tests/e2e/privacy.spec.ts` |
| S7 | CI: `npm ci` ran package install scripts; no `npm audit`; no dependency updates. | ✅ `--ignore-scripts`, `npm audit --audit-level=high`, Dependabot weekly, grouped, 7-day cooldown |
| S8 | No headers guidance for hosts that support them (frame-ancestors, Permissions-Policy cannot be set by a meta tag). | ✅ `public/_headers` (Netlify, Cloudflare), nginx snippet in DEPLOY.md, unit test |
| S9 | Lessons could only link to each other with hardcoded paths (`/lt/lessons/…`), which break under a base path or in another language. | ✅ `lesson:<id>`, `lesson:<id>/<step>`, `page:<slug>` links, resolved at build time; others rejected |
| S10 | String helpers lived in `src/lib/i18n.ts` behind `import.meta.glob`, so tools could not reuse them; `hasString` was unused. | ✅ `src/lib/strings.ts`; `hasString` removed |
| S11 | Some e2e helpers and `playwright.config.ts` still parse the YAML themselves. | ✅ d6dba39, 6d47e35 (hardening pass): `playwright*.config.ts`, `tests/e2e/helpers.ts`, `tests/e2e-sync/helpers.ts` use `parseConfig` |
| S12 | `noUncheckedIndexedAccess` is off (Astro's strict preset). | ✅ 61a2c82, 7459df5 (hardening pass): on; all 115 flagged spots handled (defaults, early returns, clear errors where the build guarantees a value), no behaviour change |
| S13 | No sitemap or production `robots.txt`; search engines find pages only by links. | ✅ caa9c8f (hardening pass): `sitemap.xml` from `lessonPaths()` + `pagePaths()` only on a public build, `robots.txt` names it; checked by the fork test |

## Nice

| # | Finding | Status |
|---|---|---|
| N1 | Scripts are a mix of `.mjs` (older) and `.ts` (run directly by Node ≥ 22.18). | ⏳ convert the `.mjs` ones when touched |
| N2 | 45 non-null assertions (`!`), mostly after DOM queries whose element the page always renders. | ✅ 88cadc2 (hardening pass): `$()` / `must()` in `src/lib/client/ui.ts` name the missing element; 44 → 8 `!` left, none after a DOM query |
| N3 | Trusted Types (`require-trusted-types-for 'script'`) would make DOM XSS impossible; no `innerHTML` is used today. | ✅ 775c948 (hardening pass): in the CSP, QR built with `createElementNS`, `check-dist` requires it, the every-page browser test sees no violation |
| N4 | The preview build with drafts (`SHOW_DRAFTS=true`) is not covered by a test. | ✅ 79dfb1a (hardening pass): the fork test builds the preview and checks the draft (own text, band, noindex, no sitemap) |
| N5 | `capture/` per-lesson scripts live outside the lesson folders; the folder per lesson could hold them later. | ⏳ decide when lessons get real captures in a second language |
| N6 | Mermaid diagrams in docs are not rendered in CI (a typo shows as text on GitHub). | ⏳ optional `mmdc` check; heavy (needs Chromium) |

## Structure and naming (no findings needing change)

- One config (`site.config.yaml`), content and media by language, `src/` free of deployment data,
  and the fork test proving it: the core idea is sound and kept.
- Names follow one pattern: `lessons/<id>/`, `media/<lang>/<id>/`, `third-party/<lang>/<id>/`;
  ids are `NN-slug` and shared by every language.
- `src/lib/` modules each do one thing; the new ones (`lesson-check`, `links`, `strings`) are pure
  and unit-tested. Tools share one file-layout module (`scripts/lib/lessons.ts`).
- Dead code: only `hasString` (removed). Other exports flagged by a scan are used in their own module or are types.

## Tests after this branch

Unit 135 (was 51 before the design and pipeline work), browser 205 (axe light/dark/dialogs,
20px, 48px targets, reflow, big text, flows, privacy), lesson checks, dist checks with CSP, fork
test running `new-locale`, `setup`, `lessons:check` and `i18n:status`.
