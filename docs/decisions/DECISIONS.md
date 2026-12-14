# Decisions

Each decision lists the options that were weighed (see the briefs next to this file) and how hard it
is to undo. The maintainers can revisit any of them.

| # | Date | Question | Pick | How decided | Undo |
|---|---|---|---|---|---|
| 001 | 2026-12-13 | Login + where progress lives | **B**: lessons always open, progress on the device, optional "save progress" with a 6-digit email code (self-hosted, EU), printable progress card fallback. Stack: Astro static, `content/<lang>/`. | Structured review of options A-D, unanimous | Low: login can be made required later |
| 002 | 2026-12-13 | Licenses | **A**: MIT (code), CC BY 4.0 (lessons). Third-party screenshots excluded, own NOTICE. | Structured review of options A-C, unanimous | High after outside contributions |
| 003 | 2026-12-13 | Lithuanian name + address | **Ir aš moku** ("I can do it too") on `irasmoku.denaskinderis.lt`; the project name stays Simple Steps (forks pick their own local name). | Maintainer | Low |
