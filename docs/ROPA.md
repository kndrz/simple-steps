# Record of processing activities (GDPR Art. 30)

One page, kept by the operator. Applies only when `features.progressSync` is on; with it off,
the site processes no personal data beyond the host's server logs (row 1).
Fill the `‹…›` fields before launch; keep the values in line with `site.config.yaml` and the privacy page.

**Controller:** ‹operator.name›, ‹operator.address›, ‹operator.email›. No DPO (not required, Art. 37).
**Last reviewed:** ‹date›

| # | Activity | Purpose | Legal basis | Data subjects | Data | Recipients (processors) | Transfers outside EEA | Retention | Security |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Serving the website | Deliver pages, keep the site secure | Art. 6(1)(f) legitimate interest | Visitors | IP address, time, page, browser (server logs) | Web host ‹legal.hostingProvider› | ‹None, or the host's country + safeguard (e.g. EU-US Data Privacy Framework), as in `legal.hostingProvider`› | ‹the host's log retention› | HTTPS, no third-party requests (CSP, gate) |
| 2 | "Save my progress" account | Let learners keep progress across devices | Art. 6(1)(b) service the learner asks for | Learners who opt in | Email, verified flag, created / last active dates, the "I did it" ticks (lesson, step, when it last changed; a tick taken away stays as a mark with its date so the learner's other devices take it away too) and finished lessons (lesson, date; a lesson whose tick is taken away again keeps its row marked as not finished, with that date). Steps only opened stay on each device and are never sent | Host of the backend ‹legal.hostingProvider› | None | Until deleted by the learner (immediate) or `legal.inactiveAccountMonths` (default 24) months idle, after a warning email 30 days before; unverified sign-ups after 1 day | Self-hosted PocketBase, no API rules (own routes only), CORS = site only, bound to localhost behind HTTPS proxy, nightly purge |
| 3 | Login codes | Prove the learner owns the email; stop abuse | Art. 6(1)(b); abuse limits Art. 6(1)(f) | Same | Email, hashed 6-digit code (HMAC), tries | Email sender ‹legal.emailProvider› (keeps its own delivery logs: recipient, time, status, for ‹its retention›) | None | Code valid 10 min, single use, 5 tries; rows deleted after 24-48 h (nightly purge of rows older than 24 h) | Rate limits per email (1/min, 5/h, no new codes after 15 wrong tries in 24 h), per IP, and site-wide (code emails per hour) |
| 4 | Progress card word code | Restore progress on another device without email | Art. 6(1)(b) | Anyone who makes word codes for a card (on a press) | Tasks ticked and finished lessons only, as the short text of the card's QR code without the steps only opened (the site leaves them out, the server drops them too: `cardWithoutVisits`; codes kept before: steps opened too, as that text or as JSON with every date set to the day the card was made); no email, no name, no device id, no times | Host of the backend | None | `legal.inactiveAccountMonths` months after last use; not linked to an account, so deleting an account does not delete it | Rate limits per IP; looked up by POST (the code is never in a URL or log); code not linked to any person |
| 5 | Backend technical logs | Run and debug the service | Art. 6(1)(f) | Users of the backend | The service's own messages only (a mail that failed, with any email address in the error taken out; a limit reached; a setting missing; one line per start). No request is logged, refused ones neither. **No IP, no email address, no account id, no request body** | Host of the backend | None | 7 days (`LOG_MAX_DAYS`) | Admin dashboard answers 404 through the proxy (reachable only by SSH tunnel) |
| 6 | Backups | Restore after a failure | Art. 6(1)(f) | Learners with an account | Copy of rows 2-4 | Backup storage ‹provider, EU› | None | ‹≤ 30 days› rotation, so deleted accounts are gone from backups within that time | Encrypted; settings (SMTP password) also encrypted with `PB_ENCRYPTION_KEY` |

**Row 1 for this site:** the host is GitHub Pages (GitHub, Inc., USA). It logs each visitor's IP
address for its own security purposes and names no retention period; its criteria (as needed for
security, legal obligations and disputes) are in the privacy notice. Transfer: EU-U.S. Data
Privacy Framework and EU standard contractual clauses, per GitHub's privacy statement. Sources and
the open points: [LEGAL-CHECKLIST.md › Hosting](LEGAL-CHECKLIST.md#hosting-what-is-checked-and-what-is-not).
A fork fills its own host here.

**Not processed:** names, age, phone, health or disability data, analytics, advertising IDs, cookies.
Profile labels ("Mum"), the steps a learner only opened, the end of a lesson reached with a task skipped, which steps we added to a lesson after they finished it (`src/lib/progress/moves.ts`), when a lesson's quick look back was last opened and how many times (at most three; `src/lib/progress/look-back.ts`), the closed come-back card ("Don't close this lesson: come back here afterwards.") and the device a learner said they have (one phone and one computer, and whether the start questions were answered "phone" or "computer"; `src/lib/progress/my-device.ts`) stay in the browser (localStorage) and never reach the server (sync sends the ticks and the lessons finished by the one rule of done only, src/lib/progress/merge.ts › syncPayload; a word code keeps the same, src/lib/progress/card.ts › forServer).

**DPIA:** not required. No special-category data, no large-scale systematic monitoring, no profiling or automated decisions (Art. 35). Learners are beginners of any age, so texts stay plain and every step is optional.

**Rights requests:** self-service "Download my data" and "Delete my account"; otherwise by email, answered within one month (Art. 12). **Breaches:** see [BREACH-LOG.md](BREACH-LOG.md).
