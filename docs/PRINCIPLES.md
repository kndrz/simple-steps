# Principles

Simple Steps exists for people who are just starting with computers, phones and AI. It belongs
to them. These rules are not up for a vote: a contribution that breaks one is closed, however
good it is otherwise. Forks may do what the licences allow, but they cannot call themselves
Simple Steps or use our lessons' trust while breaking these.

1. **Free forever.** Every lesson, for everyone, with no paid tier, trial, paywall or "pro" version.
2. **No ads.** No banners, sponsored lessons, affiliate links or product placement. Lessons may name
   the apps they teach (Gmail, ChatGPT …), never because someone paid.
3. **No tracking.** No analytics, pixels, fingerprinting, A/B tests, session recording or "anonymous"
   usage statistics. The site sets no cookies. Progress stays in the learner's own browser unless
   they ask to save it, and then only an email address, the ticked tasks and the finished lessons are
   stored (the steps only opened stay on the device).
4. **No monetization.** No selling, renting or sharing of any data. No donations or newsletters in
   v1 (see `docs/LEGAL-CHECKLIST.md`).
5. **No dark patterns.** No nagging, countdowns, fake urgency, guilt, streak pressure, confirm-shaming,
   pre-ticked boxes or hidden ways out. Leaving and deleting are as easy as joining.
6. **No third-party code or requests.** No CDNs, remote fonts, embeds (YouTube, maps, social), chat
   widgets or external scripts. The browser talks only to the site (and the optional, self-hosted
   progress backend). The gate fails on anything else.
7. **Accessible first.** WCAG 2.2 AA is the floor, not the goal: big text, big keys, one step per screen,
   no timeouts, captions on, works without JavaScript.
8. **Plain and kind.** Short sentences, no jargon, no shame. Nobody is "too old" or "too slow".
9. **Open.** Code under MIT, lessons under CC BY 4.0, decisions in public (`docs/decisions/`).
   Anyone may fork it for their country and language: see [FORKING.md](FORKING.md).

How the gate enforces this: `scripts/check-dist.mjs` (no external requests, strict CSP), the browser
tests (no request leaves the site, no cookies, storage only under the site's own namespace) and
the fork test. See [ARCHITECTURE.md](ARCHITECTURE.md) and [SECURITY-MODEL.md](SECURITY-MODEL.md).
