---
# A first-steps lesson: make sure a lost phone can be found. Not learner text.
# Facts checked 2026-12-25:
# - Android: Settings > Security & privacy > Lost device protection > Find Hub, switch "Allow device to be
#   located"; location on ("Use location"); find it at android.com/find
#   (https://support.google.com/android/answer/3265955). The menu path differs between phones, so the text
#   goes through the search in Settings.
# - iPhone (iOS 26): Settings > [your name] > Find My, "Tap Find My iPhone, then turn on Find My iPhone"
#   (iPhone User Guide, https://support.apple.com/guide/iphone/iph9a847efc7/ios). Find it at icloud.com/find.
# Translating: take the words from the same help pages in your language (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple). Lithuanian keeps "Find Hub" untranslated, as Google does;
# check on a Samsung and a Pixel what the search finds and what the switch is called.
# All pictures are wordless drawings shared by every language (media/shared/findphone/*.svg).
id: 41-find-phone
status: published
order: 174
group: device
reviewed: 2026-12-25
translatedFrom: {lang: lt, source: "02dc2b592147", practice: "7c7e3ca2956b"}
title: Get ready to find a lost phone
summary: A lost phone can show up on a map and ring on command. But only if phone finding was turned on beforehand.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-phone]
skills: {find-phone: Get ready to find a lost phone}
platforms: [android, iphone]
short:
  - You can only find a lost phone if phone finding was turned on beforehand.
  - On an Android phone, open **Settings**, press the magnifying glass, type “Find Hub” and turn on “Allow device to be located”.
  - On an iPhone, open **Settings**, your name, **Find My**, then turn on **Find My iPhone**.
  - Lost it? On another phone or a computer, open [android.com/find](https://www.android.com/find) or [icloud.com/find](https://www.icloud.com/find).
steps:
  - title: What it's for
    kind: read
    text: Another phone or a computer can show your lost phone on a map and make it ring. But only if phone finding was turned on beforehand. Check it now.
    image:
      src: media/shared/findphone/findphone-idea.svg
      alt: 'A laptop shows a map with a blue location sign. Next to it, a phone with the same sign.'
  - title: Search for “Find Hub”
    kind: do
    only: [android]
    away: true
    text: Open **Settings** and press the magnifying glass (1). Type “Find Hub” and press the first line (2).
    image:
      src: media/shared/findphone/findphone-find-android.svg
      alt: 'Two phones. 1, the search field at the top of Settings, ringed. 2, the first search result with a location sign, ringed.'
      marked: [magnifying glass]
      unmarked: {Settings: earlier}
    tip: The search found nothing? On a Samsung phone, open **Settings**, then **Google**, **All services** and **Find Hub**. On other phones, type “lost” or “find”.
  - title: Turn on phone finding
    kind: do
    only: [android]
    away: true
    text: The switch next to “Allow device to be located” (1) must be on. Off? Press it.
    image:
      src: media/shared/findphone/findphone-on-android.svg
      alt: 'A phone with a big location sign at the top. 1, under it, a green switch that is on, ringed.'
    tip: The phone asks you to sign in to a Google account? Sign in. Without an account, the phone can't be found. Also check that **Location** is on.
  - title: Open Find My
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**. At the top, press your name (1), then **Find My** (2).
    image:
      src: media/shared/findphone/findphone-open-iphone.svg
      alt: 'Two iPhone screens. 1, the line at the top of Settings with a round photo and a name, ringed. 2, on the next screen, a line with a radar sign, ringed.'
      marked: [Find My]
      unmarked: {Settings: earlier}
    tip: No name at the top, only “Sign in”? The phone isn't signed in to an Apple Account. Sign in. Without one, the phone can't be found.
  - title: Turn on phone finding
    kind: do
    only: [iphone]
    away: true
    text: Press **Find My iPhone** (1); on an iPad, the line says iPad. The switch at the top (2) must be on. Off? Press it.
    image:
      src: media/shared/findphone/findphone-on-iphone.svg
      alt: 'Two iPhone screens. 1, a line with a phone sign, ringed. 2, on the next screen, the green switch at the top, ringed.'
      marked: [Find My iPhone]
    tip: Find My network and Send Last Location help find the phone even when its battery is flat. Leave them on.
  - title: How to find it later
    kind: read
    only: [android]
    text: Lost your phone? On another phone or a computer, open [android.com/find](https://www.android.com/find). Sign in to the same Google account that is on the phone. You'll see the phone on a map and can make it ring. Write the address down.
    image:
      src: media/shared/findphone/findphone-later-android.svg
      alt: 'A laptop shows a map with a blue location sign. Next to it, an Android phone with the same sign.'
  - title: How to find it later
    kind: read
    only: [iphone]
    text: Lost your phone? On another phone or a computer, open [icloud.com/find](https://www.icloud.com/find). Sign in to the same Apple Account that is on the phone. You'll see the phone on a map and can make it ring. Write the address down.
    image:
      src: media/shared/findphone/findphone-later-iphone.svg
      alt: 'A laptop shows a map with a blue location sign. Next to it, an iPhone with the same sign.'
---
The phone rings at full volume, even when its sound is off.
