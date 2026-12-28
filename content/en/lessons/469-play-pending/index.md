---
# Lesson: an app's download in Google Play won't start (it waits in a queue); see what's updating, wait, then restart
#   the phone and check the space. Not learner text.
# Translated from the Lithuanian lesson. Why: after pressing Install, a ring just spins around the app's icon, and people
#   think the store is broken, or look for the app on other sites. Next door: 34 (install an app), 33 (space on the
#   phone), 56 (restart the phone).
# Facts (read 2026-12-28):
# - Samsung (Lithuania), "What to do if the Google Play store doesn't work?" (https://www.samsung.com/lt/support/mobile-devices/atsisiuntimo-google-play-store-parduotuveje-trikties-salinimas,
#   2021-05-14): a download stuck on "pending"; the Play Store downloads only one app at a time; with less than 1 GB
#   free, free up space; restart.
# - Google Play Help, "Fix problems downloading apps with basic troubleshooting steps"
#   (https://support.google.com/googleplay/answer/7513003): check the connection and the storage, restart the device.
# - Google Play Help, "Update apps on Android" (https://support.google.com/googleplay/answer/113412): the profile icon >
#   Manage apps & device; Updates available, Update all.
# - Nobody has seen the Lithuanian words next to a waiting app, so the lesson doesn't quote them; it describes the ring.
# Pictures: new wordless drawings media/shared/playwait/spinner.svg and progress.svg; the store's menu: lesson 227's
#   media/shared/appupdate/path-android.svg; the restart: lesson 56's media/shared/restart/restart-hold-android.svg.
id: 469-play-pending
status: published
unverified: "nobody has seen the words Google Play shows next to a waiting app"
order: 738
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "649c47d1e02a", practice: "42b913949cdd"}
title: Google Play won't download the app? Let the other downloads finish
summary: You wanted to install an app, but a ring just spins around its icon? Google Play downloads one app at a time, so yours waits in line. Let the other downloads finish; if that doesn't help, restart the phone.
minutes: 3
recipe: how-to
level: everyday
teaches: [play-pending]
skills: {play-pending: Start a stuck app download from Google Play}
uses: [install-app, restart-phone]
platforms: [android]
short:
  - Google Play downloads one app at a time. Yours waits until the other downloads finish.
  - At the top of the store, press your picture or letter, then **Manage apps & device**. It shows whether other apps are updating.
  - Wait until they're updated; then your download starts too.
  - The app is still waiting? Restart the phone and check that it has free space.
steps:
  - title: What is it?
    kind: read
    text: |
      You wanted to install an app, but a ring just spins around its icon (1). The download doesn't start. Google Play downloads one app at a time, so yours waits in line.
    image:
      src: media/shared/playwait/spinner.svg
      alt: 'An app page in Google Play. 1: the app icon, outlined, with a spinning ring around it.'
  - title: What do you do?
    kind: read
    text: |
      The app has been waiting for a few minutes. What do you do?
    compare:
      - text: I look for the app on another website
        why: No. Apps from other websites can be dangerous.
        good: false
      - text: I check what else is downloading, and wait
        why: Right. When the other downloads finish, yours starts.
        good: true
  - title: See what's updating
    kind: do
    away: true
    text: At the top right of the store, press your picture or letter (1), then **Manage apps & device** (2). Other apps updating? Wait until they're done.
    image:
      src: media/shared/appupdate/path-android.svg
      alt: 'The store on an Android phone. 1: the round profile sign at the right of the search bar is outlined. Beside it, the menu that opens, 2: its first line, with a sign of four squares, is outlined.'
      marked: [Manage apps & device]
  - title: Wait
    kind: do
    away: none
    text: Put the phone down for a few minutes (1). When the other downloads finish, the ring around your app's icon starts filling up; the download has started.
    image:
      src: media/shared/playwait/progress.svg
      alt: 'An app icon with a green ring partly filled, and a stopwatch beside it. 1: the stopwatch, outlined.'
  - title: Still waiting?
    kind: do
    away: true
    text: Hold the side button together with a volume button (1). On a Samsung, volume down; on a Pixel, volume up. When big buttons appear on the screen, press **Restart** (2).
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Two phones. 1: the buttons on the right side are ringed. 2: on the darkened screen, two round buttons; the lower one, with a round arrow, is ringed.'
      marked: [Restart]
    tip: The app is still waiting after the restart? The phone may be short of space; the lesson “Free up space on your phone” helps.
---
The lesson [“Install an app”](lesson:34-install-app) shows how to install an app.

Short of space on the phone? See the lesson [“Free up space on your phone”](lesson:33-free-space).
