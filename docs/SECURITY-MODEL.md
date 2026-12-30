# Security and privacy model

What we protect, from whom, and how. Two parts: the static site (always) and the optional
progress backend (only when `features.progressSync: true`). Report problems: [SECURITY.md](../.github/SECURITY.md).

## 1. The static site (default)

**Assets:** the learner's trust, their browsing (which lessons they read), the little they store on
their own device (learner labels, pictures, finished steps), and the integrity of the lesson text
(a changed step could send someone to a scam).

| Threat | Defence | Checked by |
|---|---|---|
| Tracking by third parties (CDNs, fonts, embeds, analytics) | Nothing is loaded from another server; fonts and media are self-hosted; no analytics code exists | `check-dist` (HTML + bundled JS/CSS), CSP, browser test that loads **every page** and fails on any request to another origin (`tests/e2e/privacy.spec.ts`) |
| Script injection (XSS) through content, translations or config | Rendered at build time; Markdown shows raw HTML as text and `{{placeholder}}` values are HTML-escaped; JSON data blocks escape `<`; the CSP has no `'unsafe-inline'`/`'unsafe-eval'`, every inline script is hash-pinned, and **Trusted Types** (`require-trusted-types-for 'script'`) make the browser refuse HTML strings in `innerHTML` & co. (the code has none: the QR code is built with `createElementNS`); no `onclick=""`, `style=""` or `javascript:` | `check-dist` → `cspProblems`, unit tests, the every-page browser test (no CSP / Trusted Types violation) |
| A drawing that is more than a drawing (`.svg` opened by its own address is a document of this site, and no page's CSP covers it) | Every published drawing holds shapes, words and colours only: no script, no link, no other file, each tag written the plain way; a kind of file the site does not know stops the build's check | `check-dist` → `drawingProblems`, `strangeFiles`, `tests/unit/scan.test.ts` |
| Being framed (clickjacking) | Where headers work: `frame-ancestors 'none'` + `X-Frame-Options: DENY` (`public/_headers`, nginx block in [DEPLOY.md](DEPLOY.md)). On GitHub Pages (no headers): `frame-guard.js` in every page's `<head>` hides the page inside another site's frame | `tests/unit/headers.test.ts`, browser test "inside another site's frame" |
| MIME sniffing, plain-http first visit, browser features | `nosniff`, HSTS, `Permissions-Policy` **only where `_headers` / server config is read**; GitHub Pages cannot send them (accepted until the EU host) | `tests/unit/headers.test.ts` |
| Referrer leaks | `<meta name="referrer" content="no-referrer">` on every page (works on every host) | `check-dist` |
| Cookies / consent banners | The site sets none; storage is only the allow-list below | `tests/e2e/privacy.spec.ts` |
| Two forks on one domain reading each other's data | Every storage key starts with the fork's `siteId` | same test |
| A tampered lesson (scam link, fake button, wrong instructions) | Lessons go live only through a reviewed pull request (`status: review` → `published`), the gate and a maintainer approval; `lessons:check` finds links and tags with the reader that builds the page (`marked`), so no way of writing one passes unseen. It fails on raw HTML in lessons and pages; an outside link is a whole `https:` address (no user name, no port), `mailto:` or `tel:`, and its words never name another site than it opens (nor does an "Open …" key); internal links must be `lesson:` / `page:`. For the reviewer the gate's log lists every outside site and the lessons that lead to it, the rare ones first | [LESSONS.md](LESSONS.md), `tests/unit/lesson-check.test.ts`, `tests/unit/open-link.test.ts` |
| A crafted progress-card link (`/restore/#p=…`) | At most 4 KB (a QR code holds ≤ 2.3 KB; the site never makes a card over 1.8 KB), only lessons and steps this site has, and nothing is added before the learner presses "Yes, add it" (words typed from a card get the same question); broken links say so without a script error | `tests/unit/card.test.ts`, `tests/e2e/progress.spec.ts`, `tests/e2e-sync/card.spec.ts` |
| Fake operator details on a public site | A public build (no `NOINDEX=true`) stops while `site.config.yaml` has template values; a test build's legal pages say "test site" instead | `tests/unit/config.test.ts`, `tests/e2e/legal.spec.ts`, fork test |
| A malicious or hijacked dependency | Exact versions + lockfile, `npm ci --ignore-scripts`, `.npmrc` (`save-exact`, `ignore-scripts`), `npm audit --audit-level=high` in CI, Dependabot weekly (npm, Actions, Docker) with a 7-day cooldown, few runtime dependencies (Astro, marked, yaml, uqr, fonts, icons); PocketBase and mailpit pinned by SHA-256, checked on every run | CI |
| A leaked deploy secret / poisoned CI | Actions pinned by commit SHA, `permissions:` least privilege per job, `persist-credentials: false`; the job that runs npm code has no secrets and read-only access; the deploy key is a secret of the GitHub Environment `pages` (main branch only), seen only by the publish job, which runs no project code (write access to the Pages repo only) | `zizmor` in the gate (`check:workflows`, in the image), review |

### What the browser stores (allow-list)

The gate loads every page of the default build plus the learner flows and fails on any key that is
not in this table, on any cookie, IndexedDB database, Cache Storage entry or service worker, and on
any request to another origin (`tests/e2e/privacy.spec.ts` reads this table). `<siteId>` comes from
`site.config.yaml`, so two forks on one domain never share data. "sync" rows exist only with
`features.progressSync: true`.

| Storage | Key | What it holds | When |
|---|---|---|---|
| `localStorage` | `<siteId>:progress:v1` | Learners on this device (id, label they typed, picture, created date) and per learner: steps seen, "I did it" ticks, finished and last-changed dates; per finished lesson, which of its steps came in after it was finished (`added`, `moves.ts`: we do not ask for those; never synced, and a card says only that the lesson is finished); per lesson, how many quick look backs were opened (1 to 3) and when the last one was (`lookBack`, `look-back.ts`: written when the learner opens one, so the next waits a week or a month; never synced, printed or under a word code; `features.lookBack: false` writes no new one; one kept before stays until the progress is deleted, and the privacy notice still names it); the ids of the step renumberings already applied (`moves.ts`) | always |
| `sessionStorage` | `<siteId>:who-asked` | "Who is learning?" was answered in this visit (`1`); gone when the tab closes | always |
| `sessionStorage` | `<siteId>:progress:tab` | This tab's ticket: two random ids, the generation of the progress and the learner the tab last worked for, so a tab that loads again after "Delete my progress" or a learner change, or goes Back to a lesson after its own deletion, writes nothing by itself (`local.ts`); gone when the tab closes | always |
| (none) | the learner's own screenshot | `proof: true` (lesson 31): the picture they pick or paste is read in the browser as a `data:` URL (FileReader) and shown on the page; never sent, never stored, gone when the page closes (`src/scripts/proof.ts`); the image policy stays `img-src 'self' data:` | always |
| `sessionStorage` | `<siteId>:detour` | The steps a learner left to learn a skill in another lesson (`detour:`, or "How do I take a screenshot?" in "Stuck?"), the first one first: for each, that lesson's id, the step's page, its number and its title, for the key back, and whether it was left from "Stuck?" (so the step says what to do once back); gone when they are back by that key, go on to another lesson, or the tab closes (`src/scripts/detour.ts`). Nothing is kept anywhere else when storage is switched off | always |
| `localStorage` | `<siteId>:device:v1` | Per learner, the device they said they have on a lesson's "Which device do you have?": one phone (`android`, `iphone`), one computer (`windows`, `mac`, `chromebook`), so the next lessons open its steps without asking (`src/lib/progress/my-device.ts`), and the kind they answered on the start flow's "What will you learn on?" (`phone`, `computer`), so that question shows that kind first; written when they press a device or a start answer, or when the steps they already saw tell it (progress from before this was kept, `fromProgress`); never synced, printed or under a word code; forgotten with the learner or their progress | always |
| `localStorage` | `<siteId>:come-back:v1` | The come-back card ("Now you'll go to another app or website. Don't close this lesson: come back here afterwards.") was closed with "Got it" (`closed`), so it does not come back | always |
| `localStorage` | `<siteId>:sessions:v1` | The login key per learner while logged in | sync |
| `localStorage` | `<siteId>:card:v1` | The last word code made for a learner's card, so the same progress gets the same code | sync |

**What a host still sees:** the web server logs IP addresses and pages requested. The privacy notice
names the host from `legal.hostingProvider` and builds its transfer and retention sentences from
`outsideEEA`, `safeguard`, `logRetentionDays` (or the host's own words, `logRetention`) and
`privacyUrl`, so it stays true per deployment.
Ours today: GitHub Pages (GitHub, Inc., USA, EU-US Data Privacy Framework, GitHub's own log
retention). Better: a host in the EU with a data processing agreement and short log retention.

**Accepted risks:** GitHub Pages cannot set HTTP headers (no `frame-ancestors`, `nosniff`, HSTS or
Permissions-Policy; the meta CSP, the referrer meta and the frame guard still apply). Anyone with physical access to a shared device sees its progress (by
design: no passwords on the device).

## 2. The optional progress backend

Code: `server/` (PocketBase hooks), `deploy/` (Docker Compose). Setup: [FORKING.md](FORKING.md),
section "Turn on saving progress". Records of processing: [ROPA.md](ROPA.md); breaches: [BREACH-LOG.md](BREACH-LOG.md).

### Data held

| What | Why | Kept |
|---|---|---|
| Email address (lower-case) | Send the login code; identify the account | Until deleted by the learner, or after `legal.inactiveAccountMonths` (default 24) without use, with a warning email first |
| Finished steps per lesson (lesson id, step number, date) | The point of the feature | Same as the account; deleted with it (cascade) |
| Created / last active / warned dates | Purge idle accounts | Same |
| Login codes (only an HMAC with `CODE_HASH_SECRET`, plain SHA-256 if unset, plus tries) | Log in; count send limits and wrong tries | 10 minutes valid; rows deleted by the nightly purge 24-48 h after creation |
| Progress cards (word code → seen steps and finished flags by lesson number, the same short text as the card's QR code, at most 1,800 characters ([Known limits](ARCHITECTURE.md#known-limits)); no dates, email, name or device id in it; cards kept before hold the same as JSON, every date = the day the card was made) | Restore on a device without an account; made only when the learner presses "Make the words" | `inactiveAccountMonths` after the last use; not linked to an account, so they survive account deletion (the delete question says so) |
| Technical log | Operations | The server's own messages only (a failed email, a limit reached, a setting missing, one line per start; `logs.minLevel = 9`, ours at 12): **no request, no IP, no account id, no body**; a refused request (404, 413, 429 …) leaves no row, so no visitor can fill the disk with them; 7 days |
| Encrypted backups (operator) | Restore after a failure | At most 30 days of rotation, so deleted accounts are gone from backups within 30 days |

The email sender keeps its own delivery log (recipient, time, status) for its own retention; the
privacy page says so. Nothing else: no names, ages, passwords, device data or tracking. The login
key lives in the browser's `localStorage` (`<siteId>:sessions:v1`), not in a cookie.

### Threats and defences

| Threat | Defence |
|---|---|
| Guessing a 6-digit code | 10-minute expiry, single use, **5 tries per code even under parallel requests** (find, compare and count in one transaction); per email: one code a minute, 5 an hour, and **no new codes for 24 h after 15 wrong tries**; per IP: 20 code requests an hour, 30 verifications per 10 minutes |
| Email bombing someone (sending them codes) | The same per-email and per-IP limits plus a **site-wide cap** (300 code emails an hour, `MAX_CODE_EMAILS_PER_HOUR`, logged when hit); codes go only to the address typed in |
| Guessing a word code (progress cards) | ≥ 1.5 billion codes (3 words from ≥ 256 + a number); looked up by `POST /api/ss/snapshot/find` (code in the body, never in a URL or log) with its own limit of 30 per IP per 10 minutes (`GET`/`HEAD` no longer exist); the server accepts only codes in the site's format and only a card text of the QR code's form (lesson numbers and step ranges, at most 1,800 characters); cards hold only progress, never an email |
| Spreading guesses over many IPs | Per-IP limits use the address the proxy writes: nginx needs `proxy_set_header X-Forwarded-For $remote_addr;` (Caddy does it by default). PocketBase cannot group IPv6 by /64; the per-email and site-wide limits do not depend on IPs |
| Reading or changing another learner's progress | All collections have `null` API rules; only the custom routes exist, each bound to the logged-in user; logging out ends the login key on the server (all devices) |
| PocketBase features we don't use (generic API, dashboard, password login, its own OTP / verification / reset emails) | A middleware answers **404 to everything outside `/api/ss/*` and `/api/health`**, except requests from loopback / private addresses without a proxy header (the operator through an SSH tunnel); PocketBase's own email flows answer 204 for every address (no account enumeration) |
| Oversized or slow uploads | Body limits: 2 KB (code, verify, logout, card lookup), 16 KB (card), 256 KB (progress); > 500 steps in a lesson refused before any work, linear checks; lesson ids `^[a-z0-9-]{1,64}$`, steps 1-500, ≤ 1000 lessons, ≤ 12 000 rows (a row is one finished step); container `mem_limit: 512m`, `pids_limit: 128` |
| Other origins calling the API | CORS limited to `SITE_ORIGIN`; the site's CSP `connect-src` names only the backend |
| Server compromise | Container is read-only, all capabilities dropped, `no-new-privileges`, listens on localhost behind an HTTPS proxy; PocketBase pinned by version and SHA-256, base images by digest; no admin password in env or on a command line (first admin through the one-time setup link over the SSH tunnel); settings (SMTP password) encrypted with `PB_ENCRYPTION_KEY` |
| Losing data / keeping it too long | Daily purge job (expired codes, unverified sign-ups after a day, idle accounts after a warning, old cards); backups encrypted, in the EU, at most 30 days of rotation |
| Learner wants out | "Download my data" (JSON export, including login-code rows without the hash) and "Delete my account" (immediate, cascades to progress) |

### Operator checklist

- EU server and EU email sender, each with a data processing agreement; named in `legal.*`
  (`outsideEEA` + `safeguard` if not).
- HTTPS proxy in front that **overwrites** `X-Forwarded-For` (nginx: `proxy_set_header X-Forwarded-For $remote_addr;`), `TRUSTED_PROXY_HEADERS` set, and only `/api/ss/*` + `/api/health` passed on ([FORKING.md](FORKING.md)).
- Secrets in `deploy/.env`: `CODE_HASH_SECRET`, `PB_ENCRYPTION_KEY` (32 characters).
- Encrypted backups, at most 30 days of rotation; test a restore once.
- Keep PocketBase updated (Dependabot watches the Docker images, not `server/binaries.json`: check releases monthly). PocketBase left GitHub after 0.40.6: its releases page on GitHub is archived, and new versions are published only at `ganigeorgiev.com/pocketbase/pocketbase` (PocketBase's own announcement in its 0.40.6 release notes). Look there, and take the archives and their checksums from there (`server/binaries.json` and `server/Dockerfile` name the download address).
- Write a breach into [BREACH-LOG.md](BREACH-LOG.md) and tell the authority within 72 hours if it is likely to harm learners.
