---
# Device lesson: lock the screen's orientation so it doesn't turn sideways while you read lying down. Not learner text.
# Why: lying down or showing a photo, the screen flips sideways, and people don't know how to stop it.
# Facts (2026-12-26):
# - Samsung (Samsung's support page "What to do if the phone screen doesn't rotate"): swipe down from the top to
#   open the Quick panel; the "Auto rotate" button is blue when on; when off it's grey and shows "Portrait" or
#   "Landscape". No button? More options › Edit buttons.
# - Pixel / Android (Google Accessibility help 6006961): Settings › Display & touch › Auto-rotate screen. Nobody read
#   the Quick Settings tile's name on a Pixel, hence `unverified:`.
# - iPhone (Apple 118226 and the iPhone User Guide, "Change or lock the screen orientation"): open Control Center
#   (swipe down from the top-right corner; on an iPhone with a Home button, up from the bottom) and tap Portrait
#   Orientation Lock; the button turns red when the orientation is locked, and its sign shows in the status bar.
# A fork: take the words from your country's Samsung and Apple help pages.
# Pictures: drawings without words, shared by every language (media/shared/rotate/).
id: 93-rotation-lock
status: published
translatedFrom: {lang: lt, source: "5fe6f5390f61", practice: "c8adc0ad6291"}
order: 325
group: device
reviewed: 2026-12-26
unverified: "The Android button's name comes from Samsung's help; nobody checked it on other phones"
title: Stop the screen turning sideways
summary: The screen flips sideways when you lie down to read? Lock its orientation with one button, and it stays upright.
minutes: 2
recipe: how-to
level: start
teaches: [rotation-lock]
skills: {rotation-lock: Lock the screen orientation}
platforms: [android, iphone]
short:
  - On an Android phone, swipe down from the top of the screen and press “Auto rotate”. The button turns grey.
  - On an iPhone, swipe down from the top-right corner and press the button with a lock and a circular arrow. It turns red.
  - Want to watch a video sideways? Press the same button again.
steps:
  - title: Why does the screen turn?
    kind: read
    text: The phone senses how you hold it and turns the screen. When you're lying down or showing a photo, that gets in the way. Lock the orientation, and the screen stays upright however you hold the phone.
    image:
      src: media/shared/rotate/rotate-idea.svg
      alt: 'A phone on its side, its text turned sideways. An arrow, and beside it a lock with a circular arrow around it.'
  - title: Lock the orientation
    kind: do
    only: [android]
    away: true
    text: Swipe down from the top of the screen (1). Press the blue **Auto rotate** button (2). It turns grey.
    image:
      src: media/shared/rotate/rotate-android.svg
      alt: 'A phone with Quick Settings buttons. 1: an arrow down from the top of the screen. 2: the blue button with a circular arrow, outlined.'
      marked: [Auto rotate]
    tip: Can't see the button? Swipe down once more to open all the buttons. On a Samsung, the grey button says “Portrait”. That's how it should be.
  - title: Lock the orientation
    kind: do
    only: [iphone]
    away: true
    text: Swipe down from the top-right corner of the screen (1). Press the button with a lock and a circular arrow (2). It turns red.
    image:
      src: media/shared/rotate/rotate-iphone.svg
      alt: 'iPhone Control Center. 1: an arrow down from the top-right corner. 2: the grey button with a lock and a circular arrow, outlined.'
      marked: [button with a lock and a circular arrow]
    tip: An iPhone with a round button at the bottom? Swipe up from the bottom of the screen. The button is called “Portrait Orientation Lock”.
  - title: Check it
    kind: do
    away: true
    text: Turn the phone on its side (1). The text stays upright. It won't turn.
    image:
      src: media/shared/rotate/rotate-check.svg
      alt: 'A phone on its side. 1: the whole phone, outlined; its text stayed upright with the phone. Beside it, a green tick.'
    tip: Still turning? The button hasn't locked it yet. Press it again and look at its colour.
---
Want to watch a video full screen, sideways? Press the same button again, and lock it again when you're done.
