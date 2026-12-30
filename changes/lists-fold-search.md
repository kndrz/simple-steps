section: Changed

**Shorter lists, better search, one "Where to start?".** Each level and topic on the lesson lists
shows its first six lessons, the rest under "Show all (n)" (a plain fold that works without
JavaScript), with "Back to the top" after it. Search puts the best match first, closes the phone
keyboard on Enter, keeps the words in the address (`#q=`) so Back keeps them, knows everyday words
(`lessons.searchSame`) and forgives one wrong letter in a long word. Every "Where to start?" opens
the start flow; `/where/` is now "Which level fits me?", linked from the ladder of levels only. My
progress and the printed card no longer count against the total ("0 of 499"); with nothing begun
My progress leads to "Start here". "Practise" shows on the lists once a lesson is finished. Forks:
new keys `lessons.showAll`, `lessons.toTop`, `progress.empty`; `card.notStarted` is gone;
`progress.summary` and `progress.showNew` lost their counts; `where.title` has a new meaning; add
your language's everyday words to `lessons.searchSame`.
