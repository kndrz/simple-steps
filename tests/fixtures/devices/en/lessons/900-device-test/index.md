---
# Test lesson for steps per device (scripts/devices-e2e.mjs installs it into a scratch copy of the
# site; it is never in content/, so never in a real build or a fork). Step 4 is for iPhone only,
# step 5 for Android only: Android follows steps 1, 2, 3, 5, 6 and iPhone 1, 2, 3, 4, 6.
id: 900-device-test
status: published
order: 900
group: device
title: Bigger text on your phone (test lesson)
summary: A lesson whose steps differ a little between Android and iPhone.
minutes: 5
level: everyday
teaches: [this-website]
platforms: [android, iphone]
short:
  - Open the settings of your phone.
  - Find the display settings and choose the text size.
  - Make it as big as you like. You can change it back at any time.
steps:
  - title: Open the settings
    kind: do
    text: |
      Press **Settings** on the home screen.
    image:
      src: media/shared/how-to-use/screen.svg
      alt: A phone screen with one icon marked.
      marked: ['Settings']
  - title: Find the display settings
    kind: do
    text: |
      Press **Display**.
    image:
      src: media/shared/how-to-use/bigger.svg
      alt: A list of settings with one line marked.
      marked: ['Display']
  - title: Choose the text size
    kind: do
    text: |
      Press **Text size**.
    image:
      src: media/shared/how-to-use/tick.svg
      alt: A setting with a tick next to it.
      marked: ['Text size']
  - title: Drag the slider
    kind: do
    only: [iphone]
    text: |
      Drag the slider to the right. The text grows while you drag.
    image:
      src: media/shared/browser/extension.svg
      alt: A slider with its knob marked.
  - title: Press the plus sign
    kind: do
    only: [android]
    text: |
      Press the plus sign until the text is big enough.
    image:
      src: media/shared/browser/agent-stop.svg
      alt: A plus sign marked on the screen.
  - title: Check a page
    kind: read
    text: |
      Open any page and read a few lines. Too big or too small? Go back one step and change it.
    image:
      src: media/shared/how-to-use/next-back.svg
      alt: The Back and Next keys of a page.
---
