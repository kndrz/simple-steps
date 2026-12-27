---
# Device lesson: Wi-Fi calling – one switch, and where the mobile signal is weak the phone calls over the home Wi-Fi.
# Not learner text. Why: calls break up or don't connect in a basement, a workshop, a house in the country or behind
# thick walls; the number stays the same, no app is needed, the person you call notices nothing.
# Next door: lesson 37 (connect to Wi-Fi, the same Wi-Fi sign of a few curved lines), lesson 82 (a phone call),
# lesson 59 (call sound), lesson 85 (hotspot), lesson 139 (data roaming, the same Settings search).
# Facts (read 2026-12-27):
# - Pixel (https://support.google.com/pixelphone/answer/14116080?hl=en, the part about Wi-Fi calling): Network &
#   internet › SIMs › Wi-Fi calling › turn "Use Wi-Fi calling" on or off, then place a test call; not all carriers
#   support Wi-Fi calling; check with the carrier for fees before turning it on.
# - Samsung (https://www.samsung.com/uk/support/mobile-devices/how-to-activate-wifi-calling-on-a-galaxy-smartphone,
#   updated 2025-01-16): swipe down twice from the top of the screen and tap the Wi-Fi Calling icon, or Phone › More
#   options › Settings › Wi-Fi Calling; a pop-up may ask for emergency details: enter them and tap Save; "Wi-Fi
#   Calling may not be available depending on your network and device"; preferences "Mobile network preferred" and
#   "Wi-Fi preferred" (so step 4 calls from a place with a weak signal, and its tip says why the sign may be missing).
# - Android makers name the line differently (Wi-Fi calling, Wi-Fi Calling), so the step uses the Settings search,
#   as lesson 139 does.
# - iPhone (https://support.apple.com/108066, published 2026-10-07): Settings › Cellular › Wi-Fi Calling › turn on
#   "Wi-Fi Calling on This iPhone" › Enable; "You might need to enter or confirm your address for emergency
#   services"; when Wi-Fi Calling is available, "Wi-Fi" appears in the status bar when you view Control Center; with
#   several SIMs, choose the line first; ask the carrier if it does not work. The iPhone User Guide
#   (https://support.apple.com/guide/iphone/iph78f4697ca/ios): "Wi-Fi" shows after the carrier's name; not every
#   carrier offers it.
# - Which operators offer it, and what calls cost, is a fact of one country (step 1 tip). The Lithuanian lesson names
#   its three operators from their own pages; none of them gives one price for calls over Wi-Fi abroad, so the lesson
#   only says "ask your operator".
# Translating: take the settings words of your language from the same help pages (?hl=<code> for Google,
# samsung.com/<country>/support for Samsung, support.apple.com/<lang-country>/guide/iphone/iph78f4697ca/ios for
# Apple). The word to search for is the start of the line's name in your language ("Wi-Fi calling" in English,
# „Wi-Fi skamb“ in Lithuanian, where the two makers' names share only that start).
# All pictures are wordless drawings shared by every language (media/shared/wificall/): Android's Settings search and
# the line found, with a handset and Wi-Fi curved lines; the iPhone's Settings line with a green antenna sign and the
# line on the next page; the switch still off and outlined, next to it switched on (iPhone: a window with two keys);
# a call screen and the top of the screen enlarged, with the handset and curved lines; the iPhone's Control Center
# and its top line enlarged, where the name Wi-Fi, drawn as lines, follows the operator's name (a bar): every
# language writes it the same way; for the test, a phone with empty signal bars and the Wi-Fi sign (no marks).
id: 232-wifi-calling
status: published
order: 501
group: device
reviewed: 2026-12-27
countryChecked: [step 1 tip]
translatedFrom: {lang: lt, source: "0ee6cc42bdfb", practice: "6757ac89c6ad"}
unverified: "Nobody tried the Settings search for “Wi-Fi calling” on a real Android phone; the Pixel, Samsung and iPhone words come from the help pages (2026-12-27), nobody has seen them on a real screen"
title: Weak signal at home? Call over Wi-Fi
summary: Calls break up in the basement, the workshop or a house in the country? Turn on one switch, and the phone calls over your home Wi-Fi, with the same number.
minutes: 3
recipe: how-to
level: everyday
teaches: [wifi-calling]
uses: [connect-wifi, phone-call]
skills: {wifi-calling: Call over Wi-Fi where the signal is weak}
platforms: [android, iphone]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: which operators offer Wi-Fi calling
short:
  - Weak signal in the basement or behind thick walls, but the Wi-Fi works? The phone can call over Wi-Fi, with the same number and no extra app.
  - On an Android phone, search Settings for “Wi-Fi calling”, press the line it finds and turn on the switch.
  - On an iPhone, open **Settings**, press **Cellular**, then **Wi-Fi Calling**, and turn on the switch.
  - No such line? The phone or the operator doesn't offer this yet. Ask your operator.
  - Call as usual. During a call over Wi-Fi, the top of the screen shows a handset with the Wi-Fi curved lines. On an iPhone, it shows “Wi-Fi” next to the operator's name.
