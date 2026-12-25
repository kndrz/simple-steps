# Wording rounds: keeping a language natural

Tests catch a missing key, a long step or a word of another language. They cannot tell that a sentence
is a word-for-word copy of English, or that a case ending is wrong. A wording round does: a fixer edits,
then a fresh reviewer who did not write the lines reads them as a native editor, again and again, until
a reviewer finds nothing. It works for any language; each language keeps its own rules in
`docs/style/<lang>.md`.

| File | What |
|---|---|
| [`docs/style/<lang>.md`](style/lt.md) | How the language talks: voice, grammar mistakes found before, calques to avoid, the glossary (one thing, one name), numbers and placeholders, marks, length |
| [`docs/style/TEMPLATE.md`](style/TEMPLATE.md) | Copy it for a new language |
| [`scripts/wording-prompt.md`](../scripts/wording-prompt.md) | The prompt for the fixer and the reviewer (an AI assistant or a person) |

## When

- A new language, before its lessons are published (after [TRANSLATING.md](TRANSLATING.md)).
- A native speaker reports clumsy wording in more than one place.
- After a batch of new or rewritten lessons, on those lessons only.

A lesson that is being rewritten in an open pull request waits until it lands: a round on text that
is about to be replaced is wasted.

## How

1. **Areas.** Split the language into areas of about 8,000 words, so one reader holds an area in mind:
   `locales/<lang>.json`; `levels.yaml`, `groups.yaml`, `skills.yaml`, `pages/` and `emails/`; then the
   lessons in runs of numbers. Areas never share a file, so they can run side by side.
2. **Style guide.** `docs/style/<lang>.md` exists and has its glossary filled in. A language without
   one starts from the template; the first fixer fills in what it learns.
3. **Fixer.** One per area, with [the prompt](../scripts/wording-prompt.md), role FIXER.
4. **Reviewer.** A fresh one per area, role REVIEWER, who has not seen the fixer's notes. It fixes what
   is left and says `clean` or `not clean`.
5. **Repeat** step 4 with another fresh reviewer while the verdict is `not clean`. Stop at the first
   `clean`, or after four reviewers: then a native speaker of the team reads that area.
6. **Questions.** Fixers and reviewers list facts they were not sure of instead of changing them. A
   maintainer answers them in the pull request.
7. **Check and mark.** `npm run lessons:check -- --quiet`, `npm run test`. A lesson translated from one
   whose words changed is now outdated: re-read it, then `npm run i18n:status -- --mark <lang>/<id>`
   last, after every other commit ([TRANSLATING.md](TRANSLATING.md#check)). Mark every translation
   whose source file changed in the branch, also the ones `i18n:status` does not call outdated (a
   change it ignores, such as a comment): a squash merge drops the branch's in-between versions, and a
   stamp that names one fails `--strict --history` in CI.
8. **Pull request.** One per area or a few small areas; "wording only" in the title. A native speaker of
   the team reads the diff for a final polish.

Grow the style guide as you go: a mistake a reviewer finds twice becomes a row in its table, so the next
round starts from it.

## What a round may not change

The same as a translation ([TRANSLATING.md](TRANSLATING.md#files)): meaning and facts, keys and ids,
the structure of a lesson, bold labels of another company's screen, and the site's own button words
unless every lesson that quotes them changes too. Length stays inside `meta.textBudget`.
