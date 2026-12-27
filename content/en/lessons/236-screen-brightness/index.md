---
# Device lesson: make the screen brighter when you can't see it, and dimmer when it glares. Not learner text.
# Why this lesson: in the sun or by a window the screen looks dim, and in a dark room at night it glares. One slider
#   does it. Next door: 27 (bigger text), 108 (warmer colours in the evening), 205 (dark mode).
# Facts (read 2026-12-27):
# - Android: one swipe down from the top shows the first quick settings, a second swipe shows them all
#   (https://support.google.com/android/answer/9083864). Pixel: "Brightness level" and "Adaptive brightness", on unless
#   you change it (https://support.google.com/pixelphone/answer/6111557). Samsung's quick panel opens with a swipe from
#   the top-right corner (docs/ui-labels.md, One UI 8.5). Where the slider sits differs by phone, so the text says
#   "the slider with the sun" and names no screen words.
# - iPhone: drag the brightness control in Control Center up or down; Auto-Brightness is on unless you change it
#   (https://support.apple.com/guide/iphone/iph60ba71065/ios). Control Center: swipe down from the top-right corner;
#   iPhone SE: swipe up from the bottom; close it by swiping up from the middle (iPhone SE: press the Home button), as in lesson 124.
# - Windows: select the network icon on the right of the taskbar and drag the brightness slider; there may be no slider
#   with an external monitor, so use its buttons (https://support.microsoft.com/help/4026946). The network, sound and
#   battery icons open the same panel (see lesson 238), so the text says the internet or speaker sign.
# - Mac: the brightness keys in the top row; Control Center › the brightness slider
#   (https://support.apple.com/guide/mac-help/mchlgtd_bright01/mac).
# - Chromebook: the "decrease / increase screen brightness" keys in the top row
#   (https://support.google.com/chromebook/answer/1047364). The slider behind the time is in the tip; Google's page
#   doesn't mention it.
# Pictures: wordless drawings shared by every language (media/shared/brightness/).
id: 236-screen-brightness
status: published
order: 505
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "853bdd2a0bcc", practice: "778e4e5a7678"}
unverified: "Nobody has checked on a real device whether the Pixel and Samsung slider shows after the first swipe, or whether the Chromebook's panel behind the time has a brightness slider"
title: Make the screen brighter or dimmer
summary: You can hardly see the screen in the sun, and it glares at night? One slider with a sun makes it brighter or darker.
minutes: 2
recipe: how-to
level: start
teaches: [screen-brightness]
skills: {screen-brightness: Change the screen brightness}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A slider with a sun changes the brightness. Move it right or up for a brighter screen, left or down for a darker one.
  - On Android, swipe down from the top of the screen. On an iPhone, swipe down from the top-right corner.
  - On Windows, click the internet sign at the bottom right. On a Mac, click the sign with two switches at the top right.
  - On many computers, the keys with a sun in the top row of the keyboard change the brightness too.
steps:
  - title: The screen is dim or glaring
    kind: read
    text: |
      By a window or outdoors the screen looks dim, and at night in a dark room the same screen glares.
    compare:
      - text: Bring the screen closer to your eyes
        why: It won't help. A dim screen stays dim.
        good: false
      - text: Move the slider with the sun
        why: Right. The screen gets brighter or dimmer at once.
        good: true
  - title: Change the brightness
    kind: do
    only: [android]
    away: true
    text: Swipe down from the top of the screen (1). Move the slider with the sun (2) right for a brighter screen, left for a dimmer one.
    image:
      src: media/shared/brightness/bright-android.svg
      alt: 'Two Android phones. 1: on the home screen, an arrow from the top down. 2: at the top of the panel that opens, a wide slider with a sun is outlined.'
    tip: No slider? Swipe down once more. On a Samsung phone, swipe from the top-right corner.
  - title: Change the brightness
    kind: do
    only: [iphone]
    away: true
    text: Swipe down from the top-right corner of the screen (1). Move the slider with the sun (2) up for a brighter screen, down for a dimmer one. When you're done, swipe up from the middle of the screen.
    image:
      src: media/shared/brightness/bright-iphone.svg
      alt: 'Two iPhones. 1: on the home screen, an arrow down from the top-right corner. 2: in Control Center, a tall slider with a sun is outlined.'
    tip: An iPhone with a round button at the bottom? Swipe up from the bottom to open Control Center, and press the round button to close it.
  - title: Change the brightness
    kind: do
    only: [windows]
    away: true
    text: At the bottom right, click the internet or speaker sign (1). Move the slider with the sun (2) right for a brighter screen, left for a dimmer one.
    image:
      src: media/shared/brightness/bright-windows.svg
      alt: 'A screen. 1: at the bottom right, the internet, speaker and battery signs are outlined. 2: in the panel that pops up, the slider with a sun is outlined.'
    tip: No slider? That happens with a separate monitor; use its own buttons. On a laptop, the keys with a sun change the brightness too.
  - title: Change the brightness
    kind: do
    only: [mac]
    away: true
    text: At the top right, click the sign with two switches (1). Move the slider with the sun (2) right for a brighter screen, left for a dimmer one.
    image:
      src: media/shared/brightness/bright-mac.svg
      alt: 'A screen. 1: at the top right, the sign with two switches is outlined. 2: in the panel that opens, the slider with a sun is outlined.'
    tip: The keys with a sun in the top row of the keyboard change the brightness too.
  - title: Change the brightness
    kind: do
    only: [chromebook]
    away: none
    text: In the top row of the keyboard, press the key with the small sun (1) for a dimmer screen. The key with the big sun (2) makes it brighter.
    image:
      src: media/shared/brightness/bright-chromebook.svg
      alt: 'A computer keyboard. In the top row, 1: the key with a small sun is outlined, 2: the key with a big sun next to it is outlined.'
    tip: You'll also find a slider with a sun when you click the time at the bottom right.
  - title: Find a comfortable brightness
    kind: do
    away: none
    text: It's comfortable when the letters are clear and the screen doesn't glare. If not, move the slider again (1); on a computer, the keys with a sun work too. A dimmer screen also saves battery.
    image:
      src: media/shared/brightness/bright-comfort.svg
      alt: 'A card with text, and under it a slider between a small and a big sun. 1: the handle of the slider, in the middle, is outlined.'
---
The screen gets brighter and darker on its own? The device adjusts to the light around it, so now and then you'll move the slider again.

In the evening, warmer screen colours are even easier on the eyes. [Make your screen warmer in the evening](lesson:108-warm-screen) shows how.
