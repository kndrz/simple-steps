---
# Device lesson: switch airplane mode on and off, on a plane and when the connection is stuck. Not learner text.
# Why: on a plane the crew asks for flight mode, and a phone left in it after landing "has no signal": calls
# don't come in. One button in the quick settings, no sign-in. Lesson 84 (mobile data) is next door.
# In the lesson the mode goes on and straight off in the same step: while it's on, the next page may not open.
# Facts (read 2026-12-26):
# - Android (Pixel help 2819583): swipe down from the top of the screen to switch airplane mode on or off;
#   Settings › Network & internet › Airplane mode. Wi-Fi and Bluetooth switched on in airplane mode are remembered.
# - Android help 2651367, for connection problems: switch airplane mode on, wait ten seconds, switch it off; the
#   path is "Network & internet or Connections › Airplane mode" ("Connections" is Samsung's settings section).
# - Samsung: the Quick panel opens with a swipe down from the top-right corner (Samsung's Galaxy S26 Quick panel
#   page, 2026-03-13). Samsung's UK pages call the button "Flight mode", Google's UK help "Aeroplane mode": the
#   template uses the base English screen words, as lessons 47 ("Flashlight") and 59 do.
# - iPhone (Apple's iPhone User Guide, Control Center): swipe down from the top-right corner (iPhone SE: up from
#   the bottom); the Airplane Mode, cellular data, Wi-Fi and Bluetooth controls are in the top-left group. The
#   button has no word on it, so the text says "the button with a plane" and the tip gives its name.
# - Apple 108785 (2026-02-19): if the airline allows it, Wi-Fi and Bluetooth can be used in Airplane Mode.
# - EASA ("Flight mode: is it still needed?", 2026-12-18): always follow the crew's instructions; the plane's Wi-Fi
#   is safe to use.
# A fork: take the words from your country's Google, Samsung and Apple help pages.
# Pictures: drawings without words, shared by every language (media/shared/airplane/).
id: 124-airplane-mode
status: published
translatedFrom: {lang: lt, source: "3a64f3eeb3ed", practice: "8a1759f7ce65"}
order: 364
group: device
reviewed: 2026-12-26
unverified: "The quick settings button's name “Airplane mode” comes from Google's help; nobody saw it on a Samsung or on a real screen"
title: Turn airplane mode on and off
summary: Asked to switch on flight mode on a plane? One button turns off calls and the internet, and after landing the same button brings them back.
minutes: 2
recipe: how-to
level: everyday
teaches: [airplane-mode]
skills: {airplane-mode: Turn airplane mode on and off}
platforms: [android, iphone]
short:
  - 'Android: swipe down from the top of the screen (on a Samsung, from the top-right corner) and press **Airplane mode**.'
  - 'iPhone: swipe down from the top-right corner and press the button with a plane. With a round button at the bottom, swipe up from the bottom.'
  - While it's on, a plane shows at the top of the screen, and calls and mobile internet don't work.
  - After landing, press the same button again, and the connection comes back.
steps:
  - title: The plane is about to take off
    kind: read
    text: |
      The crew asks you to switch on flight mode. On a phone it's called airplane mode.
    compare:
      - text: Silence the phone
        why: The phone goes quiet but stays connected.
        good: false
      - text: Switch the phone off completely
        why: No connection, but no photos or films either.
        good: false
      - text: Switch on airplane mode
        why: That works. Calls and the internet go off, and everything else keeps working.
        good: true
  - title: Switch it on and off again
    kind: do
    only: [android]
    away: none
    text: |
      Swipe down from the top (1) and press **Airplane mode** (2): a plane appears (3). Press the button again and swipe up to hide the buttons. When the signal is back, press “Continue”.

      On a Samsung, swipe down from the top-right corner.
    image:
      src: media/shared/airplane/airplane-android.svg
      alt: 'Quick settings on a phone. 1: an arrow down from the top. 2: the blue button with a plane, outlined. On the right, the top of the screen enlarged; 3: the plane by the battery, outlined.'
      marked: [Airplane mode]
    tip: Can't see the button? Swipe down once more to open all the buttons. Or open “Settings” › “Network & internet” (on a Samsung, “Connections”) › “Airplane mode”.
  - title: Switch it on and off again
    kind: do
    only: [iphone]
    away: none
    text: 'Swipe down from the top-right corner (1). Press the button with a plane (2): a plane appears (3). Press the button again and swipe up from the middle to close Control Center. When the signal is back, press “Continue”.'
    image:
      src: media/shared/airplane/airplane-iphone.svg
      alt: 'iPhone Control Center. 1: an arrow down from the top-right corner. 2: the orange button with a plane, outlined. On the right, the top of the screen enlarged; 3: the plane by the battery, outlined.'
      marked: [button with a plane]
    tip: An iPhone with a round button at the bottom? Swipe up from the bottom to open Control Center, and press the round button to close it. The plane button is called “Airplane Mode”.
  - title: Check that it's off
    kind: do
    away: none
    text: 'Look at the top of the screen (1). There should be no plane: you see the signal bars instead. Check this after landing too.'
    image:
      src: media/shared/airplane/airplane-check.svg
      alt: 'The top of a phone screen, enlarged. 1: the signal bars and the Wi-Fi sign, outlined; no plane. Next to it, a green tick.'
    tip: Plane still at the top? Swipe down and press the button with a plane again.
---
In the lesson, switch airplane mode on and straight off again. While it's on, other pages don't open without Wi-Fi. The plane has Wi-Fi, or you want to listen through wireless headphones? If the crew allows it, Wi-Fi and Bluetooth can be on in airplane mode too. Connection stuck, pages won't open? Switch airplane mode on, wait 10 seconds and switch it off: the phone connects again.
