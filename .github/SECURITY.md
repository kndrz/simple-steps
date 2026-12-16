# Security policy

## Reporting a problem

Please report privately, not in a public issue:

- **This project's code:** GitHub → **Security → Report a vulnerability** in this repository
  (a private advisory only the maintainers see; private vulnerability reporting is switched on).
- **If that button is missing** (for example in a fork that has not switched it on): open a public
  issue that only says "please give me a private channel for a security report", **without any
  details**, and a maintainer will reply. Forks: put your own security address here.
- **A website built from it:** the contact address on that site's imprint page (each deployment
  sets its own in `site.config.yaml` → `operator.email`). Its operator runs it, not us.

Tell us what you found, how to reproduce it and what an attacker could do. We answer within
7 days, agree a fix and a date with you, and credit you in the release notes if you want.
Please give us 90 days before publishing.

## What counts

Anything that breaks the [principles](../docs/PRINCIPLES.md) or the [security model](../docs/SECURITY-MODEL.md), for example:

- a page that makes the browser contact another server, or a way around the Content-Security-Policy;
- script injection (XSS) through content, translations or the URL;
- data stored or sent beyond what the privacy notice says (progress, email);
- with the optional progress backend: account takeover, login-code guessing beyond the rate limits,
  reading someone else's progress, emails sent to arbitrary addresses at volume;
- a compromised or malicious dependency, or a CI workflow that leaks a secret.

Not in scope: the hosting provider's own infrastructure, missing headers on hosts that cannot set
them (GitHub Pages; the frame guard and the meta CSP are what we can do there), denial of service
by traffic volume, social engineering of maintainers.

## Supported versions

Only the latest `main` (0.x, see [CHANGELOG.md](../CHANGELOG.md)). Forks should pull our fixes;
security releases are marked **Security** in the changelog.

## How the code defends itself

Static site with a strict per-page CSP (no inline code, Trusted Types) and no third-party
requests: a browser test loads every page on every build and fails on any request to another
origin, any cookie, and any stored key not on the documented allow-list. Lesson Markdown cannot
carry raw HTML; outside links must be `https:`. Exact dependency versions, a lockfile,
`npm audit`, `zizmor` and weekly grouped updates; GitHub Actions pinned by commit with
least-privilege permissions; the deploy key only in a `main`-only environment. The optional
backend: atomic code checks, per-email, per-IP and site-wide limits, body limits, nothing public
outside its own routes. Details: [docs/SECURITY-MODEL.md](../docs/SECURITY-MODEL.md).
