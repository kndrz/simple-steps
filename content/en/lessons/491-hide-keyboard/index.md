---
# Lesson: hide the phone keyboard when it covers the button you need to press, and bring it back. Not learner text.
# Why this lesson: filling in a form (signing up, ordering, signing in), the Next or Send button stays under the
#   keyboard. Beginners don't know how to hide it, so they close the app and type everything again, or go back a few
#   times and lose what they typed. Next to it: 23 (type and fix text).
# Facts (read 2026-12-28):
# - Android Developers, "Handle input method visibility" (https://developer.android.com/training/keyboard-input/visibility):
#   the user hides the keyboard with a system control such as the Back button ("The user presses the back key or swipe
#   gestures with the back navigation").
# - Google Android Help, "Get around on your Android phone" (https://support.google.com/android/answer/9079644): with
#   gesture navigation you go back by swiping from the left or right edge; with 3-button navigation, with Back.
# - AOSP SystemUI (NavigationBarFragment, NAVIGATION_HINT_BACK_ALT; a copy at
#   https://gitlab.e.foundation/e/os/android_frameworks_base/-/commit/137ae697c359bcf7b97c7d6597fa433b23478488): while
#   the keyboard is open, Back shows as its dismiss button; in the 3-button bar, an arrow pointing down.
# - Samsung Community (https://eu.community.samsung.com/t5/galaxy-s23-series/minor-suggestion-show-button-to-hide-keyboard/td-p/7505304):
#   Settings > Display > Navigation bar > "Show button to hide keyboard"; with swipe gestures, a button to hide the
#   keyboard shows at the bottom of the screen; with it off, pressing the screen above the keyboard hides it.
# - The iPhone has no button of its own to hide the keyboard (only the iPad has one). Pressing an empty spot above the
#   keyboard or swiping down usually hides it, but not in every app (AppleVis discussion
#   https://www.applevis.com/comment/112337; Apple Community https://discussions.apple.com/thread/255897235, iOS 18:
#   neither worked in one app). So the lesson also teaches scrolling down to the button.
# Pictures: new wordless media/shared/hidekb/covered.svg, android.svg, iphone.svg, button.svg.
id: 491-hide-keyboard
status: published
order: 760
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "1b2a8d7c912f", practice: "d417dbc30b23"}
title: The keyboard covers the button you need? Hide it
summary: Filling in a form on your phone, and the keyboard covers the button you need to press? Hide it; what you typed stays, and the button shows again.
minutes: 2
recipe: how-to
level: start
teaches: [hide-keyboard]
skills: {hide-keyboard: Hide the keyboard on a phone}
uses: [type-text]
platforms: [android, iphone]
short:
  - The keyboard covers a button? Hide it; what you typed stays.
  - On an Android phone, press the down arrow at the bottom of the screen, or go back once.
  - On an iPhone, press an empty spot above the keyboard.
  - Need the keyboard again? Press the field.
steps:
  - title: When do you need it?
    kind: read
    text: |
      You're filling in a form, and the keyboard covers the button you need to press (1). Hide it; the button shows again (2), and what you typed stays.
    image:
      src: media/shared/hidekb/covered.svg
      alt: 'Two phones with an arrow between them. On the left, a form with two fields; 1: the keyboard at the bottom, outlined. On the right, no keyboard; 2: a blue button at the bottom, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You're booking a doctor's appointment and have typed your phone number. You can't see the button you need to press; the keyboard covers it. What do you do?
    compare:
      - text: I close the app and start again
        why: No. What you typed will be lost. Hiding the keyboard is enough.
        good: false
      - text: I hide the keyboard
        why: Good. The number stays, and the button shows.
        good: true
  - title: Press the down arrow
    kind: do
    only: [android]
    away: none
    field: Type here
    text: Press the field below. When the keyboard appears, press the down arrow at the bottom (1).
    image:
      src: media/shared/hidekb/android.svg
      alt: 'Two phones with an arrow between them. On the left, the keyboard is open, with three signs under it; 1: the down arrow, outlined. On the right, no keyboard, and a blue button shows.'
    tip: No arrow? Swipe from the left or right edge of the screen towards the middle.
    warning: Press it once. Press it a second time, and you go back to the previous page.
  - title: Press above the keyboard
    kind: do
    only: [iphone]
    away: none
    field: Type here
    text: Press the field below. When the keyboard appears, press an empty spot above it (1).
    image:
      src: media/shared/hidekb/iphone.svg
      alt: 'Two phones with an arrow between them. On the left, the keyboard is open; 1: an empty spot above it, outlined. On the right, no keyboard, and a blue button shows.'
    tip: Still there? Swipe down on the screen above the keyboard.
  - title: Press the button
    kind: do
    away: true
    text: Go back to your form and hide the keyboard. Press the button (1). Can't see it? Scroll down (2).
    image:
      src: media/shared/hidekb/button.svg
      alt: 'Two phones. On the left, a form with no keyboard; 1: a blue button at the bottom, outlined. On the right, a longer form; 2: a finger and an arrow pointing up, outlined.'
    tip: Need to fix what you typed? Press the field; the keyboard comes back.
---
The lesson [“Type and fix a message”](lesson:23-type-text) shows how to type and fix text on a phone.
