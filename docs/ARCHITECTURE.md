# Architecture

Simple Steps is a **static site**: at build time Astro turns one config file and plain-text
content into HTML, CSS and a little JavaScript. There is no server code unless a deployment turns
on the optional progress backend. This page is the map; the rules behind it are in
[PRINCIPLES.md](PRINCIPLES.md), the look in [DESIGN.md](../DESIGN.md).

## The pipeline

```mermaid
flowchart LR
  subgraph Inputs["What a fork edits"]
    C[site.config.yaml<br/>name, domain, languages,<br/>operator, features]
    L[locales/&lt;lang&gt;.json<br/>buttons and menus]
    K[content/&lt;lang&gt;/<br/>lessons/&lt;id&gt;/index.md<br/>pages/*.md]
    M[public/media/&lt;lang&gt;/&lt;id&gt;/<br/>pictures, clips, captions]
  end
  subgraph Checks["Validation"]
    S[schema<br/>src/lib/config.ts<br/>src/lib/schema.ts]
    R[lesson rules<br/>src/lib/lesson-check.ts]
  end
  subgraph Build["astro build"]
    F[filter: published only<br/>fallback per language]
    T[placeholders + links<br/>src/lib/template.ts]
    P[pages: src/pages/]
  end
  C --> S
  K --> S
  S --> R
  L --> P
  R -->|errors stop the build| F
  F --> T --> P
  M --> D
  P --> D[(dist/<br/>static HTML, CSS, JS)]
  D --> H[any static host<br/>GitHub Pages, Netlify,<br/>Cloudflare, nginx]
  D -. "optional (features.progressSync)" .-> B[(PocketBase backend<br/>email + finished steps)]
```

Around it: `npm run gate` (typecheck, lint, unit tests, doc links, media budget, `lessons:check`,
build, `check-dist`, browser checks with axe, steps per device (`devices-e2e`), fork test, backend tests) on every pull request, and the Deploy workflow
on `main` ([DEPLOY.md](DEPLOY.md)). Both run inside one pinned container image (`Containerfile`,
through `scripts/in-container.sh`), the same image contributors and `.devcontainer/` use.

## Folder map

