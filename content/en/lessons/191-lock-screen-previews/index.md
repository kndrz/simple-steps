---
# A lesson: hide message text and codes on the lock screen. Not learner text.
# Why: a bank's SMS code, a doctor's message or a chat preview shows on a locked phone to anyone at the
# counter, at the workbench or to a thief. One setting shows only that a notification came.
# Facts checked 2026-12-26:
# - iPhone (iPhone User Guide "Change notification settings on iPhone",
#   https://support.apple.com/guide/iphone/iph7c3d96bab/ios): Settings > Notifications > Show Previews >
#   Always / When Unlocked / Never. Previews and Face ID: https://support.apple.com/108781 (the owner sees the text at a glance).
# - Pixel (Android 16, https://support.google.com/pixelphone/answer/16520562): Settings > Notifications >
#   Notifications on lock screen > turn off Show sensitive content.
# - Samsung (One UI 8, https://www.samsung.com/uk/support/mobile-devices/how-to-use-updated-notification-settings-in-samsung-one-ui-8/):
#   Settings > Notifications > Hide content while locked > Show always / Hide when locked. Older One UI may differ.
# - Android 16 hides one-time codes by itself only in "higher risk" cases (no Wi-Fi, not unlocked lately):
#   https://www.androidauthority.com/android-16-sensitive-notifications-lock-screen-3501564. Not a replacement.
# - Without a screen lock this setting hides nothing.
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/lockprev/*.svg).
id: 191-lock-screen-previews
status: published
order: 440
group: safe
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "2b502dad6592", practice: "ee6b74e0af4f"}
unverified: "Samsung's words Hide content while locked and Hide when locked (One UI 8) come from a help page; nobody saw them on a real screen"
title: Hide your messages and codes on the lock screen
summary: A bank code or a doctor's message shows on your locked phone? One setting hides the text until you unlock it.
minutes: 3
recipe: how-to
level: everyday
teaches: [lock-screen-previews]
skills: {lock-screen-previews: Hide message text on the lock screen}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - A locked phone shows the text of new messages and codes to anyone who looks at the screen.
  - "On Android, open **Settings** › **Notifications** › **Notifications on lock screen** and turn off **Show sensitive content**. On a Samsung: “Hide content while locked” and “Hide when locked”."
  - "On an iPhone, open **Settings** › **Notifications** › **Show Previews** and choose **When Unlocked**."
  - Notifications still come as before; you see the text once you unlock the phone.
steps:
  - title: Why bother
    kind: read
    text: The phone lies on the table, and the screen shows a bank code or a doctor's message. Anyone can read it without unlocking the phone. Hide the text, and only the fact that it came shows.
    image:
      src: media/shared/lockprev/lockprev-idea.svg
      alt: 'Two locked phones. On the left, a message shows the code 482 913, with an eye above the arrow. On the right, the same message without text.'
  - title: Open the notification settings
    kind: do
    only: [android]
    away: true
    text: |
      Open Settings; press the gear. Press **Notifications** (1). Scroll down and press **Notifications on lock screen** (2).

      On a Samsung, this line is called “Hide content while locked”.
    image:
      src: media/shared/lockprev/lockprev-open-android.svg
      alt: 'Two phones. 1: in the settings list, the line with a bell is ringed. 2: on the next screen, the first line of the lower section is ringed.'
      marked: [Notifications, Notifications on lock screen]
    tip: No gear on the Home screen? Swipe up; it's in the list of all apps. Can't find it? Type “lock” in the search box of Settings.
  - title: Hide the text
    kind: do
    only: [android]
    away: true
    text: |
      Turn off **Show sensitive content** (1). The switch slides to the left and turns grey.

      On a Samsung, choose “Hide when locked” instead.
    image:
      src: media/shared/lockprev/lockprev-off-android.svg
      alt: 'A phone screen. Three choices at the top, below them a line with a switch. 1: the switch is ringed; it is still on and green.'
      marked: [Show sensitive content]
  - title: Open the preview setting
    kind: do
    only: [iphone]
    away: true
    text: Open your phone’s settings. On the Home screen, press the grey gear. Press **Notifications** (1), then, at the top, **Show Previews** (2).
    image:
      src: media/shared/lockprev/lockprev-open-iphone.svg
      alt: 'Two iPhone screens. 1: in the settings list, the line with a red bell is ringed. 2: on the next screen, the third line at the top is ringed.'
      marked: [Notifications, Show Previews]
  - title: Choose “When Unlocked”
    kind: do
    only: [iphone]
    away: true
    text: Press **When Unlocked** (1); the tick moves there. On an iPhone with Face ID it's often already there; then you're done. The lock screen now shows only the app's name, without the text.
    image:
      src: media/shared/lockprev/lockprev-pick-iphone.svg
      alt: 'An iPhone screen with three choices. The tick is by the first. 1: the second is ringed.'
      marked: [When Unlocked]
  - title: What you see now
    kind: read
    text: Messages and codes come as before, only without text on the lock screen. Unlock the phone, and the text appears. Without a screen lock, this setting hides nothing.
    image:
      src: media/shared/lockprev/lockprev-after.svg
      alt: 'Two phones. On the left, locked: a message without text. On the right, unlocked: the same message with the code 482 913.'
---
No screen lock on the phone yet? Turn it on first: the lesson [“Lock your phone with a PIN”](lesson:49-screen-lock). An iPhone with Face ID shows the text when you look at the screen. And never tell anyone a code from an SMS, not even a “bank employee” on the phone.
