---
# Phone lesson: a notification swiped away by mistake – where to find it: Android notification history, iPhone
#   Notification Centre. Not learner text.
# Why: a code, a courier's time or a message is gone with one swipe, and people don't know where to look. Lesson 55
#   teaches muting pushy apps.
# Facts (read 2026-12-28):
# - Pixel help 16785488: "Tap Notifications ... Notification history", "Turn Use notification history on or off"; to
#   view: swipe down from the top of the screen, scroll to the bottom, tap "History". The phone keeps the last 24
#   hours of notifications; tapping an entry opens its app.
# - Samsung help: Settings > Notifications > Advanced settings > Notification history. Other phones name the line
#   differently, so the tip says to search the settings, as in lesson 134.
# - Apple iPhone User Guide iph6534c01bc (iOS 27): "On the Lock Screen: Swipe up from the middle of the screen", "On
#   other screens: Swipe down from the top-left corner", "Then you can scroll up to see older notifications, if
#   there are any"; to clear: "Clear".
# Pictures: wordless drawings (media/shared/nothist/).
id: 377-notification-history
status: published
unverified: "the Android screens are drawn from Google's Pixel help; other phones may name the lines differently"
translatedFrom: {lang: lt, source: "d375897afae7", practice: "e05a0d5380ee"}
order: 646
group: device
reviewed: 2026-12-28
title: Swiped a notification away by mistake? Find it again
summary: A notification gone with one swipe? On an Android phone it's in the notification history, on an iPhone in Notification Centre.
minutes: 3
recipe: how-to
level: everyday
teaches: [notification-history]
uses: [app-notifications]
skills: {notification-history: Find a notification that disappeared}
platforms: [android, iphone]
short:
  - On an Android phone, switch on the notification history ahead of time – it keeps the last day's notifications.
  - To open it, pull the notifications down and press “History” at the bottom.
  - On an iPhone, older notifications wait in Notification Centre – swipe down from the top left corner.
  - A cleared notification is gone – open the app it came from.
steps:
  - title: Where notifications go
    kind: read
    text: A courier sent the delivery time, and you swiped the notification away without reading it. Where do you look?
    compare:
      - text: In the Android notification history
        why: Yes, if the history is on. It keeps the last day's notifications.
        good: true
      - text: In the app it came from
        why: Yes – the message or the email waits there, even when the notification is gone.
        good: true
      - text: Nowhere – it's gone for good
        why: No. Only the notification goes; the message itself stays in the app.
        good: false
  - title: Switch on the notification history
    kind: do
    away: true
    only: [android]
    text: Open “Settings” › “Notifications” › “Notification history”. Switch on **Use notification history** (1).
    image:
      src: media/shared/nothist/switch-android.svg
      alt: 'A phone showing a settings page. 1, at the top, a wide line with a blue switch that is on, outlined.'
      marked: [Use notification history]
    tip: Can't find the line? Type “history” in the search box at the top of the settings.
  - title: Find the lost notification
    kind: do
    away: true
    only: [android]
    text: Swipe down from the top of the screen. At the bottom of the notifications, press **History** (1). Press the notification (2) and its app opens.
    image:
      src: media/shared/nothist/open-android.svg
      alt: 'Two phones. 1, at the bottom left of the pulled-down notifications, a key with a clock sign, outlined. 2, in the history list, the second notification, outlined.'
      marked: [History]
    tip: The history keeps notifications only from the moment you switched it on, and only for a day. Look for older ones in the app.
  - title: Open Notification Centre
    kind: do
    away: true
    only: [iphone]
    text: Swipe down from the top left corner of the screen (1). Notification Centre appears.
    image:
      src: media/shared/nothist/centre-open.svg
      alt: 'A phone with a dark background, the time and notifications. 1, in the top left corner, an arrow pointing down, outlined.'
    tip: On the Lock Screen, swipe up from the middle of the screen.
  - title: Find an older notification
    kind: do
    away: true
    only: [iphone]
    text: Scroll up (1) to see older notifications. Press the one you need (2) and its app opens.
    image:
      src: media/shared/nothist/centre-older.svg
      alt: 'A phone with a dark background, the time and notifications. 1, at the bottom, an arrow pointing up, outlined. 2, above it, a stack of older notifications, outlined.'
    tip: Cleared a notification? It's gone – open the app it came from.
---
To mute an app that sends too many notifications, see the lesson [Turn off an app's pushy notifications](lesson:55-app-notifications).
