---
# Device lesson: check which apps can use your camera, microphone and location. Not learner text.
# Why: a flashlight or game app asking for the microphone or your location is a warning sign; the phone lists each app's
# permissions and turns them off. Lessons 34 (install an app) and 20 (browser extensions) are next door.
# Sources (read 2026-12-26): Android, Settings › Security & Privacy › Privacy › Permission manager › a type › the app ›
# Allow only while using the app, Ask every time, Don't allow (https://support.google.com/android/answer/9431959); the path
# differs by maker, so the lesson uses the Settings search (as lesson 134 does). iPhone, Settings › Privacy & Security ›
# Camera / Microphone (switches) or Location Services (Never).
# Pictures: drawings without words, shared by every language (media/shared/permissions/perm-*.svg).
id: 156-app-permissions
status: published
translatedFrom: {lang: lt, source: "d6f4eb041fa5", practice: "b896edb87844"}
order: 396
group: safe
reviewed: 2026-12-26
unverified: "The flow comes from Google's and Apple's help; nobody saw the screens"
title: Which apps hear, see and know where you are
summary: A flashlight doesn't need the microphone, and a game doesn't need your location. Check the permissions and turn off the ones that aren't needed.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-permissions]
skills: {app-permissions: Check app permissions}
uses: [install-app]
platforms: [android, iphone]
short:
  - Android, type “permission” in the Settings search and press “Permission manager”.
  - iPhone, Settings, “Privacy & Security”.
  - Choose the microphone, camera or location, and look through the apps.
  - Turn the permission off for an app that doesn’t need it.
steps:
  - title: Who needs what
    kind: read
    text: |
      An app can use only what you allowed. The permission should match its job.
    compare:
      - text: Maps need your location
        why: Fine. Without it, they can’t show the way.
        good: true
      - text: A flashlight needs the microphone
        why: Suspicious. Light needs no microphone; turn the permission off.
        good: false
  - title: Open the permissions
    kind: do
    only: [android]
    away: true
    text: In the Settings search, type “permission” and press **Permission manager** (1). Choose what to check, for example the microphone (2).
    image:
      src: media/shared/permissions/perm-android-open.svg
      alt: 'Two phones. 1, in the search results, a line with a hand sign is outlined. 2, in the next list, a line with a microphone sign is outlined.'
      marked: [Permission manager]
    tip: Search doesn’t help? Settings, “Security & privacy”, “Privacy”, then “Permission manager”.
  - title: Turn off what isn’t needed
    kind: do
    only: [android]
    away: true
    text: Press an app that doesn’t need it (1). Choose the last line (2), **Don’t allow**; on a Samsung, it says “Deny”. A mistake? You can turn it back on in the same list.
    image:
      src: media/shared/permissions/perm-android-deny.svg
      alt: 'Two phones. 1, in the list of apps, a line with a flashlight sign is outlined. 2, on the next screen, the third line, selected, is outlined.'
      marked: [Don’t allow]
    tip: “Allow only while using the app” suits maps and the camera.
  - title: Open privacy
    kind: do
    only: [iphone]
    away: true
    text: In Settings, press the line with a hand sign, **Privacy & Security** (1). Then choose what to check, for example the microphone (2).
    image:
      src: media/shared/permissions/perm-iphone-open.svg
      alt: 'Two phones. 1, in the Settings list, a line with a hand sign is outlined. 2, in the next list, a line with a microphone sign is outlined.'
      marked: [Privacy & Security]
  - title: Turn off what isn’t needed
    kind: do
    only: [iphone]
    away: true
    text: By an app that doesn’t need it, turn the switch off (1).
    image:
      src: media/shared/permissions/perm-iphone-deny.svg
      alt: 'A phone with a list of apps and green switches. 1, the switch by the flashlight sign is outlined.'
    tip: The location list has no switches; press the app and choose “Never” or “While Using the App”.
---
An app that keeps asking for permissions it doesn’t need is better deleted. Judge a new app’s “Allow?” question too: does it really need that?
