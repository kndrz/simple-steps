---
# Device lesson: see which app used the most battery. Not learner text.
# Why this lesson: the phone runs down faster than it used to, and nobody knows why. Settings show a list of apps by
# the energy they used. The screen, maps and videos use a lot, and that is normal; an app you don't use at the top
# of the list is a sign to close it (lesson 98) or remove it (lesson 33). Lesson 46 is next door.
# Facts checked (2026-12-26):
# - Android (Pixel): "Tap Battery, then Battery usage. To get battery usage by app, tap View by apps."
#   (https://support.google.com/pixelphone/answer/6090599, read 2026-12-26). The general Android page
#   (https://support.google.com/android/answer/7664692) has only Battery and Battery Saver.
#   Samsung: Settings › Device care › Battery (docs/ui-labels.md); not read today, so the tip only describes the place.
# - iPhone (iOS 26): Settings › Battery › View All Battery Usage, the usage percentage over the last eight days
#   (https://support.apple.com/102432, read 2026-12-26; Apple's iPhone User Guide, iphd453d043a, iOS 26).
#   https://support.apple.com/101575 is about battery health, not apps.
# A fork: take the words from your language's Google Pixel help (?hl=<code>) and Apple's iPhone User Guide.
# Pictures: drawings without words, shared by every language (media/shared/batteryuse/): Android Settings with the
# battery line and the battery page with the line under the percentage; iPhone Settings with the battery line and
# the page with a bar chart and a blue line under it; the list of apps with percentages, the top line outlined
# (shared by both phones); for question 1, the same list without a mark, maps on top.
id: 206-battery-use
translatedFrom: {lang: lt, source: "14d45b3fbbf8", practice: "38448505c93b"}
status: published
order: 476
group: device
reviewed: 2026-12-26
unverified: "The line names come from Google's Pixel help and Apple's help; nobody checked them on a real phone, a Samsung least of all"
title: See what's using your battery
summary: Phone running down faster than it used to? Settings show which app used the most.
minutes: 3
recipe: how-to
level: everyday
teaches: [battery-use]
skills: {battery-use: "See what's using the battery"}
uses: [switch-apps, free-space]
platforms: [android, iphone]
short:
  - On Android, open **Settings**, then **Battery** and **Battery usage**.
  - On an iPhone, open **Settings**, then **Battery** and **View All Battery Usage**.
  - The app at the top of the list used the most.
  - The screen, maps or videos at the top are normal. An app you don't use? Close it or remove it.
steps:
  - title: What's at the top, and is that OK?
    kind: read
    text: |
      The screen and the apps you use for a long time use the most energy. The phone shows which one used the most.
    compare:
      - text: Maps after a long trip
        why: Normal. The screen stays on while it shows the way, and the phone keeps checking where you are.
        good: true
      - text: Videos you watched in the evening
        why: Normal. The screen was on for a long time.
        good: true
      - text: A game you haven't opened in ages
        why: Strange. It probably runs in the background, so close it or remove it.
        good: false
  - title: Open battery usage
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press **Battery** (1). Then press **Battery usage** (2).
    image:
      src: media/shared/batteryuse/use-open-android.svg
      alt: 'Two Android phones. 1: in the Settings list, the line with a battery sign, outlined. 2: on the battery page, under the percentage, the line with a bar chart sign, outlined.'
      marked: [Battery, Battery usage]
      unmarked: {Settings: earlier}
    tip: Not seeing apps? Press “View by apps”. On a Samsung, the battery is in the device care section.
  - title: Open the battery
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press **Battery** (1). Under the chart, press **View All Battery Usage** (2).
    image:
      src: media/shared/batteryuse/use-open-iphone.svg
      alt: 'Two iPhones. 1: in the Settings list, the line with a battery sign, outlined. 2: on the battery page, under a green bar chart, the line with blue writing, outlined.'
      marked: [Battery, View All Battery Usage]
      unmarked: {Settings: earlier}
    tip: Can't see the line? Scroll down. On an older iPhone, the list of apps is already on this page, under the chart.
  - title: See what's at the top
    kind: do
    away: true
    text: The app at the top of the list used the most (1). Don't use it? Close it or remove it.
    image:
      src: media/shared/batteryuse/use-list.svg
      alt: 'A phone with a list of apps, each with a percentage: 38, 21, 14, 9, 5. 1: the top line, with a game controller and 38 percent, outlined.'
    tip: The number next to an app shows what percentage of the energy it used. Can't see the list? Scroll down.
---
How to close an app: the lesson [Go back to another open app](lesson:98-switch-apps). How to remove one: [Free up space on your phone](lesson:33-free-space). Still need the phone for a long time, and it's running down? Turn on [battery saver](lesson:46-battery-saver).
