---
# Phone lesson: the three buttons at the bottom of the phone (Back, Home, Overview) are gone and only a line is left;
#   the phone switched to gesture navigation; get around with gestures for now, then bring the buttons back. Not
#   learner text.
# Why: after an update, or someone else's "help", the buttons vanish, and the person no longer knows how to go back.
#   Gestures come first, because without them it's hard even to reach Settings.
# Facts (read 2026-12-28):
# - Android Help 9079644 ("Get around on your Android device"): gesture navigation, go back by swiping from the left
#   or right edge of the screen, go Home by swiping up from the bottom; 3-button navigation, Back, Home, Overview;
#   Pixel: System > Navigation mode, others: System > Gestures > Navigation mode; options "Gesture navigation" and
#   "3-button navigation".
# - Samsung Support (2024-11-12): Settings > Display > Navigation bar; options "Buttons" and "Swipe gestures".
# Pictures: wordless drawings (media/shared/navbuttons/).
id: 428-nav-buttons
status: published
unverified: "the order of the Settings search results and the Samsung names weren't checked on a real screen; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "fa29a5213a48", practice: "1483efd0f955"}
order: 697
group: device
reviewed: 2026-12-28
title: The three buttons at the bottom of the phone are gone? Bring them back
summary: The buttons at the bottom of the phone are gone, and only a line is left? Your phone isn't broken. It switched to gestures. Here's how to get by with gestures for now and how to bring the buttons back.
minutes: 3
recipe: how-to
level: everyday
teaches: [nav-buttons-back]
uses: [settings-search]
skills: {nav-buttons-back: Bring back the three buttons at the bottom of the phone}
platforms: [android]
short:
  - Your phone isn't broken. It switched to gestures.
  - To go back, swipe from the left or right edge of the screen towards the middle. To go Home, swipe up from the bottom.
  - To bring the buttons back, search Settings for “Navigation mode” and choose “3-button navigation”.
  - On a Samsung phone, open “Settings” › “Display” › “Navigation bar” and choose “Buttons”.
steps:
  - title: What it looks like
    kind: read
    text: There used to be three buttons at the bottom of the phone, for back, the Home screen and recent apps. Now only a line is left. It isn't a fault. The phone switched to gestures. You can bring the buttons back.
    image:
      src: media/shared/navbuttons/gone.svg
      alt: 'Two phones with an arrow between them. At the bottom of the left one, three buttons: a triangle, a circle and a square. At the bottom of the right one, only a line.'
  - title: Use gestures for now
    kind: do
    away: true
    text: To go back, swipe from the left or right edge of the screen towards the middle (1). To go to the Home screen, swipe up from the bottom edge (2).
    image:
      src: media/shared/navbuttons/gestures.svg
      alt: 'A phone with an app open. 1: an arrow from the left edge of the screen towards the middle is ringed. 2: an arrow going up from the line at the bottom is ringed.'
    tip: To see your recent apps, swipe up from the bottom and hold your finger for a moment.
  - title: Bring the buttons back
    kind: do
    away: true
    text: Open “Settings”. Press the search box at the top, type “Navigation mode” and open the first result (1). Choose **3-button navigation** (2). The buttons come back.
    image:
      src: media/shared/navbuttons/settings.svg
      alt: 'Two phones. 1: in the Settings search results, the first line is ringed. 2: on the next screen, the second choice, with three small buttons, is ringed.'
      marked: [3-button navigation]
    tip: On a Samsung phone, open “Settings” › “Display” › “Navigation bar” and choose “Buttons”.
---
Did the whole picture slide down to the middle of the screen? [Put it back in place](lesson:418-screen-slid).
