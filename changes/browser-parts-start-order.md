section: Changed

**The browser test parts end at about the same time.** Playwright starts a part's tests in one queue, laptop tests before phone tests and each project's files by name, so a long test late in that queue started late: one of a full run's eight parts took 25 minutes while another took 14. The cut (`scripts/browser-part.ts`) now gives laptop and phone tests parts of their own when that ends sooner, and weighs when each test would start. On this machine's times the slowest of the eight parts ends about a quarter sooner, and a lesson's four parts likewise. Forks: nothing to do.
