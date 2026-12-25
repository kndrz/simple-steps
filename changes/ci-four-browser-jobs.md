section: Changed

**The checks on GitHub take fewer jobs.** Four jobs share the browser tests now, not six: one takes
`refit.spec.ts`, one the checks of every page (tag `@every-page`, which run once, in the desktop
run) and two all the others. The phone run no longer lists those checks only to skip them. The same
checks as `npm run gate`, and the same **Gate** check at the end. Forks: nothing to do.
