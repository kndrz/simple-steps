---
# Phone lesson: the phone doesn't ring and a moon shows at the top of the screen; turn off Do Not Disturb (Android)
#   or a Focus (iPhone). Not learner text.
# Why: the mode comes on with one press in Quick Settings or Control Center, and calls and messages start arriving
#   silently. Neighbours: 99 (quiet at night on a schedule), 154 (ringer volume), 50 (silent mode).
# Facts (read 2026-12-28):
# - Android Help 9069335: swipe down from the top of the screen, tap "Do Not Disturb"; "Press the volume down button
#   and tap Turn off now"; on newer versions, "Settings" > "Modes" > "Do Not Disturb". Samsung's tile is "Do not
#   disturb" (lesson 99's facts).
# - Apple iPhone User Guide iph5c3f5b77b: open Control Center, then tap "Focus"; tap an active Focus to turn it off.
#   Its symbol shows in the status bar and on the Lock Screen. A Focus that is on may show its own name on the button,
#   so the lesson describes it (the moon). Control Center opens with a swipe down from the top-right corner; on an
#   iPhone with a Home button, with a swipe up from the bottom edge (lesson 236's facts).
# Pictures: wordless drawings (media/shared/dnd/).
id: 437-dnd-off
status: published
unverified: "Samsung and other phones may name the tiles differently; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "10ed6eee7577", practice: "3a42dce5c4b7"}
order: 706
group: device
reviewed: 2026-12-28
title: The phone doesn't ring and there's a moon at the top? Turn off Do Not Disturb
summary: Calls and messages arrive silently, and a moon shows at the top of the screen? Do Not Disturb is on. You'll turn it off in a few seconds.
minutes: 2
recipe: how-to
level: everyday
teaches: [dnd-off]
uses: [silent-mode]
skills: {dnd-off: Turn off Do Not Disturb}
platforms: [android, iphone]
short:
  - A moon at the top of the screen means Do Not Disturb is on. The phone then doesn't ring or beep.
  - On Android, swipe down from the top of the screen and press the blue tile with the moon.
  - On an iPhone, swipe down from the top-right corner and press the white button with the moon.
steps:
  - title: What it looks like
    kind: read
    text: A small moon shows at the top of the screen, next to the clock or the battery. The phone doesn't ring or beep. All you get are missed call notifications. This is Do Not Disturb. On an iPhone, it's called “Focus”.
    image:
      src: media/shared/dnd/moon.svg
      alt: 'Two locked phones. Both have a small moon sign at the top of the screen and a notification with a red phone sign at the bottom.'
  - title: Turn off the moon
    kind: do
    away: true
    only: [android]
    text: Swipe down from the very top of the screen (1), and Quick Settings show up. Press the blue tile with the moon, **Do Not Disturb** (2). It turns grey, and the phone rings again.
    image:
      src: media/shared/dnd/off-android.svg
      alt: 'Two phones. 1: an arrow pointing down at the top of the screen is ringed. 2: on the next screen, a blue tile with a moon among grey tiles is ringed.'
      marked: [Do Not Disturb]
    tip: On a Samsung phone, this tile is called “Do not disturb”. Another way is to press the volume down button, then “Turn off now”.
  - title: Turn off the moon
    kind: do
    away: true
    only: [iphone]
    text: Swipe down from the top-right corner of the screen (1), and Control Center opens. Press the white button with the moon (2). It turns grey, and the phone rings again.
    image:
      src: media/shared/dnd/off-iphone.svg
      alt: 'Two iPhone screens. 1: an arrow pointing down in the top-right corner is ringed. 2: in Control Center, a white button with a purple moon is ringed.'
    tip: Is there a round button below the screen? Then Control Center opens with a swipe up from the bottom edge of the screen.
---
Want the phone quiet only at night? [Let it go quiet on its own](lesson:99-night-quiet). No moon, but you still don't hear calls? [Turn the ringer up](lesson:154-ringer-volume).
