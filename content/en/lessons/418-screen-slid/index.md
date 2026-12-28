---
# Phone lesson: the screen picture slid down halfway: that is Reachability on an iPhone or one-handed mode on Android;
#   bring the picture back and, if it gets in the way, switch the feature off. Not learner text.
# Why: a swipe down on the bottom edge pulls the whole picture down so that the thumb reaches the top; the top stays
#   empty, and the screen seems broken.
# Facts (read 2026-12-28):
# - Apple iPhone User Guide iph145eba8e9 (iOS 27), "Reach the top of the iPhone screen with one hand": Settings >
#   Accessibility > Touch > Reachability; "swipe down on the bottom edge of the screen"; to return to the full screen,
#   tap the upper half of the screen.
# - Android Accessibility Help 12652418: search Settings for "One-handed mode", switch "Use one-handed mode". The help
#   doesn't say how to bring the picture back; Android Central (2021): tap the top part of the screen or swipe up from
#   the bottom (see unverified).
# - Samsung Support ANS10001927: Settings > Advanced features > One-handed mode, the switch at the top; the display
#   shrinks; "If your screen turns off or if you lock your phone, the display will revert to its original size."
# Pictures: wordless drawings (media/shared/reach/).
id: 418-screen-slid
status: published
unverified: "the Google help doesn't say how to bring the picture back on Android; the Samsung names weren't checked on a real screen; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "d2e3cf677c64", practice: "1092ab29850c"}
order: 687
group: device
reviewed: 2026-12-28
title: The phone picture slid down? Put it back in place
summary: The top is suddenly empty, and the apps slid down to the middle of the screen? The phone isn't broken. One-handed mode came on. One press brings the picture back, and you can switch the mode off in Settings.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-slid]
uses: [settings-search]
skills: {screen-slid: Bring back a phone picture that slid down}
platforms: [android, iphone]
short:
  - Your phone isn't broken. One-handed mode came on. It lowers the picture so that your thumb reaches the top.
  - Press the empty top of the screen, and the picture goes back in place.
  - To stop it coming back on an iPhone, open “Settings” › “Accessibility” › “Touch” and turn off the “Reachability” switch.
  - On an Android phone, search Settings for “One-handed mode” and turn off the switch.
steps:
  - title: What it looks like
    kind: read
    text: The top half of the screen is suddenly empty, and the apps slid down. That's one-handed mode. It lowers the picture so that your thumb reaches the top. It usually comes on when you swipe down on the bottom edge of the screen by accident.
    image:
      src: media/shared/reach/slid.svg
      alt: 'Two phones with an arrow between them. On the left, the usual home screen. On the right, the same screen slid down: the top half is empty, and the apps are at the bottom.'
  - title: Bring the picture back
    kind: do
    away: true
    only: [iphone]
    text: Press the empty top of the screen (1). The picture goes back in place.
    image:
      src: media/shared/reach/back-iphone.svg
      alt: 'A phone whose picture slid down. 1: the empty top part of the screen is ringed.'
  - title: Bring the picture back
    kind: do
    away: true
    only: [android]
    text: Press the empty top of the screen (1), or swipe up from the bottom edge. The picture goes back in place.
    image:
      src: media/shared/reach/back-android.svg
      alt: 'A phone whose picture slid down. 1: the empty top part of the screen is ringed.'
    tip: On a Samsung phone, the whole picture shrank into a corner? Lock the phone and unlock it again. The picture goes back to its usual size.
  - title: So that it doesn't come back
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” › “Accessibility” and press **Touch** (1). Turn off the **Reachability** switch (2).
    image:
      src: media/shared/reach/settings-iphone.svg
      alt: 'Two phones. 1: in the list, a line with a hand sign is ringed. 2: on the next screen, a line with a switch that is on is ringed.'
      marked: [Touch, Reachability]
    tip: Can't find “Touch”? Scroll down the list.
  - title: So that it doesn't come back
    kind: do
    away: true
    only: [android]
    text: Open “Settings”. Press the search box at the top, type “One-handed mode” and open the first result (1). Turn off the **Use one-handed mode** switch (2).
    image:
      src: media/shared/reach/settings-android.svg
      alt: 'Two phones. 1: in the Settings search results, the first line is ringed. 2: on the next screen, a line with a switch that is on is ringed.'
      marked: [Use one-handed mode]
    tip: On a Samsung phone, turn off the switch at the top of this page.
---
Want to type with one hand? You can [move the keyboard to the edge](lesson:340-one-handed-keyboard).
