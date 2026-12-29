---
# Everyday lesson: every app on the phone is updated in the app store. Not learner text.
# Why this lesson: a bank or chat app sometimes stops working until it is updated. Next door: 34 (install an
# app) and 48 (update the phone); the store names and words as in lesson 34.
# Facts checked 2026-12-26:
# - Android: "Open the Google Play Store app. At the top right, select the profile icon. Select Manage apps &
#   device. Under "Updates available," select See details … To update all your apps at the same time, select
#   Update all" (https://support.google.com/googleplay/answer/113412?hl=en, read 2026-12-26). Automatically:
#   profile icon › Settings › Network Preferences › Auto-update apps (same page). On many phones Update all is
#   already shown under "Updates available": not checked on a real screen, so the tip says what to do.
# - iPhone: "Open the App Store. Tap the My Account button or your photo at the top of the screen. Tap App
#   Updates, then … tap Update All"; automatically: Settings › Apps › App Store › App Updates
#   (https://support.apple.com/102629, read 2026-12-26). App Updates is also in the search of Settings
#   (applelocalization.com, iOS 26.7.1, SettingsSearchManifest-com.apple.mobilestoresettings, APP_UPDATES).
#   On an older iOS the list of updates is on the account page itself: the tip says so.
# Pictures: wordless drawings shared by every language (media/shared/appupdate/): the store with the profile
# sign at the top right and the account menu with its first line (path-android.svg); the updates card with its
# dark key (all-android.svg); App Store with the profile sign and the account page with the updates line
# (path-iphone.svg); the updates page with a blue key at the top right (all-iphone.svg). Every name is a grey bar.
id: 227-update-apps
status: published
order: 496
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "3afcee62acfb", practice: "6fedc2343038"}
unverified: "Nobody has checked on a real phone exactly where Update All and App Updates sit"
title: Update your apps
summary: Your bank or chat app wants an update? Update every app at once in the app store.
minutes: 3
recipe: how-to
level: everyday
teaches: [update-apps]
skills: {update-apps: Update the apps on your phone}
uses: [install-app]
platforms: [android, iphone]
short:
  - An app says it needs an update? Update it where you got it, in your phone's app store.
  - On Android, open Play Store, press your picture at the top right, then “Manage apps & device” and “Update all”.
  - On an iPhone, open App Store, press your picture at the top right, then “App Updates” and “Update All”.
  - No such key? All your apps are already up to date.
  - Get updates from the store only, never from a link in a message.
steps:
  - title: Where to update?
    kind: read
    text: 'Your bank app says: “Update the app to keep using it.” Where do you do that?'
    compare:
      - text: Press the link in a text message
        why: That is how scammers spread fake apps. Don't press the link.
        good: false
      - text: Delete the app and do without it
        why: No need. The update is free and takes a few minutes.
        good: false
      - text: Update it in the phone's app store
        why: Yes. Where you got the app is where it gets updated.
        good: true
  - title: Open the updates
    kind: do
    only: [android]
    away: true
    text: Open Play Store. At the top right, press your picture or letter (1), then **Manage apps & device** (2).
    image:
      src: media/shared/appupdate/path-android.svg
      alt: 'The store on an Android phone. 1: the round profile sign at the right of the search bar is outlined. Beside it, the menu that opens, 2: its first line, with a sign of four squares, is outlined.'
      marked: [Manage apps & device]
    tip: Can't find the store? Swipe up on the home screen to see all your apps.
  - title: Open the updates
    kind: do
    only: [iphone]
    away: true
    text: Open App Store. At the top right, press your picture or initials (1), then **App Updates** (2).
    image:
      src: media/shared/appupdate/path-iphone.svg
      alt: 'The store on an iPhone. 1: the round profile sign at the top right is outlined. Beside it, the account page, 2: the line with a round arrow sign is outlined.'
      marked: [App Updates]
    tip: No picture in sight? Press the first button at the bottom. No **App Updates** line? Scroll down, the list of updates is on the same page.
  - title: Update them all
    kind: do
    only: [android]
    away: true
    text: Where it lists the updates, press **Update all** (1). Wait a few minutes while the apps update themselves.
    image:
      src: media/shared/appupdate/all-android.svg
      alt: 'The Manage apps & device page. Enlarged on the right, the updates card: the dark key on its right is outlined (1).'
      marked: [Update all]
    tip: Don't see the key? Press **See details**. No updates part at all? Every app is already up to date. To have them update themselves, open **Settings**, **Network Preferences**, **Auto-update apps** in the profile menu.
  - title: Update them all
    kind: do
    only: [iphone]
    away: true
    text: At the top right, press **Update All** (1). Wait a few minutes while the apps update themselves.
    image:
      src: media/shared/appupdate/all-iphone.svg
      alt: 'The updates page with a list of apps. Enlarged on the right: the blue key at the top right is outlined (1).'
      marked: [Update All]
    tip: No such key? Every app is already up to date. To have them update themselves, type “App Updates” in the search of Settings and turn the switch on.
---
Next time an app asks for an update, you know where to find it.
