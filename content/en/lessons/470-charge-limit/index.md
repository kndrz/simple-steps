---
# Lesson: the phone charges only to 80%; it's battery protection, not a fault; charge it fully when needed (iPhone: Charge
#   Now; Samsung: Battery protection > Basic). Not learner text.
# Translated from the Lithuanian lesson. Why: the phone stops at 80% every night, and people think the charger or the
#   battery is broken and buy new ones. Next door: 215 (phone won't charge), 46 (save the battery), 206 (what uses it).
# Facts (read 2026-12-28):
# - Apple, "About charging your iPhone battery" (https://support.apple.com/108055, published 2025-12-08): Optimized
#   Battery Charging holds the charge at 80% and finishes before you usually unplug; iPhone 15 and later have a Charge
#   Limit (80 to 100%, Settings > Battery > Charging); older ones: Settings > Battery > Battery Health & Charging; touch
#   and hold the Lock Screen notification, then Charge Now.
# - The Lithuanian iPhone words are named in the Lithuanian lesson's header.
# - Samsung (Lithuania), battery protection tips (https://www.samsung.com/lt/support/galaxy-battery/battery-protection-tips/,
#   2026-06-15): Settings > Battery > Battery protection; Basic (the default) stops at 100% and charges again at 95%;
#   Maximum stops at 80, 85, 90 or 95% (One UI 7.0); Sleep protection keeps about 80% overnight and reaches 100% before
#   you wake.
# - Google Pixel (https://support.google.com/pixelphone/answer/6090612): Settings > Battery > Battery health > Charging
#   optimization, adaptive or a limit of 80%. Nobody checked the Pixel's Lithuanian words, so the lesson suggests the
#   settings search (lesson 134).
# Pictures: new wordless drawings media/shared/charge80/battery.svg, notice-iphone.svg, now-iphone.svg,
#   protect-android.svg, basic-android.svg.
id: 470-charge-limit
status: published
order: 739
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "e54d319de13a", practice: "c41d732c9c86"}
title: The phone stops charging at 80 per cent? It's protecting the battery
summary: The phone charges to 80 per cent and stops? It isn't broken; this way the battery lasts longer. Need a full charge? You can have one straight away.
minutes: 3
recipe: how-to
level: everyday
teaches: [charge-limit]
skills: {charge-limit: Charge the phone fully when it stops at 80 per cent}
uses: [phone-charging]
platforms: [android, iphone]
short:
  - Many phones charge to 80% and stop. It's not a fault; it makes the battery last longer.
  - For every day, 80% is usually enough.
  - On an iPhone, touch and hold the charging notification and press **Charge Now**.
  - On a Samsung, open the **Settings** app and press **Battery** › **Battery protection** › **Basic**.
steps:
  - title: What is it?
    kind: read
    text: |
      The phone has charged to 80% and stopped, though the charger is plugged in (1). It's not a fault: a battery kept full for long ages faster. So the phone stops at 80%, or sometimes fills up only towards morning.
    image:
      src: media/shared/charge80/battery.svg
      alt: 'A phone Lock Screen with a cable plugged in at the bottom. 1: the battery sign, filled to 80%, outlined, with a shield beside it.'
  - title: What do you do?
    kind: read
    text: |
      Every night the phone charges only to 80%. What do you do?
    compare:
      - text: I buy a new charger
        why: No. The charger works; the phone stops on purpose.
        good: false
      - text: Nothing; the phone is protecting its battery
        why: Right. For every day, 80% is usually enough.
        good: true
  - title: Find the notification
    kind: do
    only: [iphone]
    away: true
    text: On the Lock Screen, find the notification about charging (1). Touch and hold it.
    image:
      src: media/shared/charge80/notice-iphone.svg
      alt: 'An iPhone Lock Screen. 1: a notification with a battery sign, outlined, with a finger on it.'
  - title: Charge it fully
    kind: do
    only: [iphone]
    away: true
    text: Press **Charge Now** (1). The phone continues charging, up to 100%.
    image:
      src: media/shared/charge80/now-iphone.svg
      alt: 'An iPhone Lock Screen, the notification opened. 1: the button under it, outlined.'
      marked: [Charge Now]
    tip: No notification? In the Settings app, press Battery, then Charging, and drag the slider to 100%.
  - title: Open battery protection
    kind: do
    only: [android]
    away: true
    text: Open the **Settings** app and press **Battery** (1), then **Battery protection** (2).
    image:
      src: media/shared/charge80/protect-android.svg
      alt: 'Two Android phone screens. 1: in the Settings list, the line with a battery sign, outlined. 2: on the next screen, the line with a shield sign, outlined.'
      marked: [Battery, Battery protection]
      unmarked: {Settings: earlier}
    tip: Not a Samsung? In the settings search, type “charg” and open the line it finds.
  - title: Charge it fully
    kind: do
    only: [android]
    away: true
    text: Choose **Basic** (1); the phone charges to 100% again. You can turn the protection back on here at any time.
    image:
      src: media/shared/charge80/basic-android.svg
      alt: 'An Android phone screen with three choices. 1: the top one, chosen, outlined.'
      marked: [Basic]
---
The phone doesn't charge at all? See the lesson [“Phone won't charge? What to check first”](lesson:215-phone-charging).

The battery runs down fast? The lesson [“See what's using your battery”](lesson:206-battery-use) shows which apps use it most.
