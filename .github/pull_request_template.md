## What and why

<!-- One or two sentences. Link the issue: "Fixes #12". -->

## Checklist

- [ ] `scripts/in-container.sh npm run gate` is green (typecheck, lint, tests, doc links, lessons check, build, dist checks, browser checks, fork test, backend tests). CI runs the same.
- [ ] Nothing language-, brand-, operator- or country-specific in `src/` (it goes in `site.config.yaml`, `locales/` or `content/`).
- [ ] No tracking, ads, cookies, third-party requests, scripts or embeds ([principles](https://github.com/kndrz/simple-steps/blob/main/docs/PRINCIPLES.md)).
- [ ] New or changed lessons pass `npm run lessons:check`; pictures have alt text, videos have captions.
- [ ] New or changed lessons: the lesson sheet is attached (`npm run lesson:sheet -- <id> --lang <code> --build`), and rubric FAIL lines, if any, are answered ([checklist](https://github.com/kndrz/simple-steps/blob/main/.github/CONTRIBUTING.md#a-lesson-pull-request)).
- [ ] Screens I changed: screenshots attached (phone + desktop, light + dark: `npm run build && npm run shots`).
- [ ] Every commit is signed off (`git commit -s`, see [CONTRIBUTING.md](https://github.com/kndrz/simple-steps/blob/main/.github/CONTRIBUTING.md#sign-off-dco)).
- [ ] One new file in `changes/` if users or forks will notice (`changes/README.md`).
