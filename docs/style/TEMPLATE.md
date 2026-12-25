# <Language>: style guide and glossary

Copy this file to `docs/style/<lang>.md` when you start a language (`npm run new-locale`), and fill it
in before the first wording round ([WORDING.md](../WORDING.md)). Keep it short: rules a native editor
would agree with, and the mistakes your reviews really found. [lt.md](lt.md) is a filled-in example.

## Voice

- How the learner is addressed (formal or informal "you", and the verb form that goes with it):
- How a prepared question to an AI addresses the AI:
- Words for praise, "easy" and age that must never appear (add them to the unit test's list too):

## Grammar that went wrong before

| Wrong | Right | Why |
|---|---|---|
| | | |

## Calques of English to avoid

| Calque | Write instead |
|---|---|
| | |

## Words: one thing, one name

Fill in the right column; keep the left one.

| Thing | <Language> | Not |
|---|---|---|
| AI | | |
| screenshot | | |
| tab (browser) | | |
| app | | |
| button | | |
| field | | |
| address bar | | |
| email address | | |
| link | | |
| account | | |
| sign in | | |
| cookies window | | |
| settings | | |
| switch (toggle) | | |
| progress | | |
| progress card | | |
| step / lesson / task | | |
| digits of a code | | |
| browser extension | | |
| app icon | | |
| sign (a symbol on a button) | | |

**Screen names after a verb.** Keep the name exactly as the screen shows it (the learner looks for
those letters). If your language changes a noun's ending after a verb, write here how a step keeps the
name unchanged: for example a plain noun before it that takes the ending (see `lt.md`).


Put the banned words a machine can find in `locales/<lang>.json` › `meta.avoidWords` (`word = instead`,
a `*` ends a stem): `npm run lessons:check` then fails a lesson that uses one (rule `glossary`).

## Numbers and placeholders

How a number changes the noun after it, and how a template with `{n}` stays right for every number
(a label with a colon usually does). Whether a quoted name (`{lesson}`, `{step}`) can be declined.

## Punctuation and marks

Quotes (`meta.quotes`), dash, abbreviations the site uses.

## Length

`meta.textBudget` and how you chose it ([TRANSLATING.md](../TRANSLATING.md#the-sites-own-words)).
