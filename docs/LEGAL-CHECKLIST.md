# Legal checklist

From the research of 2026-12-13 (EU + Lithuania). Not legal advice.
"Fork" column: what a fork in another country must change or check.

| # | Must have | Where in this repo | Status | Fork |
|---|---|---|---|---|
| 1 | Collect only email + progress; no name, age, health fields | `src/lib/progress/types.ts`; no forms | Done (nothing collected while sync is off) | Keep |
| 2 | Privacy notice per GDPR Art 13, plain language, with cookie section | `content/<lang>/pages/privacy.md` | Done (lt, en) | Translate; set authority + providers in config |
| 3 | No banner: only a strictly necessary session cookie; no analytics | Static site sets no cookies (browser test); no analytics exists, `features.analytics: true` is rejected | Done | Keep |
| 4 | No third-party embeds (YouTube, fonts, maps); self-hosted media | `scripts/check-dist.mjs`, CSP in `astro.config.ts`, e2e "no request leaves this site" | Done, enforced in the gate | Keep |
| 5 | A host and (with saving on) an email sender, each named with its country; outside the EEA only with a safeguard; how long each keeps its logs: days, or its own criteria when it names no period (GDPR Art. 13(2)(a)) | `legal.hostingProvider`, `legal.emailProvider` in `site.config.yaml`: the privacy notice builds its "outside the EEA" and "How long" lines from them | Host: GitHub Pages (USA), see [Hosting](#hosting-what-is-checked-and-what-is-not). Email sender: open (saving is off) | Your own: read your host's terms |
| 6 | 1-page records of processing (RoPA), "no DPIA" note, breach log | `docs/ROPA.md` (incl. no-DPIA note), `docs/BREACH-LOG.md` | Templates done; **operator fills them before launch** | Your own |
| 7 | Self-service delete/export; purge inactive accounts (24 months) | "My progress" + "Save my progress" pages; `server/` nightly purge (`legal.inactiveAccountMonths`, warning email 30 days before) | Done, browser-tested | Keep |
| 8 | Login codes: short expiry, single use, rate limited | `server/pb_hooks/lib/core.js`: 10 min, single use, 5 tries, 1/min + 5/h per email, per-IP limits | Done, browser-tested | Keep |
| 9 | WCAG 2.2 AA + accessibility statement | axe in the gate; `content/<lang>/pages/accessibility.md` | Done (statement says "partially conformant") | Translate |
| 10 | Unaltered, annotated screenshots, test data, trademark lines | `public/third-party/NOTICE.txt`, the trademark list on the imprint page (`content/<lang>/pages/imprint.md` › Trademarks), `capture/` writes a `.license` per file, `credit:` under each picture (unit test) | Done, lt and en, for public pages a visitor sees without signing in: lesson 1 (Google sign-up, steps 1 to 6), 17 (Gemini's front page, steps 1 to 5), 19 (Microsoft's sign-in page, step 2), 20 (Chrome Web Store, steps 3 to 5). Scripts never log in, and a check for robots is never worked around. Where no screenshot can be made (lessons 5 to 12, 16, 18; the screens behind an account in 17 and 19) the pictures are our own drawings: they follow where the app's buttons sit so a learner recognises the screen, and carry its name as plain text and its web address, but no logo, no brand colour and no copied artwork. Lessons 6 to 13 show a generic app | `npm run capture -- --lang <yours>`, own trademark line |
| 11 | "Not affiliated" footer; no third-party logos in branding | One sentence on every page (`locales/<lang>.json` → `footer.notAffiliated`) with a link to the imprint page, which names each company with its trademarks and the licences (`content/<lang>/pages/imprint.md`) | Done | List the companies your lessons mention in your `imprint.md` |
| 12 | MIT code + CC BY 4.0 content + third-party NOTICE (REUSE) | `LICENSE`, `docs/LICENSE-CONTENT.md`, `REUSE.toml`, `LICENSES/` | Done, `reuse lint` in the gate (in the container) | Keep |
| 13 | Imprint: name, geographic address, email, company code | `content/<lang>/pages/imprint.md` + `operator` in config | Template done; filled for the Lithuanian site | Your own; check if your law needs more (e.g. register court, VAT id) |
| 14 | Terms: free, educational, as-is, no advice | `content/<lang>/pages/terms.md` | Done | Check consumer-law wording in your country |
| 15 | Contact email for rights requests and feedback | `operator.email` (footer, legal pages) | Template done | Your own |

## Before going live (Lithuania)

- Fill `operator` (name, contact address, email; company code once a VšĮ/association exists).
- The host is GitHub Pages (USA), in `legal.hostingProvider`; the owner confirms the open points
  under [Hosting](#hosting-what-is-checked-and-what-is-not). Later, with saving on: an EU email
  sender with a DPA, in `legal.emailProvider`.
- The privacy notice's "How long" for the server logs matches the host: `logRetentionDays` when it
  names a period, else `logRetention`, one sentence per language with the criteria its own terms
  give (GitHub names no period). A public build stops while a language of the site has neither, so
  no host is given another host's criteria.
- Fill `docs/ROPA.md` and keep `docs/BREACH-LOG.md` (templates in the repo).
- With saving on: EU email sender with a DPA, backend behind HTTPS, encrypted EU backups ([FORKING.md › Optional: turn on saving progress](FORKING.md#optional-turn-on-saving-progress)).
- No donations until a legal entity with support-recipient status exists.

## Hosting: what is checked and what is not

Read on 2026-12-20 from GitHub's own documents (not legal advice):

- **What GitHub logs.** "When a GitHub Pages site is visited, the visitor's IP address is logged
  and stored for security purposes, regardless of whether the visitor has signed into GitHub or
  not" ([GitHub Pages, Data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)).
  It does so for its own purpose, under its own privacy statement.
- **How long.** GitHub names no period for these logs. Its privacy statement (effective
  2026-04-27) keeps personal data "as needed to fulfill contractual obligations, comply with legal
  requirements, resolve disputes, and enforce agreements"; "the retention duration depends on the
  purpose of data collection and any legal obligations"
  ([Security and Retention](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement#security-and-retention)).
  So `logRetentionDays: 0`, and `logRetention` states these criteria in Lithuanian and English
  (Art. 13(2)(a)); the privacy notice prints them with a link to that statement. `npm run setup
  -- --github-pages` writes the English sentence; a fork writes its own language's.
- **Transfer.** GitHub, Inc. is in the USA. Its statement says it is certified under the EU-U.S.
  Data Privacy Framework and generally relies on the EU standard contractual clauses
  ([Data Privacy Framework](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement#data-privacy-framework-dpf)):
  `legal.hostingProvider.safeguard` names the first, "EU-US Data Privacy Framework" (a proper
  name, the same in every language).

**The owner confirms** (nobody here can): that GitHub's certification is active on the
[DPF list](https://www.dataprivacyframework.gov/list); whether a data processing agreement with
GitHub applies to the account that publishes the site, or GitHub acts as a controller of its own
for these logs (then the notice could say so); and that GitHub Pages, outside the EEA, is the
host to keep (the plan of 2026-12-13 was an EU host keeping logs at most 90 days).

**Decided 2026-12-21 (maintainer):** keep GitHub Pages (USA) for now, named honestly in the privacy
notice; revisit an EU host later (e.g. an EU-only CDN zone, about EUR 1 a month; only the deploy step
changes, the code stays on GitHub).

## Avoid in v1

Comments/forum (DSA duties), AI chat box (a scripted example in a practice screen is fine: [005](decisions/DECISIONS.md#005-practice-screens); AI Act Art 50 + new purpose), donations, newsletters, Google Analytics/Meta pixel, YouTube embeds, age or health data, logos as branding, editing third-party UIs in screenshots, data outside the EEA beyond the host's server logs (with the safeguard the privacy notice names).
