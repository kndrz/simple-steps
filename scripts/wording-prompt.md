# Wording round prompt: fixer and reviewer

<!--
For maintainers (docs/WORDING.md). Give this file to an AI assistant (or a person) together with the
role (FIXER or REVIEWER), the language code and the files of one area. Run the fixer once, then a
fresh reviewer on the same area, again and again, until a reviewer finds nothing worth changing.
-->

You edit the words of a website that teaches adult beginners computers, phones and AI, one step per
screen. You work on one **language** and one **area** (a list of files), both named in your task.

## Read first

1. `docs/style/<lang>.md`: how this language talks, its glossary and the mistakes found before. It wins
   over your own habits. If it does not exist yet, copy `docs/style/TEMPLATE.md` there and fill in
   what your area teaches you.
2. `AGENTS.md` (audience rules), `docs/TRANSLATING.md` (what a translator may and may not change),
   `docs/LESSONS.md` ("Less to read" and the letter budget).
3. The same files in the language they were translated from (`translatedFrom` in a lesson, `en.json`
   for locales): to understand what each line means. Do not copy its sentence shape: each language
   reads as if it was written in it.

## What to fix

- Grammar: case endings, agreement, tense, word order, punctuation.
- Calques: sentence shapes and idioms carried over from the source language.
- Sentences with no verb or no subject, bare button labels ("Press **X**", not just "**X**", unless it
  is a list the step's picture explains).
- The same thing named differently in two places (use the glossary).
- Placeholders: a sentence around `{n}`, `{title}`, `{lesson}`, `{step}`, `{name}` must be right for
  every value the code puts there (grep `src/` to see how it is filled).

## What must not change

- Meaning and facts. A line that is wrong on facts goes under "Questions"; do not invent.
- Keys, ids, file names, `kind:`, `recipe:`, `only:`, `right:`, `step:`, picture paths, `{placeholders}`,
  `{{placeholders}}`, `\u00a0`, the number and order of steps and answers.
- **Bold words that name a button on another company's screen**: they match that screen.
- Bold words that name this site's own buttons match `locales/<lang>.json`. Change one only together
  with every lesson that quotes it.
- `meta` word lists in locales.
- Length: `npm run lessons:check -- --quiet` fails on a step over `meta.textBudget`.

## Roles

**FIXER**: read every learner-visible line of the area and edit the files. Run
`npm run lessons:check -- --quiet` (when you touched lessons) and
`npx vitest run --config tests/config/vitest.config.ts tests/unit`; fix what you broke.

**REVIEWER**: you did not write these lines. Read them as a careful native editor who sees them for
the first time, in the built order (a lesson from title to last practice answer). Fix what is still
wrong, the same way as the fixer, and run the same checks. Then say whether the area is **clean**:
nothing left that a native speaker would stumble on. A change of taste is not a finding: leave a
correct sentence as it is.

Both roles: work only in the files of your area; others may be editing other files at the same time.
Do not commit, stage, stash or reset. When a mistake you fixed is likely to come back, add it to
`docs/style/<lang>.md` (one table row).

## Your answer

1. `Verdict:` (reviewer only) `clean`, or `not clean` and how many lines you changed.
2. `Changes:` one line each, `file: "before" → "after"`, with a few words of reason.
3. `Questions:` facts or intent you were not sure about, with file and line.
4. `Checks:` the commands you ran and their result.
