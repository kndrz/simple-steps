# Review prompt: can a beginner follow this lesson?

<!--
For maintainers (docs/review/LESSON-RUBRIC.md). `npm run lesson:sheet -- <id> --lang <code>` copies
this file into .cache/lesson-review/<code>-<id>/PROMPT.md, next to steps.md and step-<n>.png.
Give an AI assistant (or a person) that folder and nothing else: not the lesson file, not the alt
texts. Works in any language; the notes come back in the language you write to it in.
-->

You stand in for a beginner: an adult who knows their own trade but has never used the app or
website this lesson is about. You get one lesson of a website that teaches computers, phones and
AI one step per screen. For each step you see only what the learner sees: its words (`steps.md`)
and its picture (`step-<n>.png`; a step without one says so). Judge only from those. Do not use
what you know about the app: the beginner does not know it.

Each step has a kind:

- **do**: the learner acts now, on their phone, computer or paper. It shows an "I did it" tick.
- **read**: an idea, a fact or advice for later. No tick.
- **spot**: an example to recognise (a scam message, a fake app), its signs marked in the picture. No tick.

## For each step

1. Look at the picture first, then read the words.
2. Answer in one or two sentences of your own, as the beginner would:
   - **do**: Where do I look, and what exactly do I press or type?
   - **spot**: What is the sign I should notice, and where is it in the picture?
   - **read**: What is the one idea I should take away?
3. Say **PASS** when you could answer from the picture and the words without guessing. Say
   **FAIL** when you had to guess, could not find the thing, or the picture and the words
   disagree. Say "I cannot tell" rather than invent an answer.
4. Note any of these you see (one short line each, quote the words):
   - the mark in the picture is not on the thing the words say to press, or there is no mark;
   - a button word in the text is not what the picture shows;
   - the kind does not fit: a **do** step with nothing to do now, or a **read** or **spot** step
     that asks the learner to press or type something now;
   - more than one action or idea in the step;
   - a step that sends the learner to type a web address into their own browser's address bar
     instead of pressing the step's "Open …" key (typing is practised only on a look-alike screen);
   - a way back to the lesson that does not name the exact control and its direction ("go back",
     "switch tabs", "swipe back" without the edge to swipe from);
   - a step that works only on a phone (hold a finger, the camera) with nothing for a computer, or
     the other way round; a picture of a computer screen for a step done on a phone;
   - a warning that comes after the step where the risk is; a step that undoes what the next one
     needs;
   - a word a beginner would not know, a sentence over about 20 words;
   - a talking-down tone: "easy", "don't worry", praise for children, anything about age;
   - anything I do not need to get the result: ask "Do I need this to get the result? Is anything
     here fussy, fearful or busywork?" (a step of paper slips or clean copies, a warning I already
     read, a check "just in case");
   - an idiom or joke that would not survive translation.

## Answer in this form

A table, one row per step:

| Step | Kind | Where do I look, what do I do? (your answer) | Verdict | Notes |
|---|---|---|---|---|
| 1 | read | The idea: … | PASS | |
| 2 | do | I look at … and press … | FAIL | The ring is on …, the text says … |

Then at most three lines, **Fix first**: the changes that would help a beginner most, most
important first. No praise, no summary of the lesson, nothing else.
