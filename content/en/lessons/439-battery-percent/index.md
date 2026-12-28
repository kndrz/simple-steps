---
# Phone lesson: show the battery charge as a percentage at the top of the screen (Android, iPhone). Not learner
#   text.
# Why: the battery sign alone hardly says how much is left, and the phone dies unexpectedly, far from home. The number
#   is exact. Neighbour: 206 (what uses the battery).
# Facts (read 2026-12-28):
# - Pixel Help 2819525: "Settings" > "Battery" > turn on "Battery percentage".
# - Samsung Support (in Russian, no page in the source language found): One UI 8.0 and earlier, "Settings" >
#   "Battery" > "Show battery percentage" (or "Device care" > "Battery", or "Notifications" > "Status bar"); One UI
#   8.5 shows the percentage from the start. The tip only names the place.
# - Apple iPhone User Guide iph4747a74a9: "Settings" > "Battery" > turn on "Battery Percentage".
# Pictures: wordless drawings (media/shared/batterypct/).
id: 439-battery-percent
status: published
unverified: "Samsung and other phones may name the lines differently; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "50b31dd12dd5", practice: "c3cd1ed6be04"}
order: 708
group: device
reviewed: 2026-12-28
title: How much battery is left? Show it as a percentage
summary: The small battery sign hardly tells you how much charge is left. Turn on the percentage, and you'll see the exact number.
minutes: 2
recipe: how-to
level: everyday
teaches: [battery-percent]
skills: {battery-percent: Show the battery charge as a percentage}
platforms: [android, iphone]
short:
  - Turn on the percentage, and you'll see how much is left by the battery sign.
  - On Android, open “Settings” › “Battery”. Turn on “Battery percentage”.
  - On an iPhone, open “Settings” › “Battery”. Turn on “Battery Percentage”.
steps:
  - title: What it looks like
    kind: read
    text: The battery sign at the top of the screen shows the charge only roughly. With the percentage on, a number shows in the sign or next to it. For example, 62 means 62 percent is left.
    image:
      src: media/shared/batterypct/seen.svg
      alt: 'Two enlarged top bars of a phone screen. Top: the time 9:41, a Wi-Fi sign and a battery. Bottom: the same, plus the number 62 next to the battery.'
  - title: Turn on the percentage
    kind: do
    away: true
    only: [android]
    text: Open “Settings” and press **Battery** (1). Turn on **Battery percentage** (2).
    image:
      src: media/shared/batterypct/android.svg
      alt: 'Two phones. 1: in the Settings list, the line with a battery sign is ringed. 2: on the next screen, below a big green battery, a line with a switch that is off is ringed.'
      marked: [Battery, Battery percentage]
    tip: On a Samsung phone, look for this switch under “Battery” or “Device care”. The newest Samsung phones show the percentage from the start.
  - title: Turn on the percentage
    kind: do
    away: true
    only: [iphone]
    text: Open “Settings” and press **Battery** (1). Turn on **Battery Percentage** (2).
    image:
      src: media/shared/batterypct/iphone.svg
      alt: 'Two iPhone screens. 1: in the list, the line with a green battery sign is ringed. 2: on the next screen, the top line with a switch that is off is ringed, with a bar chart below.'
      marked: [Battery, Battery Percentage]
---
Does the phone run down faster than before? [See what uses the battery](lesson:206-battery-use).
