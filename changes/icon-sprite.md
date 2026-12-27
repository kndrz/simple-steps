section: Changed

**Lesson lists, the progress page and home are much lighter.** The icons a list repeats on every lesson are drawn once per page and reused (`src/components/Icon.astro`, `IconSprite.astro`): the list of lessons and the progress page shrink to about a third. A fork's page that draws `<Icon name="…">` names the icon in `<Base icons={[…]}>`; `check-dist` fails when one is missing.
