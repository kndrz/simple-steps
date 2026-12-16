# Security and privacy audit (2026-12-13)

Independent, read-only audit before going open source. State of `main` at `1075575`, live site
<https://irasmoku.denaskinderis.lt> (GitHub Pages, noindex). Nothing was changed except this file.
Commit ids in this file refer to the development history before the public release (squashed into
the first public commit).

Levels: **blocker** (fix before the public launch / before switching the feature on), **should**
(fix soon), **nice** (when there is time). IDs: `ST` static site, `HD` headers and CSP, `IN` input
and injection, `BE` optional backend, `SC` supply chain and CI, `PR` privacy promises, `RH` repo hygiene.

## Verdict

- **"No data leaves the device" is true for the default config** (`features.progressSync: false`),
  proven locally and on the live site: 68 pages plus the learner flows, 653 requests, every one
  to the site's own origin; no cookies, no IndexedDB, no Cache Storage, no service worker; one
  `localStorage` key. Details under [Verified OK](#verified-ok).
- **Before the public launch:** the live privacy and imprint pages still show placeholders and say
  "we do not transfer data outside the EEA" while the site runs on GitHub Pages (PR-1, PR-2).
- **Before switching the backend on:** two blockers, proved on a throwaway local PocketBase 0.40.6
  with the repo's hooks: oversized uploads (no body limit, slow step check: 3 parallel 26.5 MB
  uploads took the server from 63 MB to 1.33 GB memory) and a race that lets parallel guesses
  beat the "5 tries per code" limit (BE-1, BE-2). Four backend claims in `SECURITY-MODEL.md` /
  `ROPA.md` are false or incomplete (BE-2, BE-3, BE-6, BE-9).
- No secrets in the tree or in any of the 389 commits; Actions pinned and least-privilege.

| Area | blocker | should | nice |
|---|---|---|---|
| Static site (ST, HD, IN) | 0 | 4 | 6 |
| Backend, optional (BE) | 2 | 5 | 8 |
| Supply chain and CI (SC) | 0 | 1 | 4 |
| Privacy promises (PR) | 1 | 3 | 2 |
| Repo hygiene (RH) | 0 | 1 | 1 |

## Status after the fixes (hardening pass, 2026-12-13)

✅ fixed (commit) · ⏳ open, with the reason. Every blocker and should item is fixed. The gate now
proves the default promise on every build (`tests/e2e/privacy.spec.ts`: every page, no other
origin, no cookie, storage only on the allow-list in `SECURITY-MODEL.md`, no CSP or Trusted Types
violation).

