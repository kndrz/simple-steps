---
# Safety lesson: check that Google Play Protect is on, on an Android phone. Not learner text.
# Translated from the Lithuanian lesson. Why: people fear viruses and install "cleaner" or "antivirus" apps from ads,
# though the phone already has protection that checks apps. Lesson 300 (Windows Security) does the same for computers.
# Facts (read 2026-12-27): Google Play help (https://support.google.com/googleplay/answer/2812853): Google Play Protect
# checks apps and devices for harmful behaviour and scans the device regularly; "Open the Google Play Store app", "At
# the top right, tap the profile icon", "Tap Play Protect and then Settings" (the gear at the top right), "Turn Scan
# apps with Play Protect on or off". When it finds a harmful app it may send a notification ("tap the notification,
# then Uninstall"), turn the app off, or remove it. The "cleaner apps from ads" line is advice, not Google's words.
# Next door: 34 (install an app), 141 (fake virus page), 300 (Windows Security, PR 471).
# Pictures: wordless drawings (media/shared/playprotect/): Google Play with the profile menu; the Play Protect screen
# and its settings with the switch.
id: 344-play-protect
status: published
order: 613
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "ae7abe8ccf5b", practice: "8288f9c4573d"}
title: Worried about viruses on an Android phone? Check Play Protect
summary: Your phone already has protection, Google Play Protect. It checks apps and warns you about harmful ones. Check that it's on.
minutes: 2
recipe: how-to
level: everyday
teaches: [play-protect]
uses: [install-app]
skills: {play-protect: Check Play Protect}
platforms: [android]
short:
  - Open Google Play and press your profile icon at the top right.
  - Press **Play Protect**, then the gear at the top right.
  - The switch **Scan apps with Play Protect** should be on.
  - Don't install “cleaner” or “antivirus” apps from ads; the protection is already there.
steps:
  - title: The protection is already on your phone
    kind: read
    text: An Android phone already has Google Play Protect. It checks apps and warns you when it finds a harmful one. An ad offers to “clean out viruses”? Usually that's a trick.
    compare:
      - text: Install a “cleaner” app from an ad
        why: Often the app itself shows ads or collects data.
        good: false
      - text: Check that Play Protect is on
        why: Good. The protection is already on the phone and costs nothing.
        good: true
  - title: Open Play Protect
    kind: do
    away: true
    text: Open Google Play. At the top right, press your profile icon (1), then **Play Protect** (2).
    image:
      src: media/shared/playprotect/open.svg
      alt: 'Two phones. On the left, the app store; 1: the round profile icon at the top right is marked. On the right, a menu; 2: a line with a shield sign is marked.'
      marked: [Play Protect]
  - title: Check the switch
    kind: do
    away: true
    text: At the top right, press the gear (1). The switch **Scan apps with Play Protect** (2) should be on.
    image:
      src: media/shared/playprotect/switch.svg
      alt: 'Two phones. On the left, a screen with a green shield; 1: the gear at the top right is marked. On the right, the settings; 2: a blue switch that is on is marked.'
      marked: [Scan apps with Play Protect]
---
When Play Protect finds a harmful app, it sends you a notification. Press it, then **Uninstall**. Sometimes the protection turns off or removes a harmful app by itself.

Install apps only from Google Play. To do it safely, see [“Install an app”](lesson:34-install-app).
