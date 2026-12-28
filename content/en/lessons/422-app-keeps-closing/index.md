---
# Lesson: what to do when a phone app freezes or closes by itself. Not learner text.
# Translated from the Lithuanian lesson. Why: a banking or chat app that won't open looks like a broken phone, but
#   three simple steps usually help: close it fully, update it, restart the phone. Lesson 120 teaches the same on a
#   computer; this one on a phone. Next door: 56 (restart the phone), 227 (update apps), 120.
# Facts (read 2026-12-28):
# - Samsung support, "What to do if an app on your phone isn't working" (the source language's page): restart the
#   phone; update apps in Google Play; Settings > Apps > the app > Force stop (bottom right); uninstall and install
#   again.
# - Android Help, "Fix an installed Android app that isn't working" (https://support.google.com/android/answer/2668665):
#   restart, update, force stop, clear the cache; uninstalling erases any data saved in the app.
# - Apple Support 119876 (https://support.apple.com/119876, 24 March 2026): close and reopen the app, restart, check
#   for updates in the App Store, delete and redownload (data stored in the app may be removed). iPhone User Guide:
#   swipe up from the bottom and pause in the middle, then swipe the app up; on an iPhone with a Home button, press it
#   twice.
# - App info opens when you touch and hold the app's icon and press the "i" sign (Samsung and Pixel). Nobody has seen
#   "Force stop" and "OK" on a real screen in the source language (unverified).
# Pictures: new wordless drawings (media/shared/appfix/); the update steps reuse lesson 227's drawings and alt texts
#   (media/shared/appupdate/). No country facts.
id: 422-app-keeps-closing
status: published
unverified: The words Force stop and OK come from Samsung's help page; nobody has seen them on a real screen
order: 691
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "1cf3dc3ffa84", practice: "af0d50a256f0"}
title: An app freezes or closes by itself? Fix it in three steps
summary: 'A banking or chat app that won''t open doesn''t mean your phone is broken. Three steps usually help: close it fully, update it and restart the phone.'
minutes: 3
recipe: how-to
level: everyday
teaches: [fix-app]
uses: [update-apps, restart-phone]
skills: {fix-app: Fix an app that keeps freezing}
platforms: [android, iphone]
short:
  - Close the app fully and open it again.
  - Didn't help? Update it in Play Store or App Store.
  - Still stuck? Restart your phone.
  - Only then delete the app and install it again; data kept in it may be lost.
steps:
  - title: What happened?
    kind: read
    text: |
      The app shows a white screen, doesn't respond or closes by itself. What do you do?
    compare:
      - text: Take the phone in for repair
        why: Usually not worth it; the trouble is in the app, not the phone.
        good: false
      - text: Close the app and open it again
        why: Right. That's the first of three steps, and often it's enough.
        good: true
  - title: Stop the app
    kind: do
    only: [android]
    away: true
    text: Touch and hold the app's icon and press the “i” sign (1). Press **Force stop** (2), then **OK**. Open the app again.
    image:
      src: media/shared/appfix/stop-android.svg
      alt: 'Two phones. 1: on the left, in the menu that opened above the app''s icon, an “i” in a circle, outlined. 2: on the right, at the bottom right of the app''s page, a button, outlined.'
      marked: [Force stop]
      unmarked: {OK: later}
    tip: No “i” sign? Open Settings, then Apps, and find the app in the list.
  - title: Close the app
    kind: do
    only: [iphone]
    away: true
    text: Swipe up from the bottom of the screen and pause in the middle (1). Push the app's window up (2). Then open the app again.
    image:
      src: media/shared/appfix/close-iphone.svg
      alt: 'Two phones. 1: on the left, an arrow from the bottom of the screen to the middle. 2: on the right, app windows; the middle one, with an arrow up, outlined.'
    tip: There's a round button below the screen? Press it twice.
  - title: Update the app
    kind: do
    only: [android]
    away: true
    text: Open Play Store. At the top right, press your picture or letter (1), then **Manage apps & device** (2) and **Update all**.
    image:
      src: media/shared/appupdate/path-android.svg
      alt: 'The store on an Android phone. 1: the round profile sign at the right of the search bar is outlined. Beside it, the menu that opens, 2: its first line, with a sign of four squares, is outlined.'
      marked: [Manage apps & device]
      unmarked: {Update all: later}
  - title: Update the app
    kind: do
    only: [iphone]
    away: true
    text: Open App Store. At the top right, press your picture or initials (1), then **App Updates** (2) and **Update All**.
    image:
      src: media/shared/appupdate/path-iphone.svg
      alt: 'The store on an iPhone. 1: the round profile sign at the top right is outlined. Beside it, the account page, 2: the line with a round arrow sign is outlined.'
      marked: [App Updates]
      unmarked: {Update All: later}
  - title: Still stuck?
    kind: read
    text: |
      Restart your phone. That didn't help either? Delete the app and install it again.
    warning: Deleting the app may remove the data kept in it, and you'll have to sign in again. First make sure you know your sign-in details.
---
How to restart your phone: the lesson [“Phone stuck? Restart it”](lesson:56-restart-phone). How to install the app again: the lesson [“Install an app”](lesson:34-install-app).

A program frozen on a computer? The lesson [“A program froze? Close it”](lesson:120-frozen-program) helps.
