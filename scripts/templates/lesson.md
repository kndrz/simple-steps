---
# A new lesson: See, Do, Your own, Test (docs/LESSONS.md#see-do-your-own-test). Lesson 12 is the model.
# Replace every TODO in the lesson's language (lessons:check lists what is left), then set status:
# review and open a pull request.
id: __ID__
status: draft
order: __ORDER__
group: __GROUP__ # the track (topic): an id from content/<lang>/groups.yaml
title: __TITLE__
summary: TODO One or two short sentences - what the learner will do and why it helps.
minutes: 5
recipe: how-to # a label: how-to (a task), stay-safe (a danger: it may carry more than one warning), understand (an idea), app-tour (one app)
level: __LEVEL__ # an id from content/<lang>/levels.yaml (here the first level: move the lesson where it fits)
# ai-stage: ask # a lesson that uses AI: its rung of the AI ladder (aiStages in content/<lang>/levels.yaml)
teaches: [] # skills a learner has afterwards: ids from content/skills.yaml (names: content/<lang>/skills.yaml)
# uses: [copy-paste] # skills this lesson builds on: the site offers the lessons that teach them first
# platforms: [android, iphone] # only for these devices (android, iphone, windows, mac, chromebook); left out: any device
# reviewed: __TODAY__ # the day you checked the other company's app against the real thing (docs/LESSONS.md#keeping-facts-fresh)
short: # the short version: the answer in half a minute, 3 to 5 plain sentences
  - TODO First sentence, **bold** for the word to press or type.
  - TODO Second sentence.
  - TODO Third sentence.
# open: https://chatgpt.com # the Open key under the short version, when a line of it sends the learner to a site
# Optional, for an idea that stays abstract: the "Explain it simply" key (docs/LESSONS.md#explain-it-simply).
# explain:
#   image: media/shared/explain/ai-helper.svg # a wordless drawing from that folder, the same in every language
#   alt: What the drawing shows, in a short sentence.
#   lines: # 2 to 4 short sentences: one everyday comparison, and what follows from it
#     - The idea, compared with something from everyday life.
#     - What follows from it.
# 3 to 5 steps, about 40 words a step (its text and there:), one action a step. Rare cases (no
# message, another device, a computer's keys) go in the tip, which "Stuck?" shows, never in the text.
# A step that differs by device is written once per device, each with "only: [android]".
steps:
  # See: the whole thing done once, with real words. Instead of a chat: a message alone (got: with
  # from: and text:, its give-away words in **bold**), a call (call: lines of them: and me:), or
  # compare: two or three things side by side, each with text:, why: and good: true or false.
  - title: TODO See it done, e.g. See how AI spots a scam
    kind: read
    text: TODO One short line on what the example shows.
    example:
      app: ChatGPT
      turns:
        - me: TODO What somebody asked, the same words as the prompt of the next step.
        - ai: TODO What the AI answered, short, its first line in **bold**.
  # Do: the same, with the Do block: prompt: (1. Copy), open: (2. Open), there: (3. what to do there).
  # On the page itself instead: field: (a box to paste into) or proof: true (the learner's screenshot).
  # In another app instead: away: true and no open: (docs/LESSONS.md#doing-it-on-the-same-device).
  - title: TODO Do the same, e.g. Now ask it yourself
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: TODO One short line on what the learner gets back from ChatGPT.
    prompt: TODO The words to copy, the same as in the example.
    there: TODO There, hold your finger on the box, press **Paste**, then the arrow.
    image:
      # A drawing from public/media/shared/ (docs/CAPTURE.md#drawings-without-words), or a screenshot
      # in public/__MEDIA__ (npm run capture). marked: lists the bold words of there: it marks.
      src: media/shared/chatgpt/phone-paste.svg
      alt: TODO ChatGPT on a phone, a finger held on the text box, and the paste choice above it ringed.
      marked: [Paste]
    tip: 'TODO Paste on a phone: hold your finger on the box and press **Paste**. On a computer: click the box, then Ctrl and V (on a Mac, Cmd and V).'
__MORE__  # Your own: one case of the learner's own, one short line to prepare, then the Do block again.
  # One case only: a second one ("no message? a call?") goes in the tip.
  - title: TODO The learner's own, e.g. Now, a message of yours
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: TODO One short line on what the learner brings of their own.
    there: TODO There, write your question and press the arrow.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: TODO ChatGPT on a phone with a question typed in the box, and the round send button ringed.
    tip: TODO The rare case, in one line.
# Test: the 2 or 3 questions in practice.yaml (check:). The last step's key opens them.
---
TODO An optional short introduction, shown on the lesson's first page. Delete this line if you don't need it.
