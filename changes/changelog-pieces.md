section: Changed

**The changelog comes in pieces.** A pull request adds one file to `changes/` instead of a line in
`CHANGELOG.md`, so pull requests no longer conflict there; `npm run changelog` shows them as one
list and `npm run changelog -- --release <version>` gathers them (changes/README.md). Forks: read
`changes/` as well as `CHANGELOG.md` before pulling.
