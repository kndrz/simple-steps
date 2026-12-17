# Lesson rubric: what a reader checks

`lessons:check` checks what a machine can see: every step has a kind, a `do` step has a picture
with a mark, the steps have the shape of the lesson's recipe. It cannot see whether the mark sits
on the right button, or whether a beginner understands the words. That needs a reader: a
maintainer, a native speaker, or an AI assistant with [the review prompt](../../scripts/lesson-review-prompt.md).

This page is **layer B** of the four layers a lesson passes before it is published
([LESSONS.md](../LESSONS.md#the-four-layers)). It is advice for the people who review a lesson. It
is never part of the gate, and a fork does not need it to build or publish anything.

## The eight points

For each step, and then for the lesson as a whole.

| # | Point | Passes when | Fails when |
|---|---|---|---|
| 1 | **Plain words** | Everyday words; a needed term (browser, address bar) is explained once. Sentences under about 20 words. Every "press X" names X in **bold**, as the screen shows it, read off a real screen (else the lesson has `unverified:`). | Jargon, abbreviations, a button named differently from the picture, "press the link that lets you…" instead of the link's words. |
| 2 | **Adult tone** | Direct and respectful, a little dry humour at most. Written for a mechanic of 35 and a pensioner of 80 alike. | "Easy", "don't worry", "even you can", praise for children, anything about age, exclamation marks. |
| 3 | **One idea per step** | A `do` step is one action (or two that belong together: type, then press Enter). A `read` step is one idea. A `spot` step is one example. | Two actions, two ideas, a step that needs scrolling twice on a phone. |
| 4 | **The picture shows where to press** | From the picture alone a beginner can say where to look and what to press (`do`), or what sign to notice (`spot`). The real address, the real button, the spot marked. Several things to press carry numbers, and the text uses the same numbers. | A grey box, an empty address bar, a mark on the wrong thing, a picture of something else than the text says. |
| 5 | **A tick only when doing** | `kind: do` only where the learner acts now, on their phone, computer or paper. A step that explains, warns or shows an example is `read` or `spot`, so it has no "I did it" tick. | A tick under an idea or a scam sign; no tick where the learner just typed or pressed something. |
| 6 | **Translation-ready** | Literal sentences; no idioms, puns or local sayings. Facts of one country only in a tip or warning listed under `country:` (the English template words them in general). No words of ours in pictures. | A joke that does not translate, a country's phone number in the main text, a label drawn into a picture. |
| 7 | **Facts dated** | A lesson about another company's app has `reviewed:` with the day the facts were checked, and its sources in a front-matter comment. | Menu names, prices or age rules without a date or a source. |
| 8 | **Never leaves the lesson tab** | A learner never leaves the lesson tab: real sites open with the Open button; addresses are practised in Try it. A step that sends the learner to a website has the key ("Open gmail.com", `open:`) and names it; another app gets the come-back card. The same in every other text: the short version names its own key (a lesson's `open:`), a tip links to the page it names (links open in a new tab). A way back names the exact control and the direction, as the screen shows it: "the square with a number at the top right", "swipe in from the left or right edge", "this lesson's tab at the top". | "Type gmail.com in the address bar" on a real step, "Open **chatgpt.com**" in the short version or a tip, "in your own browser, go to …", "go back to the lesson", "switch tabs", "swipe back" with no edge. |

Points 4 and 5 are the ones beginners hit first: they stop when they cannot find the button, and
they lose trust in a tick that means nothing.

## How a maintainer runs the review

1. Make the sheet and the review pack:

   ```bash
   npm run lesson:sheet -- <id> --lang <code> --build
   ```

   It writes `.cache/lesson-sheets/<code>-<id>.png` (every page on a phone, light and dark) and
   `.cache/lesson-review/<code>-<id>/` (each step's kind, words and picture, and the prompt as
   `PROMPT.md`). The pack has no alt text on purpose: it says where the mark is, and the reviewer
   must find that from the picture.
2. Give **only that folder** to a reviewer: an AI assistant you already use (paste `PROMPT.md`,
   attach `steps.md` and the `step-*.png` files), or a person who has not seen the lesson. No keys,
   accounts or services are part of this project; use what you have.
3. Read the table it returns. A FAIL on "where do I look or press" means the picture or the text
   changes. A FAIL on the tick means the step's kind is wrong.
4. Put the table (or its FAIL lines) in the pull request, next to the sheet. It is advice: the
   maintainer decides, and an AI reviewer sometimes flags a step that is fine. Say why you keep it.
5. The same mistake found twice becomes a rule: a check in `lessons:check` (layer A) when a machine
   can see it, otherwise a line in this rubric. That is how one lesson's mistake is fixed for all
   lessons after it ([USER-TESTING.md](../USER-TESTING.md) feeds this list too).
