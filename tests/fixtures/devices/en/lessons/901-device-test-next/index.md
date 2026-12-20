---
# Second test lesson for steps per device, right after 900-device-test in the walking order:
# "Next lesson" at the end of 900 on an iPhone leads to this lesson's iPhone steps.
id: 901-device-test-next
status: published
order: 901
group: device
title: Lock the screen (test lesson)
summary: A second lesson whose steps differ between Android and iPhone.
minutes: 3
level: everyday
teaches: [this-website]
platforms: [android, iphone]
short:
  - Open the settings of your phone.
  - Choose how soon the screen locks itself.
  - A short time keeps your phone safer.
steps:
  - title: Open the settings
    kind: do
    text: |
      Press **Settings** on the home screen.
    image:
      src: media/shared/how-to-use/screen.svg
      alt: A phone screen with one icon marked.
      marked: ['Settings']
  - title: Press Auto-Lock
    kind: do
    only: [iphone]
    text: |
      Press **Auto-Lock** and choose a time.
    image:
      src: media/shared/how-to-use/tick.svg
      alt: A setting with a tick next to it.
      marked: ['Auto-Lock']
  - title: Press Screen timeout
    kind: do
    only: [android]
    text: |
      Press **Screen timeout** and choose a time.
    image:
      src: media/shared/how-to-use/bigger.svg
      alt: A list of settings with one line marked.
      marked: ['Screen timeout']
---
