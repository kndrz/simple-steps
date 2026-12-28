---
# A first-steps lesson: turn off notifications from one app. Not learner text.
# Facts checked 2026-12-25:
# - Android (Google help "Control notifications on Android", https://support.google.com/android/answer/9079661):
#   Settings > Notifications > App notifications, tap the app and turn its notifications off; settings differ by
#   device. Samsung (One UI 8): Settings > Notifications > App notifications. Both lists have a switch beside each app.
# - iPhone (iPhone User Guide "Change notification settings on iPhone", https://support.apple.com/guide/iphone/iph7c3d96bab/ios):
#   Settings > Notifications, under Notification Style tap the app, turn off Allow Notifications.
# - The practice is safe: only the chosen app goes quiet, and the switch turns back on.
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple). Name the app people in your country sign in to the bank with.
# All pictures are wordless drawings shared by every language (media/shared/notifications/*.svg).
id: 55-app-notifications
status: published
order: 128
group: device
reviewed: 2026-12-25
translatedFrom: {lang: lt, source: "340e01144176", practice: "1e6f49f5c3c0"}
title: Turn off an app's pushy notifications
summary: A shop or a game keeps buzzing? Turn off that one app's notifications, and calls and messages still come as before.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-notifications]
skills: {app-notifications: Turn off one app's notifications}
platforms: [android, iphone]
short:
  - Every app has its own notification switch. Turn one off, and the others work as before.
  - "On Android, open **Settings** › **Notifications** › **App notifications** and turn off the switch beside the app that bothers you."
  - "On an iPhone, open **Settings** › **Notifications**, press the app and turn off **Allow Notifications**."
  - Changed your mind? Turn the same switch back on.
steps:
  - title: Why bother
    kind: read
    text: Shops and games send notifications several times a day. Turn off only the app that bothers you. The app stays on the phone, and calls and messages come as before.
    image:
      src: media/shared/notifications/notifications-idea.svg
      alt: 'A phone screen full of shop notifications with a shopping bag sign. Beside it, a crossed-out bag.'
  - title: Open the list of notifications
    kind: do
    only: [android]
    away: true
    text: Open your phone’s settings. On the Home screen, press the gear. Press **Notifications** (1), then **App notifications** (2).
    image:
      src: media/shared/notifications/notifications-open-android.svg
      alt: 'Two phones. 1: in the settings list, the line with a bell is ringed. 2: on the next screen, the first line is ringed.'
      marked: [Notifications, App notifications]
    tip: No gear on the Home screen? Swipe up; it's in the list of all apps. Can't see the app you want in the list? At the top, change “Most recent” to “All apps”.
  - title: Turn off one app
    kind: do
    only: [android]
    away: true
    sensitive: false
    text: Find the app that bothers you. Apps that sent notifications lately are usually near the top. Press the switch beside it (1) so that it slides to the left and turns grey. Leave your bank's switches alone.
    image:
      src: media/shared/notifications/notifications-off-android.svg
      alt: 'A list of apps with switches. 1: the switch on the second line is ringed; it is still on and green.'
      marked: [switch]
  - title: Open the list of notifications
    kind: do
    only: [iphone]
    away: true
    text: Open your phone’s settings. On the Home screen, press the grey gear. Press **Notifications** (1). Further down, under “Notification Style”, press the app that bothers you (2).
    image:
      src: media/shared/notifications/notifications-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the settings list, the line with a bell is ringed. 2: in the list of apps, the second line is ringed.'
      marked: [Notifications]
  - title: Turn the notifications off
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: At the top, turn off **Allow Notifications** (1). The switch slides to the left, turns grey, and the settings below it disappear. Leave your bank's notifications on.
    image:
      src: media/shared/notifications/notifications-off-iphone.svg
      alt: 'An iPhone screen. 1: the switch at the top is ringed. It is off and grey, and nothing is below it.'
      marked: [Allow Notifications]
---
Leave your bank's notifications on. You confirm sign-ins and payments with them. Miss that app's notifications after all? Turn its switch back on. Want the whole phone quiet, in a meeting for example? That's what the phone's silent mode is for.
