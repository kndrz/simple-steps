---
# Lesson: the phone says "No SIM": restart it, take the card out and put it back, then contact the mobile operator. Not
#   learner text.
# Translated from the Lithuanian lesson. Why: the phone suddenly can't make calls; people think it's broken and buy a new
#   one. Next door: 56 (restart the phone), 221 (SIM PIN and PUK), 200 (the card tray).
# Facts (read 2026-12-28):
# - Apple "If you see 'Invalid SIM' or 'No SIM'" (https://support.apple.com/108914, published 2026-12-14): check that you have
#   an active plan with your carrier; restart; check for a carrier settings update; eSIM: contact the carrier; remove the
#   SIM from the tray and put it back; the tray must close completely; try another SIM; a carrier store can test with
#   another SIM, and you might need a replacement.
# - The iPhone's status bar says "No SIM" (in Lithuanian iOS 26.7.1, SystemStatusServer.framework, NO_SIM). Android phones
#   may use other words.
# - A new card keeps the number (O2, https://o2.co.uk/simswap): "If your SIM is lost or damaged" ... "Your replacement SIM
#   will come activated and set up with your existing number".
# Pictures: a new wordless drawing, media/shared/nosim/status.svg; the restart is lesson 56's media/shared/restart/; the card
#   tray is lesson 200's media/shared/erase/cards-iphone.svg (the side of a phone, no maker's marks).
id: 460-no-sim
status: published
unverified: "nobody has seen Android phones' message about the SIM card; the words may differ"
order: 729
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "df86470f1b1d", practice: "5f7edbc9a8b4"}
title: The phone says “No SIM”? Restart it and check the card
summary: Instead of the signal bars, the top of the screen says “No SIM”? The phone can't see the card, so you can't make calls. Restart it, then take the card out and put it back.
minutes: 3
recipe: how-to
level: everyday
teaches: [no-sim]
skills: {no-sim: Get your calls back when the phone can't see the SIM card}
uses: [restart-phone]
platforms: [android, iphone]
short:
  - “No SIM” means the phone can't see the card. Wi-Fi still works.
  - Restart the phone.
  - No luck? Take the card out and put it back, and push the tray in all the way.
  - Still nothing? Contact your mobile operator; a new card keeps the same number.
steps:
  - title: What does it mean?
    kind: read
    text: |
      The top of the screen says “No SIM” instead of the signal bars, or shows a crossed-out card (1). The phone can't see the card: no calls, text messages or mobile data. Wi-Fi still works.
    image:
      src: media/shared/nosim/status.svg
      alt: 'The top of a phone screen, enlarged. 1: in place of the signal bars, a SIM card with a line through it, outlined.'
  - title: What do you do?
    kind: read
    text: |
      In the morning, the phone says “No SIM”. What do you do?
    compare:
      - text: I buy a new phone
        why: No. Restarting the phone is often enough.
        good: false
      - text: I restart the phone
        why: Right. That often helps.
        good: true
  - title: Restart the phone
    kind: do
    only: [android]
    away: true
    text: Press and hold the side button and a volume button (1). On a Samsung, volume down; on a Pixel, volume up. When big buttons appear on the screen, press **Restart** (2).
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Two phones. 1: the buttons on the right side, outlined. 2: on the darkened screen, two round buttons; the lower one, with a circular arrow, outlined.'
      marked: [Restart]
    tip: After the restart, the phone asks for a SIM PIN? The lesson “The phone asks for a SIM PIN or PUK” helps.
  - title: Restart the phone
    kind: do
    only: [iphone]
    away: true
    text: Press and hold the side button and either volume button (1). When a slider appears at the top, let go and swipe it to the right (2). After half a minute, hold the side button until the screen lights up.
    image:
      src: media/shared/restart/restart-hold-iphone.svg
      alt: 'Two iPhone screens. 1: the side button on the right and a volume button on the left, outlined. 2: at the top, a slider with a red circle and an arrow to the right, outlined.'
    tip: After the restart, the phone asks for a SIM PIN? The lesson “The phone asks for a SIM PIN or PUK” helps.
  - title: Take the card out and put it back
    kind: do
    away: none
    text: Push a paper clip into the little hole on the side of the phone (1) and pull out the tray. Take out the card (2), put it back, and push the tray in all the way.
    image:
      src: media/shared/erase/cards-iphone.svg
      alt: 'The side of a phone and the card tray, pulled out. 1: a small hole with a pin in it, outlined. 2: a white SIM card in the tray, outlined.'
    tip: Don't force the paper clip. No card? The number may be an eSIM, inside the phone; then call your mobile operator.
  - title: Still nothing?
    kind: do
    away: none
    text: Call your mobile operator from another phone, or go to one of its shops. They'll check that your number works. If the card is broken, you'll get a new one (1); your number stays the same.
    image:
      src: media/shared/nosim/new-card.svg
      alt: 'An old SIM card with a red cross, an arrow and a new card. Above both, the same number as dots. 1: the new card with a green tick, outlined.'
---
How to restart a phone that's stuck is shown in the lesson [“Phone stuck? Restart it”](lesson:56-restart-phone).

The phone asks for a SIM PIN or PUK? The lesson [“The phone asks for a SIM PIN or PUK”](lesson:221-sim-pin) helps.
