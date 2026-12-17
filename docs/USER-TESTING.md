# Testing with real people

Checks and reviewers catch a lot. Only a real beginner shows where a lesson really stops them: the
button they cannot find, the word they read three times, the tick they press without doing
anything. This is **layer D** of the four layers a lesson passes ([LESSONS.md](LESSONS.md#the-four-layers)).
It works in any country and any language; nothing here needs a tool, an account or a budget.

## Who and how many

- **Five people** find most of what stops beginners. Two or three already help.
- People who would really use the site: someone who never needed a computer for work, someone with a
  first smartphone, someone who has not tried AI. Any age, any job. Not colleagues, not developers.
- Each person alone, 30 to 45 minutes, on **their own phone** or computer where possible (with
  their own text size), or on a phone you hand them.
- Ask first, in plain words: what the test is for, what you note, that nothing is recorded with
  their name, that they can stop at any time. Write down no name, no contact, no screen of their
  own accounts. A thank-you is fine; no payment is needed.

## The five tasks

Say each task in one sentence, then stay quiet. Do not point, do not explain, do not take the phone.

1. **Find a lesson.** "Open the site and find the lesson about <a topic of yours>." (Do they find
   the lessons list? Do the topic and the level make sense to them?)
2. **Get the short version.** "What does it say you should do? Tell me in your own words." (Is the
   short version useful on its own?)
3. **Follow the steps.** "Now do it, step by step, on your phone." Pick a `do`-heavy lesson. (Where
   do they look first on each step? Do they find the button from the picture?)
4. **Try it and check yourself.** On a lesson with a practice screen: "Practise here, then answer
   the questions." (Do they see the screen? Do the hints help?)
5. **Come back later.** "Close it. Now open it again and carry on where you stopped." (Do they find
   their place?)

At the end ask two questions only: "What was hardest?" and "What would you tell a friend about it?"

## What only a real phone can answer

Some questions no test machine and no source settles. When a tester happens to have the phone,
add the check after the five tasks (still without pointing), and note the answer with the phone,
the browser and its version (Settings, About):

- **Samsung Internet: does Back return to the lesson?** On a Samsung phone, in Samsung Internet:
  lesson 1, press the **Open gmail.com** key, then the phone's Back (a swipe from the edge, or the
  back key) on Google's first page. Is the lesson there again? Chrome on Android and Safari on an
  iPhone close the new tab and show the lesson; Samsung Internet is not verified
  ([LESSONS.md](LESSONS.md#doing-it-on-the-same-device)). Whatever it does, put the answer in that
  table, and when Back does not bring the lesson, check that "Not back here? How to switch tabs"
  gets them there.

## What to note

One line per moment, with the lesson, the step and what happened. Write what they **did**, not what
you think:

- **Stuck**: more than about 10 seconds without knowing where to look or press.
- **Wrong press**: pressed something other than the step meant. What did they press?
- **Read twice**: read a sentence again, or asked what a word means. Which word?
- **Tick without doing**: pressed "I did it" on a step where nothing was done, or did not press it
  after doing the step.
- **Scrolled to find it**: the picture, the practice screen or the button was not on the first
  screen.
- **Said out loud**: exact words, especially "where is …?", "what is …?", "I'm afraid to press".

## From notes to rules

A note helps one lesson. A rule helps every lesson after it. After the sessions, put the notes side
by side and ask of each problem that came up twice or more:

1. **Can a machine see it?** Then it becomes a check in `lessons:check` (layer A): for example "a
   `do` step needs a picture with a mark" came from people who could not find the button.
2. **Can a reader see it?** Then it becomes a line in the [rubric](review/LESSON-RUBRIC.md) and in
   [the review prompt](../scripts/lesson-review-prompt.md) (layer B): for example "the button word
   in the text is the word on the screen".
3. **Is it about how a page looks?** Then it goes to [DESIGN.md](DESIGN.md) and a browser test:
   for example "the practice screen sits right under the title".
4. **Is it one lesson's wording or picture?** Then fix that lesson in every language, and check
   whether other lessons have the same problem.

Open one issue per rule with the notes that led to it (no names), and link the pull request that
adds the rule. Keep the notes themselves out of the repository if they say anything about the person.
