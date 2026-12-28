---
# Lesson: the phone lost its mobile signal ("No Service", "SOS"). Not learner text.
# Translated from the Lithuanian lesson. Why: instead of signal bars there's nothing or "SOS", calls and texts don't
#   work, and people think the phone is broken. Airplane mode or a restart usually helps; otherwise, the mobile
#   operator. Next door: 124 (airplane mode), 56 (restart), 221 (SIM PIN), 232 (Wi-Fi calling), 139 (abroad).
# Facts (read 2026-12-28):
# - Apple Support "If you see SOS, No Service, or Searching on your iPhone or iPad" (https://support.apple.com/120000,
#   published 2026-12-14): "SOS" or "SOS only" means emergency calls still work; "No Service" or "Searching" means no
#   connection to a cellular network. Order: airplane mode for at least 15 seconds, then off; restart; contact the
#   carrier (account, coverage, outages, a blocked device); update; abroad, roaming; the SIM card.
# - The iPhone's words come from the source language's iOS 26.7.1 strings (applelocalization.com): the status bar's
#   NO_SERVICE and SOS_ONLY (SystemStatusServer-Telephony); the status bar shows "SOS".
# - Android phones show empty or crossed-out bars; their words differ by maker, so they aren't quoted. Samsung's help
#   (2022-01-03) also lists turning airplane mode off among the first steps.
# - The airplane mode steps and drawings are lesson 124's (the same alt texts).
# Pictures: a new wordless drawing in media/shared/nosignal/; the airplane mode drawings in media/shared/airplane/.
#   No country facts.
id: 442-no-signal
status: published
order: 711
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "99d17a12bb02", practice: "adbf3115fabf"}
title: No mobile signal on the phone? Turn airplane mode on and off
summary: The signal bars are empty, and calls and texts don't work? Airplane mode usually helps; turn it on, and after 15 seconds turn it off. Didn't help? Restart the phone.
minutes: 2
recipe: how-to
level: everyday
teaches: [no-signal]
skills: {no-signal: Get the mobile signal back}
uses: [airplane-mode, restart-phone]
platforms: [android, iphone]
short:
  - The signal bars are empty, or you see “SOS” in their place? The phone isn't connected to the mobile network.
  - Turn on airplane mode, wait 15 seconds and turn it off again.
  - Didn't help? Restart the phone.
  - Still no signal? Call your mobile operator from another phone, or go to one of its shops.
steps:
  - title: What is it?
    kind: read
    text: |
      The signal bars at the top of the screen are empty (1), or an iPhone shows “No Service” or “SOS”? The phone isn't connected to the mobile network, so calls and texts don't work.
    image:
      src: media/shared/nosignal/status.svg
      alt: 'The top parts of two phone screens, enlarged. On the left, full signal bars and a green tick. On the right, 1: empty bars with a small cross, outlined.'
    tip: It says “SOS”? You can still call an emergency number.
  - title: Turn it on and off again
    kind: do
    only: [android]
    away: none
    text: |
      Swipe down from the top (1) and press **Airplane mode** (2): a plane appears (3). Wait 15 seconds and press the button again.
    image:
      src: media/shared/airplane/airplane-android.svg
      alt: 'Quick settings on a phone. 1: an arrow down from the top. 2: the blue button with a plane, outlined. On the right, the top of the screen enlarged; 3: the plane by the battery, outlined.'
      marked: [Airplane mode]
    tip: On a Samsung, swipe down from the top-right corner.
  - title: Turn it on and off again
    kind: do
    only: [iphone]
    away: none
    text: 'Swipe down from the top-right corner (1). Press the button with a plane (2): a plane appears (3). Wait 15 seconds and press the button again.'
    image:
      src: media/shared/airplane/airplane-iphone.svg
      alt: 'iPhone Control Center. 1: an arrow down from the top-right corner. 2: the orange button with a plane, outlined. On the right, the top of the screen enlarged; 3: the plane by the battery, outlined.'
      marked: [button with a plane]
    tip: A phone with a round button at the bottom? Open Control Center by swiping up from the bottom of the screen.
  - title: Restart it
    kind: read
    text: |
      After a minute, the bars are still empty? Restart the phone; once it's off and on again, it looks for the network afresh.
    tip: The lesson “Phone stuck? Restart it” shows how to restart.
  - title: Still no signal?
    kind: read
    text: |
      Call your mobile operator from another phone, or go to one of its shops. They'll check whether the network works and whether your number is blocked. You may need a new SIM card.
    tip: Abroad? Check that roaming is on; the lesson “Avoid a big phone bill abroad” shows how.
---
The lesson [“Turn airplane mode on and off”](lesson:124-airplane-mode) shows it in more detail.

Weak signal at home, but the Wi-Fi works? The lesson [“Weak signal at home? Call over Wi-Fi”](lesson:232-wifi-calling) helps.
