---
# Device lesson: leave just one app open on the phone (Android: app pinning; iPhone: Guided Access). Not learner text.
# This is the general version every fork starts from: it names no country and no person.
# Why: a phone handed to a child ends up in your messages, photos or banking app a minute later; a pinned app stays
# alone, and only the owner's code gets out of it. Lessons 271 (hidden photos) and 49 (screen lock) are next door.
# Facts (read 2026-12-27):
# - Android (https://support.google.com/android/answer/9455138): Security (or Security & location) › Advanced › App
#   pinning, turn it on; to pin, swipe up to the middle of the screen and hold (3-button navigation: tap Overview),
#   tap the app's icon at the top of the picture, tap Pin; to unpin, swipe up and hold (3 buttons: Back and Overview
#   together); unpinning asks for the PIN, pattern or password. The menu path differs by maker (Samsung: Security and
#   privacy › More security settings › Allow apps to be pinned, samsung.com/us ANS10004865), so the lesson uses the
#   settings search (lesson 134).
# - iPhone (https://support.apple.com/guide/iphone/iph7fad0d10/ios): Settings › Accessibility › Guided Access, Passcode
#   Settings, Set Guided Access Passcode, the Start key; to end, click the side button three times (Home button on an
#   iPhone SE) and enter the passcode, then End. The Lithuanian guide doesn't name End, and "Baigti" is also this
#   site's own Finish key there, so the Lithuanian step only says where the key is; English names it.
# - The lesson doesn't limit what the child does inside the app: the text after the steps says so.
# Translating: take the phone's words in your language from Google's help page and from an iPhone set to your language.
# Pictures: wordless drawings (media/shared/oneapp/): the pinned app and the others crossed out; Android's search and
# switch, the swipe and the Overview menu, the lock screen; the iPhone's search and switch, the side button and the
# Guided Access screen.
id: 291-one-app
status: published
order: 560
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "57bf255f7f24", practice: "500797e1889e"}
unverified: "The Android words come from Google's help page and the iPhone words from Apple's guide; nobody has seen the screens on a real phone"
title: Handing your phone to a child? Leave them just one app
summary: A child watches cartoons, and a minute later is in your messages or photos? The phone can keep one app open until you type your code.
minutes: 4
recipe: how-to
level: everyday
teaches: [one-app]
skills: {one-app: Leave just one app open on the phone}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - On an Android phone, turn on **App pinning** in Settings.
  - Open the app, swipe up from the bottom and hold, press its icon, then **Pin**. Unpin with the same swipe and your PIN.
  - On an iPhone, turn on **Guided Access** in Settings. In the app, click the side button three times and press **Start**.
  - To end it, click three times again and type the code.
steps:
  - title: What changes
    kind: read
    text: A pinned app stays alone on the whole screen. The child can't go back to the home screen or open other apps. Only you can leave it, with your code.
    image:
      src: media/shared/oneapp/idea.svg
      alt: 'A phone with a video app open and a pin sign on it. Around it, the icons of other apps, crossed out: messages, photos, mail.'
  - title: Turn on pinning
    kind: do
    only: [android]
    away: true
    text: Open the **Settings** app and search for “pinning”. Press **App pinning** (1) and turn on the switch (2).
    image:
      src: media/shared/oneapp/android-on.svg
      alt: 'Two phones. 1: the first line of the settings search results, outlined. 2: on the next screen, under a pin sign, a switch that is off, outlined.'
      marked: [Settings, App pinning]
    tip: Nothing found? Type “pin” instead; some makers name it differently.
  - title: Pin the app
    kind: do
    only: [android]
    away: true
    text: Open the app you'll give the child. Swipe up from the bottom and hold (1). Press the app's icon (2), then **Pin** (3).
    image:
      src: media/shared/oneapp/android-pin.svg
      alt: 'Two phones. 1: a video app, with an arrow from the bottom up. 2: on the next screen, the round icon above the app''s window, outlined. 3: the first line of the menu under it, outlined.'
      marked: [Pin]
    tip: Three keys at the bottom? Press the square instead of swiping.
  - title: How to unpin
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: When the child is done, swipe up from the bottom and hold (1). The lock screen appears; type your PIN (2).
    image:
      src: media/shared/oneapp/android-unpin.svg
      alt: 'Two phones. 1: the pinned app, with an arrow from the bottom up. 2: the lock screen; the four dots of the PIN above the numbers, outlined.'
    tip: Three keys at the bottom? Hold Back and the square together.
  - title: Turn on Guided Access
    kind: do
    only: [iphone]
    away: true
    text: Open the **Settings** app and search for “guided”. Press **Guided Access** (1) and turn on the switch (2).
    image:
      src: media/shared/oneapp/iphone-on.svg
      alt: 'Two phones. 1: in the settings search results, the line with a blue person sign, outlined. 2: on the next screen, a switch that is off, outlined.'
      marked: [Settings, Guided Access]
    tip: Nothing found? Press Accessibility; Guided Access is near the bottom of the list.
  - title: Start
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Open the app you'll give the child. Click the side button three times, quickly (1). At the top right, press **Start** (2).
    image:
      src: media/shared/oneapp/iphone-start.svg
      alt: 'Two phones. 1: three short lines beside the side button. 2: on the next screen, above the app made smaller, the blue word at the top right, outlined.'
      marked: [Start]
    tip: The first time, the phone asks you to make up a code; type it twice. A round button at the bottom of the phone? Click that one three times.
  - title: How to end it
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Click the side button three times and type your code (1). At the top left, press **End** (2).
    image:
      src: media/shared/oneapp/iphone-end.svg
      alt: 'Two phones. 1: three short lines beside the side button; on the screen, number keys for the code. 2: on the next screen, the blue word at the top left, outlined.'
      marked: [End]
---
Pinning only protects the phone when it's locked with a code. No lock yet? [Lock your phone with a PIN](lesson:49-screen-lock).

Inside the app, the child can do anything it allows: in a cartoon app, they can still press another video.
