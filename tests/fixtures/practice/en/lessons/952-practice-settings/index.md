---
# Test lesson for "Try it" on the settings screen (scripts/devices-e2e.mjs installs it into a
# scratch copy of the site; it is never in content/, so never in a real build or a fork).
id: 952-practice-settings
status: published
order: 952
group: device
title: Turn on dark mode (test lesson)
summary: Find a switch in the settings and turn it on.
minutes: 3
level: everyday
teaches: [this-website]
short:
  - Open the settings.
  - Press Display.
  - Turn on Dark mode.
steps:
  - title: Turn on dark mode
    kind: do
    text: |
      Open the settings and press **Display**. Turn on **Dark mode**, untick **Show the time** and press **Save**.
    image:
      src: media/shared/how-to-use/bigger.svg
      alt: A list of settings with one line marked.
      marked: ['Display']
  - title: Turn the switch on
    kind: do
    text: |
      Turn on **Dark mode**.
    image:
      src: media/shared/how-to-use/tick.svg
      alt: A setting with a tick next to it.
      marked: ['Dark mode']
---