| Path | What | Who edits it |
|---|---|---|
| `site.config.yaml` | The one deployment file. Checked by `src/lib/config.ts` | a fork (`npm run setup`) |
| `locales/<lang>.json` | UI strings; `en.json` is the template, every locale has the same keys | translators |
| `content/<lang>/lessons/<id>/index.md` | One lesson: front matter (steps) + optional intro | authors, translators |
| `content/<lang>/groups.yaml`, `levels.yaml`, `skills.yaml`; `content/skills.yaml` | Tracks, levels (with the AI ladder), skill names; the skill ids every language shares | authors, translators |
| `content/<lang>/pages/<slug>.md` | Privacy, terms, accessibility, imprint, with `{{placeholders}}` | a fork (legal) |
| `public/media/<lang>/<id>/` | A lesson's own pictures, clips, captions (`media/shared/` for drawings every language shares) | authors (`npm run capture`) |
| `public/third-party/<lang>/<id>/` | Other companies' screenshots, each with a `.license` | authors |
| `public/_headers` | HTTP headers for hosts that read it | rarely |
| `src/lib/` | Config, schema, content loading, lesson rules, i18n, URLs, templates, progress store | developers |
| `src/pages/` | Routes: `[...lang]/` (home), `[...lang]/lessons/` (by level), `…/lessons/topics`, `[...lang]/lessons/[lesson]/[step]`, `…/done`, `…/print`, `[...lang]/levels/[level]`, `[...lang]/where/[n]`, `[...lang]/start`, `[...lang]/who`, `[...lang]/[page]`; `[legacy]/[...rest]` forwards old addresses | developers |
| `src/components/`, `src/layouts/`, `src/styles/` | The look ([DESIGN.md](../DESIGN.md)) | developers |
| `src/scripts/` | Small browser scripts (progress, tick, zoom, video, help, "Explain it simply"). Everything works without them | developers |
| `scripts/` | Command-line tools: `setup`, `new-locale`, `new-lesson`, `lessons-check`, `i18n-status`, `check-dist`, `check-media`, `check-doc-links`, `fork-test`, `prepare-pages`, `deploy-pages.sh`, `screenshots`, `steps-overview` (every step picture on one sheet) | developers |
| `capture/` | Makes lesson pictures and clips from the real pages ([CAPTURE.md](CAPTURE.md)) | authors |
| `server/`, `deploy/` | The optional progress backend: PocketBase hooks and migrations, its image, and the Docker Compose file + `.env.example` to run it ([FORKING.md](FORKING.md#optional-turn-on-saving-progress)) | operators who turn saving on |
| `tests/unit/`, `tests/e2e/` | Vitest; Playwright + axe on the built site | developers |
| `.github/` | CI (gate → deploy), Dependabot, issue and PR templates | maintainers |
| `Containerfile`, `.devcontainer/`, `scripts/in-container.sh` | The pinned image every build and check runs in (local, CI, Codespaces) | maintainers |
| `docs/` | This and the other guides; `decisions/` for recorded choices; `review/` for audits | everyone |

## Key modules

- **`src/lib/config.ts`** reads `site.config.yaml` (or `$SITE_CONFIG`) and validates it with Zod.
  Nothing else in `src/` knows a site name, domain, operator or language.
- **`src/lib/schema.ts`** is the content model: lesson (id, status, translatedFrom, reviewed, needs, steps with
  image/video/tip/warning/confirm) and page. `src/content.config.ts` loads both collections.
- **`src/lib/content.ts`** gives pages their lessons and pages per language: leaves out what is not
  `published` (unless `npm run dev` / `SHOW_DRAFTS=true`), falls back to the default language and
  then to other published languages (marked, with the right `lang`), runs the lesson rules on every
  published lesson once per build, fills placeholders and resolves `lesson:`/`page:` links.
  **`src/lib/lesson-versions.ts`** (pure) decides which language version is shown and when only the
  short version: a lesson in `review` that no language has published, or one whose `needs:` switch is off.
- **`src/lib/lesson-check.ts`** holds the publishing rules (pure functions), shared by the build and
  `npm run lessons:check`. **`src/lib/curriculum.ts`** (pure) holds levels, tracks and skills: the
  lesson that teaches a skill first, "good to know first", a level's suggested order, the walking
  order of the whole site (`levelPath`), the questions of "Where do I start?" (`whereWalk`) and their
  checks ([LESSONS.md](LESSONS.md#levels-tracks-and-skills)). **`scripts/lib/lessons.ts`** holds the file layout and git helpers for the tools.
- **`src/lib/i18n.ts`** looks up UI strings with fallback; **`src/lib/template.ts`** is the tiny
  `{{placeholder}}` / `{{#if}}` language (an unknown placeholder fails the build).
- **`src/lib/locale-path.ts`** is the one rule for addresses (see *Addresses* below);
  **`src/lib/urls.ts`** (`localeHref(lang, …)`) builds every page link with it and the base path.
- **`src/lib/progress/`** keeps progress in `localStorage` under `<siteId>:`; `ProgressSyncAdapter`
  is the seam for the optional backend.

## Addresses

The default language (`defaultLocale` in `site.config.yaml`) lives at the root, every other
language under its ISO code, all under `basePath`:

| Page | Default language (`lt`) | Other language (`en`) |
|---|---|---|
| Home | `/` | `/en/` |
| Lessons list | `/lessons/` | `/en/lessons/` |
| Step 3 of a lesson | `/lessons/01-email/3/` | `/en/lessons/01-email/3/` |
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
  file can add a real 301 too ([DEPLOY.md](DEPLOY.md#old-addresses)).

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
   (a component in `src/components/`, following [DESIGN.md](../DESIGN.md)); it must work without
   JavaScript and pass the browser checks.
5. Document the field in [LESSONS.md](LESSONS.md) and [TRANSLATING.md](TRANSLATING.md).

**A new host:** anything that serves `dist/` works ([DEPLOY.md](DEPLOY.md#other-hosts)).

**Progress sync:** implement `ProgressSyncAdapter` (`src/lib/progress/types.ts`), return it from
`syncAdapter()`, turn on `features.progressSync` ([FORKING.md](FORKING.md)).

## Rules the code keeps (and the checks that hold it to them)

| Rule | Enforced by |
|---|---|
| Nothing language-, brand-, operator- or country-specific in `src/` | fork test (builds a Spanish fork, scans for leaks) |
| `content/en` and `locales/en.json` stay country-neutral (forks copy them) | unit test |
| Same UI keys in every locale | unit test, `i18n:status` |
| A published lesson passes the lesson rules | the build itself, `lessons:check` in the gate |
| No third-party requests, strict CSP, no cookies, storage under `siteId` | `check-dist`, browser tests |
| WCAG 2.2 AA, text ≥ 20px, targets ≥ 48px, no sideways scroll at 320px | Playwright + axe in the gate |
| Media within budget (pictures 120 KB, clips 2 MB / 30 s) | `check:media`, `lessons:check` |
| Exact dependency versions, no install scripts in CI, `npm audit` | `package.json`, CI |
| Licences machine-readable | `reuse lint` in CI |
| Every relative link and `#anchor` in the docs exists | `check:docs` in the gate |
| Lessons ready for every language (same steps and pictures, no words of ours in a picture) | unit test ([LESSONS.md](LESSONS.md#translation-ready-checklist)) |
