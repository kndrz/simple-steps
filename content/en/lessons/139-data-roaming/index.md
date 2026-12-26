---
# Device lesson: on a trip, turn off data roaming where the phone's internet costs extra. Not reader text.
# Why this lesson: a trip where your plan doesn't apply, or a ferry on a ship's network, can bring a big bill even
# when you "hardly used the phone", because apps use the internet on their own. One switch, no sign-in.
# Facts (read 2026-12-26):
# - Pixel (https://support.google.com/pixelphone/answer/2926415): Network & internet › SIMs › Roaming.
# - Samsung: Settings › Connections › Mobile networks › Data roaming.
# - iPhone (https://support.apple.com/109037): Settings › Cellular › Cellular Data Options › Data Roaming; on a phone
#   with two SIMs, tap the number first.
# - Where the internet costs the same as at home is a fact of one country: for a phone from the EU, the EU, Iceland,
#   Liechtenstein, Norway, Moldova and Ukraine (Your Europe, roam like at home). A fork names its own.
# Translating: the word to search for is the start of the switch's name in your language ("roaming" in English,
# „tarptinkl“ in Lithuanian). Check what your phones call it.
# Pictures: wordless drawings shared by every language (media/shared/roaming/; the Android search is
# media/shared/basics/settings-search.svg from lesson 27).
id: 139-data-roaming
status: published
countryChecked: [short 1, short 2, short 5, step 1 tip]
translatedFrom: {lang: lt, source: "00102f58984a", practice: "933c675a5999"}
order: 379
group: device
reviewed: 2026-12-26
unverified: "Nobody tried the Settings search for “roaming” on a real phone; the words come from Google, Samsung and Apple help"
title: Avoid a big phone bill abroad
summary: In some countries, and on ships and planes, the phone's internet costs a lot. One switch turns it off, and Wi-Fi keeps working.
minutes: 3
recipe: how-to
level: everyday
teaches: [data-roaming]
skills: {data-roaming: Turn data roaming on and off}
platforms: [android, iphone]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 1: where the phone's internet costs the same as at home
  short 2: where it can cost a lot (examples)
  short 5: where to keep the switch on
  step 1 tip: where the internet costs the same as at home, and how the operator tells you the prices
short:
  - In some countries, your phone's internet costs the same as at home. Your operator's website lists them.
  - Elsewhere, and on ships and planes, it can cost a lot.
  - Before such a trip, search Settings for “roaming” on an Android phone. On an iPhone, open “Cellular” › “Cellular Data Options”.
  - Turn off the data roaming switch. The internet still works over Wi-Fi.
  - Where it costs the same as at home, keep the switch on, or the phone's internet won't work there.
steps:
  - title: A trip where the internet costs extra
    kind: read
    text: |
      Where the phone's internet costs extra, how do you avoid a big bill?
    compare:
      - text: Turn off data roaming
        why: That works. The phone's internet goes off, and Wi-Fi works.
        good: true
      - text: Just use the phone less
        why: Not enough. Apps use the internet on their own.
        good: false
      - text: Take out the SIM card
        why: No calls or text messages either.
        good: false
    tip: Your operator's website lists the countries where it costs the same as at home. Elsewhere, and on ships, ask your operator for the prices. On arrival it usually sends a text with them.
  - title: Find the switch
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifier at the top (1). Type “roaming” and press the line it finds (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Two Android phones. 1: the search field with a magnifying glass at the top of Settings, circled. 2: after typing, the first line found, circled.'
      marked: [magnifier]
      unmarked: {Settings: earlier}
    tip: The line is called “Roaming”, on a Samsung “Data roaming”. Nothing found? Open “Network & internet” › “SIMs” › your SIM (on a Samsung, “Connections” › “Mobile networks”).
  - title: Find the switch
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Cellular**, the row with a green antenna sign (1). Then press **Cellular Data Options** (2).
    image:
      src: media/shared/roaming/roaming-iphone.svg
      alt: 'Two iPhones. 1: in Settings, the row with a green antenna sign, outlined. 2: on the next page, the second row with an arrow to the right, outlined.'
      marked: [Cellular, Cellular Data Options]
      unmarked: {Settings: earlier}
    tip: Two SIM cards in the phone? First press the number you'll use on the trip. On some iPhones the rows are called “Mobile Data” and “Mobile Data Options”. A Wi-Fi-only iPad has no such switch, so there's nothing to do.
  - title: Turn off the switch
    kind: do
    away: true
    text: In the “Data Roaming” row (on a Pixel, just “Roaming”), is the switch coloured, with the knob on the right? Press it (1). It turns grey, and the knob moves to the left.
    image:
      src: media/shared/roaming/roaming-switch.svg
      alt: 'A row with a switch, enlarged. 1: the green switch, on, outlined. An arrow down to the same row with the switch grey and the knob on the left; next to it, a green tick.'
    tip: Is the switch grey already? Then data roaming is off, and there's nothing to do. With it off, the phone's internet stops abroad, and Wi-Fi keeps working. Don't want calls either? Turn on airplane mode.
---
Back home, or where the internet costs the same as at home? Turn the switch on again, or the phone's internet won't work there. Airplane mode turns off calls too; Wi-Fi can be turned on in it separately.
