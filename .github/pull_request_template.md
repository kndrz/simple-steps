## What and why

<!-- One or two sentences. Link the issue: "Fixes #12". -->

## Checklist

- [ ] `npm run gate` is green (typecheck, lint, tests, lessons check, build, dist checks, browser checks, fork test).
- [ ] Nothing language-, brand-, operator- or country-specific in `src/` (it goes in `site.config.yaml`, `locales/` or `content/`).
- [ ] No tracking, ads, cookies, third-party requests, scripts or embeds ([principles](../docs/PRINCIPLES.md)).
- [ ] New or changed lessons pass `npm run lessons:check`; pictures have alt text, videos have captions.
- [ ] Screens I changed: screenshots attached (phone + desktop, light + dark: `npm run build && npm run shots`).
- [ ] Every commit is signed off (`git commit -s`, see [CONTRIBUTING.md](../CONTRIBUTING.md#sign-off-dco)).
- [ ] `CHANGELOG.md` updated under **Unreleased** if users or forks will notice.
