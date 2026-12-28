---
# Phone lesson: a round button floats on the screen and never goes away (AssistiveTouch on an iPhone, the
#   accessibility button on Android); move it aside or turn it off. Not learner text.
# Why: the button comes on by accident (for example, with a triple press of a button), covers part of every app and
#   stays when you switch apps, so it looks like a virus or a fault. Neighbour: 235 (turn off the screen reader).
# Facts (read 2026-12-28):
# - Apple iPhone User Guide iph96b21954 ("Use AssistiveTouch on iPhone"): Settings > Accessibility > Touch >
#   AssistiveTouch, turned off with the same switch; you can drag the button to another edge of the screen.
# - Android Accessibility Help 7650693: the floating accessibility button; on Android 14 and later, touch and hold it
#   and drag it to "Remove"; otherwise Settings > Accessibility > the feature > untick its shortcut > "Save"; a button
#   dragged to the edge shrinks.
# Pictures: wordless drawings (media/shared/floatbutton/).
id: 427-floating-button
status: published
unverified: "the names on older Android versions weren't checked on a real screen; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "5ffa79fab4ff", practice: "25d512ef3b37"}
order: 696
group: device
reviewed: 2026-12-28
title: A round button floats on the screen? Hide it
summary: A round button appeared at the edge of the screen and won't go away? Your phone isn't broken. A help feature came on by accident. You can move the button aside or turn it off.
minutes: 2
recipe: how-to
level: everyday
teaches: [floating-button-off]
skills: {floating-button-off: Hide a round button that floats on the screen}
platforms: [android, iphone]
short:
  - It's a help feature that came on by accident. Your phone isn't broken.
  - Only its place bothers you? Press the button, hold, and drag it somewhere else.
  - On an iPhone, open “Settings” › “Accessibility” › “Touch” › “AssistiveTouch” and turn off the switch.
  - On Android, press the button, hold, and drag it onto the “Remove” sign at the bottom of the screen.
steps:
  - title: What it looks like
    kind: read
    text: A round button floats at the edge of the screen and stays when you switch apps. On an iPhone, it's AssistiveTouch. On Android, it's the accessibility button. It helps people who find buttons hard to press, but it often comes on by accident.
    image:
      src: media/shared/floatbutton/seen.svg
      alt: 'Two phones with apps. On the right of the left screen, a grey round button with white rings floats. On the right phone, a round button with a person sign.'
  - title: Turn off the button
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” › “Accessibility” › “Touch” and press **AssistiveTouch** (1). Turn off the **AssistiveTouch** switch (2). The button goes away.
    image:
      src: media/shared/floatbutton/iphone.svg
      alt: 'Two phones. 1: in the list, the first line is ringed. 2: on the next screen, a line with a switch that is on is ringed, and the round button still shows below.'
      marked: [AssistiveTouch]
    tip: Can't find “Touch”? Scroll down the list. Want to keep the button? Press it and drag it to a handier place.
  - title: Remove the button
    kind: do
    away: true
    only: [android]
    text: Press the button and drag it down without letting go (1). A **Remove** sign shows up at the bottom of the screen. Drag the button onto it and lift your finger (2).
    image:
      src: media/shared/floatbutton/android.svg
      alt: 'A phone. 1: the round button with a person sign is ringed, with a dotted line going down from it. 2: at the bottom of the screen, a dark circle with a cross is ringed.'
      marked: [Remove]
    tip: No sign showed up? Open “Settings” › “Accessibility”, find the feature that is on and turn off its shortcut. Want to keep the button? Drag it to the edge of the screen, and it shrinks.
---
Does the phone also read everything aloud? [Turn off the screen reader](lesson:235-screen-reader-off).
