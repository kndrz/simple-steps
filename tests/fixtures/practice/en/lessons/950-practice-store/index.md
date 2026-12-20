---
# Test lesson for "Try it" on the app-store screen (scripts/devices-e2e.mjs installs it into a
# scratch copy of the site; it is never in content/, so never in a real build or a fork).
id: 950-practice-store
status: published
order: 950
group: device
title: Install an app (test lesson)
summary: Find an app in the store and install it.
minutes: 5
level: everyday
teaches: [this-website]
short:
  - Open the app store and search for the app.
  - Press Install next to the right app, not next to an ad.
  - When it is installed, press Open.
steps:
  - title: Install the app
    kind: do
    text: |
      Search for the app and press **Install**.
    image:
      src: media/shared/how-to-use/screen.svg
      alt: A phone screen with one icon marked.
      marked: ['Install']
  - title: Open it
    kind: do
    text: |
      When it is installed, press **Open**. The new app is on your home screen too.
    image:
      src: media/shared/how-to-use/tick.svg
      alt: A setting with a tick next to it.
      marked: ['Open']
---