| ID | Level | Status |
|---|---|---|
| ST-1 | nice | ✅ 994f633: privacy § 2 names learners, picture, ticks, dates and the `sessionStorage` flag (lt + en); sync keys in SECURITY-MODEL's allow-list |
| HD-1 | should | ✅ 0a2735e (frame guard in every page's `<head>`, browser test), a70920a (DEPLOY.md "Security headers"). ⏳ real headers (`nosniff`, HSTS, `frame-ancestors`) need a host that sends them: the planned EU host |
| HD-2 | nice | ✅ 775c948: QR built with `createElementNS`, `require-trusted-types-for 'script'` in the CSP, `check-dist` requires it |
| HD-3 | nice | ✅ e7d380a (wording per host), 20877ae (`zizmor` job in CI) |
| HD-4 | nice | ✅ caa9c8f: robots.txt always allows crawling; a test build relies on the noindex meta and has no sitemap |
| IN-1 | should | ✅ 83f5a1f (raw HTML rendered as text, placeholder values escaped), d234a13 (`lessons:check` fails on raw HTML in lessons and pages) |
| IN-2 | should | ✅ d234a13: outside links `https:` / `mailto:` / `tel:` only (bare `http://` and `www.` fail), every outside host listed per lesson |
| IN-3 | should | ✅ 7b3b766: ≤ 4 KB, unknown lessons and extra steps dropped, "Add the progress from this card?" before anything is stored |
| IN-4 | nice | ✅ 7b3b766: broken escapes return "this card link does not work", no script error |
| IN-5 | nice | ✅ 64e9d92: one `jsonForScript()` for every JSON block |
| BE-1 | blocker | ✅ 903f719, 138d579: body limits 2 KB / 16 KB / 256 KB, > 500 steps refused before the loop, linear checks, `mem_limit` + `pids_limit` |
| BE-2 | blocker | ✅ 903f719: find, compare and count in one transaction (also the send limit); sync-e2e: 10 parallel wrong guesses → exactly 5 checked |
| BE-3 | should | ✅ 903f719, cffce3c: lookup is `POST /api/ss/snapshot/find` with its own limit; `GET`/`HEAD` gone |
| BE-4 | should | ✅ 138d579, fc0b6b7: nginx `X-Forwarded-For $remote_addr` (Caddy default) documented. ⏳ IPv6 /64 grouping: PocketBase's limiter cannot group by network; the per-email and site-wide caps do not depend on IPs |
| BE-5 | should | ✅ 903f719: no new codes for 24 h after 15 wrong tries per email; site-wide cap 300 code emails an hour, logged |
| BE-6 | should | ✅ 903f719: POST lookup, logs only warnings and errors; ROPA + privacy page say what they hold (fc0b6b7, 994f633) |
| BE-7 | should | ✅ 903f719: 404 for everything outside `/api/ss/*` and `/api/health` (except the operator via SSH tunnel); PocketBase's own flows answer 204 |
| BE-8 | nice | ✅ cffce3c: `POST /api/ss/logout` ends the login key on the server |
| BE-9 | nice | ✅ 903f719, 9840f3f: cards keep no times, server checks the code format, delete question says cards survive until unused for `inactiveAccountMonths` |
| BE-10 | nice | ✅ 138d579: no admin password in env or command line; first admin via the one-time setup link over the SSH tunnel |
| BE-11 | nice | ✅ 138d579: `PB_ENCRYPTION_KEY` |
| BE-12 | nice | ✅ 138d579: images by digest, Dependabot `docker`. ⏳ apk packages unpinned: Alpine drops old versions, pins would break rebuilds |
| BE-13 | nice | ✅ 903f719: `hasOwnProperty` |
| BE-14 | nice | ✅ 903f719: HMAC with `CODE_HASH_SECRET` (plain SHA-256 + start-up warning without it) |
| BE-15 | nice | ✅ 903f719: export includes `updated`, `warned_at`, login-code rows (no hash) |
| SC-1 | should | ✅ a70920a: `PAGES_DEPLOY_KEY` read from the Environment `pages` (main only), no secret passed from ci.yml. ⏳ the owner moves the secret in the repo settings (DEPLOY.md step 4) |
| SC-2 | nice | ✅ 20877ae: `reuse==6.3.0` |
| SC-3 | nice | ✅ 20877ae: `.npmrc` `save-exact`, `ignore-scripts` |
| SC-4 | nice | ✅ f47d1b1: `overrides: css-what 8.1.0`, `npm audit` 0 |
| SC-5 | nice | ✅ c6f7b16: cached archive checked against `binaries.json` on every run |
| PR-1 | blocker (launch) | ✅ 994f633: a public build stops on template operator/host values; the NOINDEX test build's privacy, imprint, terms and accessibility pages say "test site" instead of fake details. ⏳ the real operator identity is the owner's to give before launch |
| PR-2 | should | ✅ 994f633, 4e24b70: transfer and retention sentences from `legal.hostingProvider` / `emailProvider` (`outsideEEA`, `safeguard`, `logRetentionDays`, `privacyUrl`); our config: GitHub, Inc., USA, EU-US Data Privacy Framework; `setup --github-pages` fills it in |
| PR-3 | should | ✅ a60974d: words only on "Make the words"; opening the card page sends nothing (test) |
| PR-4 | should | ✅ 9840f3f, 994f633: "deleted from the server now, from backups within 30 days"; the email sender's delivery log named on the privacy page and in ROPA |
| PR-5 | nice | ✅ 27a7490: "Your progress is not sent anywhere: it stays on this device" |
| PR-6 | nice | ✅ fc0b6b7: "beginners of any age" |
| RH-1 | should | ✅ e7d380a: fallback contact placeholder + "ask for a private channel" in .github/SECURITY.md. ⏳ switching on private vulnerability reporting is a repo setting (maintainers, at the public switch) |
| RH-2 | nice | ✅ before the public release: maintainer notes and roadmap moved out of the repo, `AGENTS.md` made generic, history squashed into one public commit |

## 1. Static site (default config)

### Data flow and storage

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| ST-1 | nice | The privacy page lists "steps seen + profile names" as what stays on the device; storage also holds the "I did it" ticks, the chosen picture, creation dates, and a per-visit flag in `sessionStorage`. All stay on the device, so this is completeness, not a leak. | `src/lib/progress/local.ts:4-9,136-150`, `src/scripts/learner.ts:42-54`, `content/en/pages/privacy.md` § 2 | Name all of it in § 2 (and `:sessions:v1`, `:card:v1` in the sync block). |

### Headers, CSP, clickjacking

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| HD-1 | should | GitHub Pages ignores `public/_headers` and sends **no** security headers: no `frame-ancestors`/`X-Frame-Options` (the site can be framed; clickjacking of "Delete my progress", later "Delete my account"), no `nosniff`, no HSTS (a first plain-`http` visit can be stripped before Pages' 301), no `Permissions-Policy`. Pages also sends `access-control-allow-origin: *` (harmless here: public pages, no credentials). | `curl -sI https://irasmoku.denaskinderis.lt/lt/` (only `server: GitHub.com`, cache headers, ACAO `*`); `http://` → `301 https://`; an `<iframe>` of the live `/lt/progress/` on another page loads with its 4 buttons usable | For the public launch pick a host that applies `_headers` or the nginx block in `docs/DEPLOY.md` (EU host is already planned). Until then: a 3-line bundled frame-buster module (CSP-safe, no inline) on pages with destructive buttons: `if (window.top !== window.self) document.body.hidden = true`. |
| HD-2 | nice | The meta CSP is strict and correct (`default-src 'self'`, no `unsafe-*`, `connect-src 'self'`, `object-src`/`frame-src`/`worker-src 'none'`, `base-uri`/`form-action 'self'`, scripts by hash), but could add `require-trusted-types-for 'script'` (works in a meta tag). The only DOM HTML sink is the QR SVG. `frame-ancestors`, `report-uri`, `sandbox` do not work in meta (correctly left out). The meta tag comes after `<title>`/`<link>` tags; nothing user-controlled is above it, so this is fine. | `astro.config.ts:54-68`; `src/pages/[lang]/card.astro:125` | Build the QR with `createElementNS` (no `innerHTML`) and add `require-trusted-types-for 'script'`; a gate test asserts it. |
| HD-3 | nice | `SECURITY-MODEL.md` says `frame-ancestors 'none'`, `nosniff`, `no-referrer` come from "meta on every page + `_headers`": only `no-referrer` is a meta tag; the other two exist only where `_headers` is read (not on Pages). It also lists `zizmor` as a check, but no workflow runs it. | `docs/SECURITY-MODEL.md` § 1 rows 3 and 8; `.github/workflows/*.yml` | Fix the wording; add a `zizmor` job (today: 0 medium/high findings, see Verified OK). |
| HD-4 | nice | `NOINDEX` writes both `robots.txt: Disallow: /` and `<meta name="robots" content="noindex">`. A crawler blocked by robots.txt never reads the meta, so linked URLs can still show up in results. | live `/robots.txt`; `scripts/prepare-pages.mjs:19-36` | Keep the meta (or `X-Robots-Tag` header where possible), allow crawling in robots.txt while testing. |

### Injection (XSS), redirects, links

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| IN-1 | should | Lesson and page Markdown is rendered with `marked` defaults, so **raw HTML passes through** to `set:html` (step text, tips, warnings, short version, intro, legal pages). The CSP stops scripts, and `check-dist` stops external `src`, handlers, `style=""`, `javascript:` and external meta-refresh, but a raw `<a href="https://scam…">`, a fake button, hidden text or a same-origin `<meta http-equiv="refresh">` would still render. Raw `<a>` also **skips the `lessons:check` link rule**, which only parses Markdown links. `{{placeholder}}` values are inserted unescaped. Lessons come from contributor pull requests and the audience is the one scams target. | `src/lib/content.ts:164-174`, `src/lib/template.ts:41-47`, `src/lib/lesson-check.ts:42-46`; `marked.parse('<a href="https://scam.example">Bank</a> <meta http-equiv="refresh" …>')` returns both tags unchanged (marked 18.4.1); no raw HTML in today's content (`grep '<[a-z]' content/*/lessons/*/index.md` = 0) | Escape or drop HTML tokens in `marked` (`renderer.html`) and make `lessons:check` fail on raw HTML in lessons and pages; HTML-escape placeholder values. |
| IN-2 | should | External links in lessons are not checked at all: `http://`, any domain and any `mailto:`/`tel:` pass silently. `SECURITY-MODEL.md` says "links in lessons are checked by `lessons:check`"; that is true only for `lesson:`/`page:` links. | `src/lib/lesson-check.ts:43,98` | Allow only `https:` (+ `mailto:`, `tel:`); have `lessons:check` print every external domain per lesson so reviewers see new ones; optional allow-list per language. |
| IN-3 | should | The restore link (`/restore/#p=…`, QR on the printed card) is checked for syntax but **not size-limited**, accepts lesson ids this site does not have, and is merged **without asking**. Measured: a crafted 1.8 MB link froze the tab for 21.6 s and wrote 391 KB of junk progress (200 fake lessons × 500 steps) into `localStorage`; with sync on, `syncInBackground()` would push it to the server. Union merge means it can add but never remove progress. | `src/lib/progress/card.ts:41-58`, `src/pages/[lang]/restore.astro:59-75`; probe script below | Reject `text.length > 4096` (a QR holds ≤ 2.3 KB), drop ids not in the site's lesson list and steps beyond the lesson's real count, ask "Add this progress for {name}?" before merging. |
| IN-4 | nice | `decodeProgress` runs `decodeURIComponent` on a value `URLSearchParams` already decoded: `#p=v1%25` throws "URI malformed" uncaught, the hash is never cleared and the rest of the restore script (word-code form) does not start. | `src/lib/progress/card.ts:43`; probe: `pageerror: URI malformed` | Drop the second decode, or `try { … } catch { return null }`. |
| IN-5 | nice | Two JSON data blocks are not `<`-escaped, unlike `PageData.astro`: the home page lesson list (lesson titles) and the site settings. A title containing `</script>` would end the block and turn the rest into HTML (the CSP would still block scripts). Settings values are regex-validated, so only the home block is reachable, and only through content. | `src/pages/[lang]/index.astro:29-37,112`, `src/layouts/Base.astro:50-54,85`; safe version `src/components/PageData.astro:12` | Use `PageData` (or the same `.replace(/</g, '\\u003c')`) for both. |

## 2. Optional backend (`server/`, `deploy/`)

Off by default and not deployed anywhere. Method: code reading, then the pinned PocketBase 0.40.6
with the repo's hooks in a throwaway copy under `/tmp` (stopped afterwards); the 5 server-related
unit test files pass (31 tests). Blocker here = fix before `features.progressSync` goes on in production.

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| BE-1 | blocker | **No request body limit on `/api/ss/*`** (PocketBase's default, 32 MB, applies), and the step check is quadratic (`indexOf` per step) and runs before the row cap. Without logging in: one 15 MB card upload took 15 s of CPU; 3 parallel 26.5 MB uploads ran about 120 s each and server memory went from 63 MB to 1.33 GB. Compose sets no memory limit. | `server/pb_hooks/main.pb.js:15-22`; `server/pb_hooks/lib/core.js:98-115` (cap checked after the loop); `deploy/docker-compose.yml` | `$apis.bodyLimit(16384)` on the snapshot routes, about 256 KB on progress; reject `seenSteps.length > 500` before the loop and dedupe with a `Set`/object; `mem_limit` and `pids_limit` in compose. |
| BE-2 | blocker | **"5 tries per code, then dead" breaks under parallel requests.** `verifyCode` reads the codes, compares, then saves each row's `tries + 1` separately, outside a transaction. 300 parallel wrong guesses got up to 12 guesses checked against one code (2 cores). The per-email send limit in `requestCode` has the same read-then-write pattern (not reproduced). | `server/pb_hooks/lib/app.js:180-199`, `app.js:133-154` | Find, compare and increment inside `app.runInTransaction` (`tx.findRecordsByFilter`), or an atomic `UPDATE … SET tries = tries + 1 WHERE tries < 5` and compare only the rows it updated. |
| BE-3 | should | **`HEAD` skips the card-lookup limit.** The limit label names `GET /api/ss/snapshot/`, but Go routes `HEAD` to the GET handler, so `HEAD` falls under the general `/api/ss/` rule (300 a minute). 120 `HEAD`s from one IP got no 429; the real code answered 200, so it works as a guessing oracle. | `server/pb_hooks/lib/core.js:20-21`; `main.pb.js:22` | Label without a method (`/api/ss/snapshot/`) before `/api/ss/`; better, make the lookup a `POST` with the code in the body (also fixes BE-6). |
| BE-4 | should | **Per-IP limits are easy to spread:** IPv6 addresses are not grouped (35 lookups from one /64, no 429), and `X-Forwarded-For` is trusted as sent, so a proxy that does not overwrite it (nginx's default) lets clients pick their IP. Limits live in memory and reset on restart. | `server/pb_hooks/lib/app.js:84-86`; `deploy/.env.example:22` | Document `proxy_set_header X-Forwarded-For $remote_addr;` (and the Caddy equivalent); group IPv6 by /64 if the limiter allows; rely on BE-5. |
| BE-5 | should | **No daily or site-wide caps.** Per email: 5 codes an hour × 5 tries = 25 guesses an hour, forever: about 0.06 % a day, about 20 % a year for a sustained attack, with 120 mails a day landing in the victim's inbox. Wrong guesses also kill the victim's live codes (lockout). Codes go to any typed address. | `server/pb_hooks/lib/core.js:10-13`; `app.js:123-130,192-199` | Cap failed tries per email per 24 h, then refuse codes for that email for 24 h; a site-wide cap on code emails per hour with a log alert. |
| BE-6 | should | **Request logs hold more than documented:** User-Agent, referer and the full URL, so card word codes (in the `GET` path) are logged. Confirmed in `auxiliary.db` → `_logs`. The docs say "path, status, time; no IP, no account id". | `docs/ROPA.md` row 5; `docs/SECURITY-MODEL.md` § 2 "Request logs"; `main.pb.js:22` | Lookup by `POST`; turn request logs off or have the proxy drop the User-Agent; update ROPA and the privacy page. |
| BE-7 | should | **PocketBase's own `request-verification` route tells whether an email has an account:** the hook throws 403 for an existing user, unknown emails get 204. `auth-refresh` and `realtime` also answer. Only the Caddy path allow-list in `FORKING.md` hides them; the container itself also serves the dashboard `/_/` (200). | `server/pb_hooks/main.pb.js:43-46`; `docs/FORKING.md` § "Turn on saving progress" (proxy block) | Answer `e.noContent(204)` instead of throwing; a `routerUse` middleware that returns 404 for everything outside `/api/ss/*` and `/api/health` (superuser and `/_/` only from localhost). |
| BE-8 | nice | Logging out does not end the session on the server: tokens last 90 days, and refresh issues a new one without ending the old. (Deleting the account does end them: tested, 401.) | `server/pb_migrations/1765620000_simple_steps.js:30`; `app.js:218-221`; `src/lib/progress/pocketbase.ts:86-88` | `POST /api/ss/logout` that calls `refreshTokenKey()` and saves. |
| BE-9 | nice | Cards also store lesson timestamps (ROPA says "finished steps only"); cards cannot be deleted and **survive account deletion**, while the delete dialog says "we delete … your saved progress". The server accepts any code the client picks (`a-b-c` → 201). | `server/pb_hooks/lib/core.js:109-110`; `docs/ROPA.md` row 4; `locales/en.json:211` | Strip times for cards; say that printed-card copies stay until unused for `inactiveAccountMonths` (or delete them with the account); check the code format on the server. |
| BE-10 | nice | The superuser password is passed on the command line (visible in `ps`) and stays in the environment. With no superuser, PocketBase prints a setup-token link in the container logs at first start. | `server/entrypoint.sh:20-21` | Create the superuser once through the SSH tunnel; drop the automatic upsert. |
| BE-11 | nice | The SMTP password is stored in plain text in the settings in `data.db`, so it is in every backup. | `server/pb_hooks/lib/app.js:71` | `serve --encryptionEnv=PB_ENCRYPTION_KEY`. |
| BE-12 | nice | Base images pinned by tag only (`alpine:3.25.0`, `axllent/mailpit:v1.35.1`), apk packages unpinned; Dependabot does not watch the Dockerfile or `server/binaries.json`. | `server/Dockerfile:3`; `deploy/docker-compose.yml:41`; `.github/dependabot.yml` | Pin by `@sha256:` digest; add a `docker` ecosystem to Dependabot; keep the monthly PocketBase check. |
| BE-13 | nice | `lang: "constructor"` gives a 502 every time: the language lookup also matches built-in object keys. | `server/pb_hooks/lib/core.js:201` | `Object.hasOwn` / `hasOwnProperty`. |
| BE-14 | nice | The code hash is plain SHA-256 without a secret, so a leaked hash falls to 10⁶ offline tries. Small matter: the same database holds the token signing secrets. | `server/pb_hooks/lib/app.js:92` | HMAC with a secret from the environment; encrypted backups matter more. |
| BE-15 | nice | The export leaves out the user's login-code rows, `warned_at` and `updated`. | `server/pb_hooks/lib/app.js:267-280` | Include them (Art. 15 / 20 completeness). |

Backend claims that are false or incomplete today: "5 tries … then dead" (BE-2); "30 lookups per IP
per 10 minutes" (BE-3); what the request logs hold (BE-6); cards hold "finished steps only" (BE-9);
"the admin dashboard is not reachable from outside" and "switched off in hooks (403)" hold only
behind the `FORKING.md` proxy allow-list, and the 403 itself reveals accounts (BE-7).

## 3. Supply chain and CI

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| SC-1 | should | `PAGES_DEPLOY_KEY` is a **repository** secret. Once the repo is public with more collaborators, a workflow pushed on any branch by anyone with write access can read it, and a leaked key lets someone replace the live site (false instructions for scam-prone learners). | `.github/workflows/ci.yml:59-61`, `deploy.yml:81-108`; `docs/DEPLOY.md` step 4 | Move it to an environment (e.g. `pages-repo`) limited to the `main` branch (optionally with a required reviewer) and add `environment: pages-repo` to the `pages-repo` job. |
| SC-2 | nice | `pipx run reuse lint` installs the newest `reuse` from PyPI on every run (unpinned). Low impact: the job has no secrets and a read-only token. | `.github/workflows/ci.yml:48` | Pin it: `pipx run reuse==<version> lint`. |
| SC-3 | nice | No `.npmrc`: a contributor's `npm install <pkg>` writes a `^` range and runs install scripts, although the project promises exact versions. | repo root (no `.npmrc`); `.github/dependabot.yml:2` | Add `.npmrc` with `save-exact=true` and `ignore-scripts=true` (only `fsevents`, macOS-optional, has a script). |
| SC-4 | nice | `npm audit`: 4 moderate, 0 high/critical. All are `css-what < 8.1.0` (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff) via `astro → svgo → css-select`; build-time only, on our own SVG/CSS, not reachable by visitors. CI fails only on high, which is reasonable. | `npm audit --json`; `npm ls css-what` | `"overrides": { "css-what": "8.1.0" }` if the build stays green, else wait for Astro. |
| SC-5 | nice | `sync-e2e` reuses a cached PocketBase/mailpit binary without checking its SHA-256 again (the hash is checked only on download). In CI the binary comes from `actions/cache`. | `scripts/sync-e2e.mjs:43-50`, `.github/workflows/ci.yml:38-42` | Keep the archive and verify it, or store and verify the binary's hash on every run. |

## 4. Privacy promises vs reality

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| PR-1 | blocker (launch) | **Live** privacy and imprint pages show the template placeholders: operator "Your Name", "Your street 1 …", `hello@example.org`, host "Your hosting provider / Your country". The same page promises "**We do not transfer data outside the EEA**" and "server logs … no longer than 90 days", but the site is served by GitHub Pages (GitHub Inc., USA; Fastly CDN), which logs IP addresses under its own retention. Wrong today for anyone who finds the site; must be fixed before it is announced. | `https://irasmoku.denaskinderis.lt/lt/privacy/`, `/lt/imprint/`; `site.config.yaml:22-36` | Before removing `NOINDEX`: fill `operator.*`; either move to the planned EU host or name GitHub (USA, EU-US Data Privacy Framework) with its retention. Make the deploy fail when `NOINDEX` is off and `operator` still has placeholder values. |
| PR-2 | should | The "no transfer outside the EEA" and "90 days" sentences are hard-coded in `content/en` and `content/lt`, so every fork inherits them, including forks on GitHub Pages, Netlify or Cloudflare (all US companies), which `DEPLOY.md` suggests. | `content/en/pages/privacy.md` § "Who else sees the data" and § 1; same in `lt` | Drive both from config (`legal.hostingProvider.transfer`, `legal.hostingProvider.logDays`) with `{{#if}}` blocks; say in `FORKING.md` that the default text assumes an EU host. |
| PR-3 | should (sync on) | Opening the "print my card" page with the backend on **uploads a progress snapshot** (word code) at once, before anything is printed or pressed. PRINCIPLES #3 says progress stays in the browser "unless they ask to save it". The privacy page does describe the word code, so it is disclosed, but not asked for. | `src/pages/[lang]/card.astro:128-153` | Make the word code on a press ("Make a word code") or on print; until then the QR (no upload) covers the card. |
| PR-4 | should (sync on) | After "Delete my account" the page says "We no longer keep your email address". Backups (required by the operator checklist) and the email sender's logs keep it for their own retention. | `locales/en.json` `save.accountDeleted`; `docs/SECURITY-MODEL.md` operator checklist | Say "deleted now; gone from backups within N days", and put backup and email-log retention in the privacy page and `ROPA.md`. |
| PR-5 | nice | "Nobody sees your progress: it stays on this device" is true online; on a shared device the others can see it (accepted by design). | `locales/en.json` `home.private` | Optional: "It is not sent anywhere: it stays on this device." |
| PR-6 | nice | `ROPA.md` says "Learners are older people", which goes against the audience rule (any adult beginner). | `docs/ROPA.md` DPIA line | "Learners are beginners of any age". |

The claims that **are** true for the default config: "No account and no password", "Nobody sees
your progress: it stays on this device", "Free. No ads, no tracking", "Names stay on this device
only", "nothing is sent to us" (card), "This website uses no cookies", "no embeds from other
companies (such as video players or web fonts)". See Verified OK.

## 5. Repo hygiene for going public

| ID | Level | Finding | Evidence | Fix |
|---|---|---|---|---|
| RH-1 | should | `.github/SECURITY.md` points to GitHub's "Report a vulnerability" button, which only exists once **private vulnerability reporting** is switched on in the repo settings (off by default). There is no fallback contact for the project itself. | `.github/SECURITY.md` § Reporting | When the repo goes public: Settings → Code security → Private vulnerability reporting: on. Optionally add a project (not personal) security address. |
| RH-2 | nice | Internal paths and tool names of the maintainer's machine are in the tree (no secrets). | maintainer notes, roadmap, `AGENTS.md` | Accept, or move machine-specific notes out of the public repo. |

## Verified OK

What was proved safe, and how.

**Static site, default config**
- **No third-party requests, locally and live.** Playwright visited all 68 built pages, a 404, and the
  flows (7 lesson steps with "I did it" ticks, Who is learning, the card page, restore from
  `#p=`), first against `dist/` served on `127.0.0.1`, then against the live site: 653 requests
  each (81 documents, 161 stylesheets, 162 fonts, 92 images, 154 scripts, 3 caption tracks), **one
  origin**, 0 CSP violations (a `securitypolicyviolation` listener logged none).
- **No cookies**: `context.cookies()` = `[]`, `document.cookie` = `""`. No IndexedDB databases, no
  Cache Storage, no service worker registrations.
- **Storage written** (all under `<siteId>:`):
  `simple-steps:progress:v1` in `localStorage`: learners (`id`, `label`, optional `emoji`,
  `createdAt`) and per learner the lessons (`seenSteps`, `doneSteps`, `finishedAt`, `updatedAt`),
  so "continue where you stopped" works; `simple-steps:who-asked` in `sessionStorage` (set when a
  learner is picked): on a shared device, ask "who is learning?" once per visit. Only with sync on:
  `:sessions:v1` (login key) and `:card:v1` (last word code). Nothing else in the code
  (`grep localStorage|sessionStorage|indexedDB src/`).
- **CSP on every page** (meta, checked by `check-dist`): no `unsafe-inline`/`unsafe-eval`, no
  wildcards, `connect-src 'self'` (plus only the backend origin with sync), inline scripts only by
  hash, no inline handlers, `style=""` or `javascript:` links. Live pages carry the same policy.
- **`no-referrer`** meta on every page; the 4 external links in `dist/` (W3C, the data protection
  authority, Creative Commons ×2) are plain `<a>` without `target="_blank"`, so no Referer leak and
  no tabnabbing.
- **No DOM injection of user data**: learner names and lesson titles go through `textContent`
  (`src/scripts/home.ts`, `learner.ts`, `who-page.ts`, `card.astro`); the only `innerHTML` is the QR
  SVG, built from numbers plus an escaped label (`card.ts` `qrSvg`); the progress link sits only in
  the QR data.
- **No open redirect**: the root page's meta refresh goes to a fixed build-time path; no page reads a
  `?next=`-style parameter. The work-in-progress legacy redirect of the address change
  (`src/pages/[legacy]/[...rest].astro`) appends `location.search + location.hash` to a build-time,
  same-origin `href`, which cannot change the origin.
- **"Send this step"** uses the device's share sheet or the clipboard with the page URL minus its
  fragment; the site sends nothing.
- **Config cannot inject**: `siteId` is `^[a-z0-9-]+$`, `backend.url` must match a strict
  https-only pattern (`src/lib/config.ts:15-19,65`), so the settings JSON cannot break out.
- **Images**: none of the 84 PNG/WebP files has EXIF, XMP or text chunks (chunks parsed, not
  grepped); the Google sign-up screenshots use a made-up persona.

**Supply chain and CI**
- Every action pinned to a full commit SHA; workflow-level `permissions: contents: read` (ci) and
  `{}` (deploy), widened per job only where needed; `persist-credentials: false`; no
  `pull_request_target`; `npm ci --ignore-scripts` in every CI install; the job that runs npm code
  has no secrets; the deploy key is only in the job that runs no project code, GitHub's SSH host
  key is pinned, `vars`/`secrets` reach shell only through `env:` (no template injection).
- `zizmor 1.33.1` (offline, also the pedantic persona): 0 high, 0 medium; only style hints
  (`self-repository`, undocumented permissions).
- `package-lock.json` v3: 378 packages, all from `registry.npmjs.org` with `sha512` integrity, no git
  or URL dependencies, one install script (`fsevents`, macOS-optional, never run in CI).
- Dependabot: npm and Actions weekly, grouped, 7-day cooldown.
- PocketBase and mailpit for the tests are pinned by version and SHA-256 per platform
  (`server/binaries.json`).

**Secrets and history**
- `gitleaks 8.30.0` (release checksum verified) over **all refs (389 commits)** and over the working
  tree: **0 findings**. A regex sweep of `git log -p --all` for private keys and common token
  formats (GitHub, OpenAI-style, AWS, Slack, Google): **0**. No `.env`, key, certificate or
  database file is tracked.
- Every commit is authored with the GitHub `noreply` address; the maintainer's personal email
  occurs 0 times in tree and history.

**Optional backend** (code plus the throwaway PocketBase run)
- Login code: CSPRNG (`$security.randomStringWithAlphabet`, `app.js:148`), constant-time compare
  (`$security.equal`, `app.js:191`), 10-minute expiry, single use, dead after 5 tries when guesses
  come one at a time (parallel: BE-2).
- No account enumeration on the site's own routes: the code request answers 200 for new and existing
  emails alike, verify answers "expired" for both (`app.js:178,188`); the user row made for an unknown
  email is purged after 1 day (`app.js:345`, tested).
- Per-email limits (1 a minute, 5 an hour) are counted from database rows, so they survive restarts
  (`app.js:133-146`); per-IP limits use the rightmost `X-Forwarded-For` (`useLeftmostIP = false`) and
  gave a 429 after 30 lookups.
- CORS: `--origins=$SITE_ORIGIN` covers every route (`entrypoint.sh:24`); other origins get no CORS
  header; the client sends `credentials: 'omit'` (`pocketbase.ts:42`).
- Generic API closed: every collection rule is `null`; records, create and batch → 403; password,
  OTP, OAuth2, password reset and email change → 403/400 (all tested); batch API off.
- Delete cascades to progress and codes (0 orphan rows; both old tokens → 401). Export returns only
  the caller's rows (`app.js:225`).
- Cards: CSPRNG with rejection sampling (`src/lib/progress/card.ts:82-87`); real keyspace English
  320³ × 90 ≈ 2.95 billion, Lithuanian 281³ × 90 ≈ 2.0 billion (a unit test keeps ≥ 256 words,
  `tests/unit/content.test.ts:220-224`); an existing card cannot be overwritten (409 + unique index);
  ≤ 8 KB.
- Input: lesson id pattern, steps 1-500, ≤ 200 lessons, ≤ 5000 rows per request and in total;
  emails lower-cased, 6-254 characters, no whitespace, line breaks or `"<>`. No mail header
  injection: subject and headers hold only template text and digits; HTML templates escaped at
  build time (`scripts/lib/emails.mjs:15-16,40`).
- Purge: daily 03:30 (`main.pb.js:25`); run by hand it removed expired codes, unverified sign-ups
  after 1 day and idle cards; it warns 30 days ahead and deletes no sooner than 14 days after the warning.
- Logs: `logIP = false`, `logAuthId = false`, 7 days (`app.js:80-82`, confirmed in the saved
  settings); the hooks never log codes.
- Container: uid 10001, read-only root filesystem with tmpfs, all capabilities dropped,
  `no-new-privileges`, health check, ports on `127.0.0.1`; mailpit only in the `dev` profile;
  PocketBase zip checked by SHA-256 (`Dockerfile:18`); `.env.example` holds no real values; no
  secrets baked into the image.
- Client: sends only the email (+ email language), the code and step data; learner names never
  leave the device. With `progressSync: false`, `syncAdapter()` returns `null` and nothing is
  fetched (`src/lib/progress/index.ts:51-60`); `connect-src` names the backend only when sync is on
  (`astro.config.ts:9,59`).

## How to reproduce

```bash
npm ci && npm run build
# serve dist/ on 127.0.0.1, then with Playwright: visit every dist/**/index.html, record
# context.on('request'), add a 'securitypolicyviolation' listener, read context.cookies(),
# localStorage/sessionStorage keys, indexedDB.databases(), caches.keys(),
# navigator.serviceWorker.getRegistrations(); repeat with the live URL.
curl -sI https://irasmoku.denaskinderis.lt/lt/           # headers on GitHub Pages
npm audit --json
uvx zizmor --offline --persona pedantic .github/workflows/
gitleaks git --redact --log-opts=--all . && gitleaks dir --redact .
# IN-3 / IN-4 probes: open /lt/restore/#p=v1%25 (uncaught "URI malformed"), and
# /lt/restore/#p=v1~l0=1-500,1-500,…~l1=… (200 lessons × 1500 ranges, 1.8 MB): 21.6 s frozen, 391 KB stored.
```
