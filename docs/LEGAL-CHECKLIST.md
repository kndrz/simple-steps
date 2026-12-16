# Legal checklist

From the research of 2026-12-13 (EU + Lithuania). Not legal advice.
"Fork" column: what a fork in another country must change or check.

| # | Must have | Where in this repo | Status | Fork |
|---|---|---|---|---|
| 1 | Collect only email + progress; no name, age, health fields | `src/lib/progress/types.ts`; no forms | Done (nothing collected while sync is off) | Keep |
| 2 | Privacy notice per GDPR Art 13, plain language, with cookie section | `content/<lang>/pages/privacy.md` | Done (lt, en) | Translate; set authority + providers in config |
| 3 | No banner: only a strictly necessary session cookie; no analytics | Static site sets no cookies (browser test); no analytics exists, `features.analytics: true` is rejected | Done | Keep |
| 4 | No third-party embeds (YouTube, fonts, maps); self-hosted media | `scripts/check-dist.mjs`, CSP in `astro.config.ts`, e2e "no request leaves this site" | Done, enforced in the gate | Keep |
| 5 | EU host + EU email sender, both with a DPA | `legal.hostingProvider`, `legal.emailProvider` | **Open: pick providers** | Your own |
| 6 | 1-page records of processing (RoPA), "no DPIA" note, breach log | `docs/ROPA.md` (incl. no-DPIA note), `docs/BREACH-LOG.md` | Templates done; **operator fills them before launch** | Your own |
| 7 | Self-service delete/export; purge inactive accounts (24 months) | "My progress" + "Save my progress" pages; `server/` nightly purge (`legal.inactiveAccountMonths`, warning email 30 days before) | Done, browser-tested | Keep |
| 8 | Login codes: short expiry, single use, rate limited | `server/pb_hooks/lib/core.js`: 10 min, single use, 5 tries, 1/min + 5/h per email, per-IP limits | Done, browser-tested | Keep |
| 9 | WCAG 2.2 AA + accessibility statement | axe in the gate; `content/<lang>/pages/accessibility.md` | Done (statement says "partially conformant") | Translate |
| 10 | Unaltered, annotated screenshots, test data, trademark lines | `public/third-party/NOTICE.txt`, `footer.notAffiliated`, `capture/` writes a `.license` per file, `credit:` under each picture (unit test) | Done, lt and en, for public pages a visitor sees without signing in: lesson 1 (Google sign-up, steps 1 to 6), 17 (Gemini's front page, steps 1 to 5), 19 (Microsoft's sign-in page, step 2), 20 (Chrome Web Store, steps 3 to 5). Scripts never log in, and a check for robots is never worked around. Where no screenshot can be made (lessons 5 to 12, 16, 18; the screens behind an account in 17 and 19) the pictures are our own drawings: they follow where the app's buttons sit so a learner recognises the screen, and carry its name as plain text and its web address, but no logo, no brand colour and no copied artwork. Lessons 6 to 13 show a generic app | `npm run capture -- --lang <yours>`, own trademark line |
| 11 | "Not affiliated" footer; no third-party logos in branding | `locales/<lang>.json` → `footer.notAffiliated` | Done | List the companies your lessons mention |
| 12 | MIT code + CC BY 4.0 content + third-party NOTICE (REUSE) | `LICENSE`, `docs/LICENSE-CONTENT.md`, `REUSE.toml`, `LICENSES/` | Done, `reuse lint` in CI | Keep |
| 13 | Imprint: name, geographic address, email, company code | `content/<lang>/pages/imprint.md` + `operator` in config | Template done; filled for the Lithuanian site | Your own; check if your law needs more (e.g. register court, VAT id) |
| 14 | Terms: free, educational, as-is, no advice | `content/<lang>/pages/terms.md` | Done | Check consumer-law wording in your country |
| 15 | Contact email for rights requests and feedback | `operator.email` (footer, legal pages) | Template done | Your own |

## Before going live (Lithuania)

- Fill `operator` (name, contact address, email; company code once a VšĮ/association exists).
- Choose the EU host (and later the EU email sender), accept their DPAs, put them in `legal.*`.
- Check the server-log retention of the host matches the privacy notice ("≤ 90 days").
- Fill `docs/ROPA.md` and keep `docs/BREACH-LOG.md` (templates in the repo).
- With saving on: EU email sender with a DPA, backend behind HTTPS, encrypted EU backups ([FORKING.md › Optional: turn on saving progress](FORKING.md#optional-turn-on-saving-progress)).
- No donations until a legal entity with support-recipient status exists.

## Avoid in v1

Comments/forum (DSA duties), AI chat box (AI Act Art 50 + new purpose), donations, newsletters, Google Analytics/Meta pixel, YouTube embeds, age or health data, logos as branding, editing third-party UIs in screenshots, data outside the EEA.
