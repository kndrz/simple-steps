# Changes waiting for the next release

Each pull request that users or forks will notice adds **one new file** here, instead of a line in
`CHANGELOG.md`. Two pull requests then never edit the same lines, so they never conflict there.

Name the file after the change (`wifi-no-break.md`, any name that is not taken). It holds the
section, a blank line, then the entry as it will read in the changelog:

```md
section: Fixed

**"Wi-Fi" never breaks at its hyphen.** A short word with a hyphen keeps its two halves on one line.
```

Sections, as in [Keep a Changelog](https://keepachangelog.com/en/1.1.0/): Added, Changed,
Deprecated, Removed, Fixed, Security. A **Changed** or **Removed** entry says what a fork must do.

`npm run changelog` checks the files and shows the Unreleased section as it will read (the gate
runs the unit test that checks them). At a release, `npm run changelog -- --release 0.2.0` moves
them into `CHANGELOG.md` under that version and deletes them.
