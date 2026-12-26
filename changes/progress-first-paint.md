section: Fixed

**The progress page no longer jumps when its list appears**: with JavaScript on, the list is in place from the first paint as a fresh device sees it, and the script then sorts it (`src/styles/progress.css`). Lighthouse mobile: layout shift 0.51 → 0, score 79 → 100.
