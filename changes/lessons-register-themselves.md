section: Changed

**A new lesson registers itself.** Its new skill and that skill's name go in its own front matter
(`skills: {set-alarm: Set an alarm on the phone}`, docs/LESSONS.md), not in `content/skills.yaml` and
`content/<lang>/skills.yaml`. The README no longer counts the lessons, the curriculum test checks the
rules of the order instead of a list, and the upgrade tables in `scripts/migrations/` are frozen, so a
lesson pull request touches none of those shared files. Forks: nothing to do.
