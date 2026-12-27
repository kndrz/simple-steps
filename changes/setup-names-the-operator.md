section: Security

**`npm run setup` no longer puts the first owner's name, address and email on a new site's legal pages.** At a new
address it kept the file's operator and data protection authority whenever a flag was left out, so the guide's own
GitHub Pages command published upstream's details on a fork, and `operator.forUrl`, the guard meant to stop exactly
that, said they were the fork's. Now, at a new address, `--yes` stops and names the flags still missing
(`--operator-name`, `--operator-address`, `--operator-email`, `--authority`), and the questions ask whether the same
people run the new site; `--same-operator` moves your own site. A new operator keeps none of the old one's company code
or website, setup says which authority it kept, and `--authority-name` without `--authority-url` (or the other way
round) stops instead of being ignored. The GitHub Pages command in `docs/FORKING.md` now names everything.
