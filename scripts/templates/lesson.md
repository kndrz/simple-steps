---
# A new lesson. How it goes live: docs/LESSONS.md. Writing tips: docs/TRANSLATING.md.
# Replace every TODO (lessons:check lists what is left), then set status: review and open a pull request.
id: __ID__
status: draft
order: __ORDER__
group: __GROUP__ # the track (topic): an id from content/<lang>/groups.yaml
title: __TITLE__
summary: TODO One or two short sentences - what the learner will do and why it helps.
minutes: 10
level: __LEVEL__ # an id from content/<lang>/levels.yaml (here the first level: move the lesson where it fits)
# ai-stage: ask # a lesson that uses AI: its rung of the AI ladder (aiStages in content/<lang>/levels.yaml)
teaches: [] # skills a learner has afterwards: ids from content/skills.yaml (names: content/<lang>/skills.yaml)
# uses: [email-address] # skills this lesson builds on: the site offers the lessons that teach them first
# platforms: [windows, mac, chromebook] # only for these devices (android, iphone, windows, mac, chromebook); left out: any device
short: # the short version: the answer in half a minute, 3 to 5 plain sentences
  - TODO First sentence, **bold** for the word to press or type.
  - TODO Second sentence.
  - TODO Third sentence.
# Optional, for an idea that stays abstract: the "Explain it simply" key (docs/LESSONS.md#explain-it-simply).
# explain:
#   image: media/shared/explain/ai-helper.svg # a wordless drawing from that folder, the same in every language
#   alt: What the drawing shows, in a short sentence.
#   lines: # 2 to 4 short sentences: one everyday comparison, and what follows from it
#     - The idea, compared with something from everyday life.
#     - What follows from it.
# A step that differs by device is written once per device, each with its own picture and a line
# "only: [android]" (devices from platforms:). Steps without only: are for every device.
steps:
__STEPS__
---
TODO An optional short introduction, shown on the lesson's first page. Delete this line if you don't need it.