steps:
  - title: Why it helps
    kind: read
    text: Weak signal in the basement, the workshop or behind thick walls, but the Wi-Fi works? The phone can call over Wi-Fi. Same number, no extra app, and the person you call notices nothing.
    compare:
      - text: Go to the window or outside for every call
        why: A nuisance, and the call can still drop.
        good: false
      - text: Turn on Wi-Fi calling once
        why: From then on, the phone calls over Wi-Fi by itself where the signal is weak.
        good: true
    tip: Most big operators offer Wi-Fi calling. Calls usually count as ordinary calls, from your plan's minutes. Ask your operator what they cost abroad.
  - title: Find the setting
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifier at the top (1). Type “Wi-Fi calling” and press the line it finds (2). No such line? The phone or the operator doesn't offer this yet.
    image:
      src: media/shared/wificall/find-android.svg
      alt: 'Two Android phones. 1: the search field with a magnifying glass at the top of Settings, outlined. 2: after typing, the first line found, with a handset and Wi-Fi curved lines, outlined.'
      marked: [magnifier]
      unmarked: {Settings: earlier}
    tip: 'The line is called **Wi-Fi calling**, on a Samsung **Wi-Fi Calling**. The search found nothing? Check for yourself: on a Pixel, press **Network & internet**, then **SIMs**. On a Samsung, look for the **Wi-Fi Calling** button in the Quick settings panel.'
  - title: Find the setting
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Cellular**, the row with a green antenna sign (1). Then press **Wi-Fi Calling** (2). No such row? The operator doesn't offer this yet.
    image:
      src: media/shared/wificall/find-iphone.svg
      alt: 'Two iPhones. 1: in Settings, the row with a green antenna sign, outlined. 2: on the next page, in the lower group, the second row with an arrow to the right, outlined.'
      marked: [Cellular, Wi-Fi Calling]
      unmarked: {Settings: earlier}
    tip: Two SIM cards in the phone? First press the number you call from. On some iPhones the first row is called “Mobile Service” or “Mobile Data”.
  - title: Turn on the switch
    kind: do
    only: [android]
    away: true
    text: Is the switch grey, with the knob on the left? Press it (1). The switch turns coloured, and the knob moves to the right. Wi-Fi calling is on.
    image:
      src: media/shared/wificall/switch-android.svg
      alt: 'Two Android phones. 1: at the top of the page, the grey switch, off, outlined. On the right, the same page with the switch blue and the knob on the right.'
    tip: On a Pixel, the switch is called **Use Wi-Fi calling**. Is the switch coloured already? Then there's nothing to do. The phone asks for an address? It is for the emergency services, so enter your home address.
  - title: Turn on the switch
    kind: do
    only: [iphone]
    away: true
    text: Turn on the switch **Wi-Fi Calling on This iPhone** (1). In the window that opens, press **Enable** (2).
    image:
      src: media/shared/wificall/switch-iphone.svg
      alt: 'Two iPhones. 1: the grey switch, off, outlined. 2: in the window that opens, the blue key on the right, outlined.'
      marked: [Wi-Fi Calling on This iPhone, Enable]
    tip: Is the switch green already? Then there's nothing to do. The phone asks for an address? It is for the emergency services, so enter your home address.
  - title: Call over Wi-Fi
    kind: do
    only: [android]
    away: true
    text: Go where the signal is weak and the Wi-Fi works, and call someone close to you. During a call over Wi-Fi, the top of the screen shows a handset with the Wi-Fi curved lines (1).
    image:
      src: media/shared/wificall/call-android.svg
      alt: 'An Android phone during a call. The top of the screen is enlarged. 1: a handset with Wi-Fi curved lines, outlined; next to it, the Wi-Fi sign and the battery.'
    tip: No sign? Where the mobile signal is good, the phone calls as usual. Check that the phone is connected to Wi-Fi. On other phones the sign may look a little different.
  - title: Call over Wi-Fi
    kind: do
    only: [iphone]
    away: true
    text: Where the signal is weak and the Wi-Fi works, swipe down from the top-right corner of the screen (1). Do you see “Wi-Fi” next to the operator's name (2)? Call someone close to you as usual.
    image:
      src: media/shared/wificall/call-iphone.svg
      alt: 'An iPhone''s Control Center. 1: a swipe down from the top-right corner, outlined. The top line is enlarged. 2: the word “Wi-Fi” after the operator''s name, outlined.'
    tip: No “Wi-Fi” there? Wait a couple of minutes and check that the phone is connected to Wi-Fi. An iPhone with a round button at the bottom? No need to swipe, “Wi-Fi” shows at the top of the screen.
---
Turning it on once is enough. From then on the phone chooses by itself. Where the mobile signal is good, it calls as usual. Where it is weak, it calls over Wi-Fi.
