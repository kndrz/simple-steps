# English: style guide and glossary

How the English template talks. English is what forks copy, so it stays country-neutral and plain enough
for someone whose English is a second language. The fixer and the reviewer of a wording round
([WORDING.md](../WORDING.md)) read this file first.

## Voice

- Speak to the learner as "you", in plain imperatives: *Press **Next***, *Open the photo*.
- Text the learner sends to an AI is written in the first person: *I am doing step “{step}” …*.
- Short, whole sentences. Plain words over idioms: *continue*, not *carry on* (on `meta.hardWords`);
  *unless you change it*, not *by default*.
- No praise (*Well done!*, *Great job*), no *easy* or *don't worry*, nothing about age. A unit test
  fails on these.

## Mistakes found before

| Wrong | Right | Why |
|---|---|---|
| Hold a finger in the field | Hold your finger on the field | idiom |
| You can try {left} more times | Tries left: {left} | wrong when `{left}` is 1 |
| The size of the words opens. | The text size page opens. | name the thing that opens |
| Back to this lesson: press its tab | To come back to this lesson, press its tab | a whole sentence |
| Level before: {level} | Previous level: {level} | word order |
| A whole lesson on this … | There is a whole lesson on this … | a sentence needs a verb |
| You need no ChatGPT account. | You can use ChatGPT without an account. | unnatural negation |
| Making the account on a computer, keep … | If you make the account on a computer, keep … | dangling clause |
| Switching it off keeps your chats as they are. | Switching it off does not delete your chats. | say the point |
| a contract's point 4.2 | clause 4.2 | the legal word |
| …, paste the question, then the arrow | …, paste the question, then press the arrow | every action has its verb |
| Press nothing there. | Do not press anything there. | unnatural negation |
| Moves on without ticking this step. | You go on to the next step without ticking this one. | a sentence needs a subject |
| The key is above the page (an on-screen button) | The button is above the page | *key* is a key on a keyboard |
| Take a picture of the screen | Take a screenshot | one name for one thing (glossary); explain *screenshot* once if needed |
| choose "Save my progress" (straight quotes) | choose “Save my progress” | `meta.quotes`; translators copy straight quotes into languages that use „…“ or «…» |

## Words: one thing, one name

| Thing | English | Not |
|---|---|---|
| AI | AI (never "an AI" for the technology; "an AI app" for one product) | A.I., the AI |
| screenshot | screenshot | screen capture, screen photo |
| tab (browser) | tab | |
| app | app | application, program (for a phone or AI app) |
| field | field, text box | input |
| address bar | address bar | URL bar, omnibox |
| sign in | sign in / log in (follow the screen's word) | |
| cookies window | a window about cookies | cookie banner, consent dialog |
| switch | switch | toggle |
| digits | digits (the site's label still says *6 numbers*: change it together with lesson 02) | |
| progress card | progress card | |
| app icon (the picture you press to open an app) | icon | |
| a small symbol on a button (an arrow, three dots, a cogwheel) | sign | symbol, glyph |

Screen words go in **bold**, exactly as the screen shows them. Quotes are “ … ”.
English needs no case, so a screen name follows the verb as it is: *Open **Settings***, *turn off
**Improve the model for everyone***.


The banned words of these tables that a machine can find are in `locales/en.json` › `meta.avoidWords`:
`npm run lessons:check` fails a lesson that uses one (rule `glossary`). Add a word there when a review
finds it twice.
One exception: for paying by card, "tap" is the real word (*tap your card on the reader*). The rule can't
tell the two apart, so reword it (*hold your card to the reader*) or keep it inside a screen's bold label.

## Country-neutral

No national phone numbers, institutions, laws, currencies or sites outside the lesson's `country:`
places. A unit test checks `content/en` and `locales/en.json`.

## Length

A step's text and warning fit in 220 letters (`meta.textBudget`).
