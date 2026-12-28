section: Changed

**A lesson's pull request checks its own lessons' pages, not every page.** When a pull request changes nothing but lessons' own files (their folders, the pictures they name, `changes/`, `docs/`), the per-page browser checks (axe, the 320px width, every Try it and Check yourself) walk only those lessons and the lessons that name them, plus every page that is no lesson's, in eight browser jobs instead of fifteen (`scripts/gate-scope.sh`, `GATE_LESSONS`). main still checks every page before it deploys. Forks: nothing to do.
