---
# Translated from the Lithuanian lesson. Why: fake courier, bank and "refund" messages send a link to an app file, not
#   to the Play store. Android stops the install and offers to allow it in Settings; that switch is what the scam
#   needs. Next door: 197 (a caller says to install a program), 344 (Play Protect), 34 (install an app).
# Facts (read 2026-12-28):
# - Android's package installer strings (frameworks/base, packages/PackageInstaller, values and values-lt): the
#   message "For your security, your phone currently isn't allowed to install unknown apps from this source. You can
#   change this in Settings." with the buttons Cancel and Settings; then "Do you want to install this app?" and Install.
#   The Lithuanian file was read today; the English file could not be fetched today (server error), and its words
#   match the Lithuanian translation.
# - Samsung, "Protect your Galaxy device with the Auto Blocker feature" (Lithuanian page, updated 2026-07-24): Auto
#   Blocker (Settings > Security and privacy) blocks apps from unauthorised sources and is on by default on phones
#   released with One UI 6.1.1; Samsung then shows its own warning.
# - Google, "Allow app installs from unverified developers" (https://support.google.com/android/answer/17588095):
#   Google is limiting apps from unverified developers further. The lesson stays the same: allow nothing.
# - What to do once it is installed (turn the phone off, call the bank from another phone on the number on the card)
#   follows lesson 197.
# Pictures: new wordless media/shared/unknownapp/blocked.svg, cancel.svg, card.svg; the store is lesson 34's
#   media/shared/apps/store-android.svg.
id: 476-unknown-apps
status: published
unverified: "nobody has seen the words Samsung and other makers' phones show; they may differ"
order: 745
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "094b3a1b385b", practice: "a1d9bba5e4fe"}
title: The phone won't let you install an app from a link? Press Cancel
summary: A link asks you to install an app, and the phone won't allow unknown apps? It's protecting you. Press Cancel; real bank and courier apps are in the Play store.
minutes: 2
recipe: how-to
level: everyday
teaches: [unknown-apps]
skills: {unknown-apps: Stop an app install from a link}
uses: [install-app]
platforms: [android]
short:
  - A link to an app in a message is a common scammers' trick.
  - The phone says it isn't allowed to install unknown apps? Press **Cancel**.
  - Don't press “Settings” or switch anything on there, whatever a caller says.
  - Look for the app you need in the Play store.
  - Already installed it and typed a code? Turn the phone off and call your bank from another phone.
steps:
  - title: What is this?
    kind: read
    text: |
      You pressed a link in a message. The phone says: “For your security, your phone currently isn't allowed to install unknown apps from this source” (1). It stopped an app that isn't from the Play store.
    image:
      src: media/shared/unknownapp/blocked.svg
      alt: 'An Android phone; in the middle of the screen, a window with a few lines of text and two buttons at the bottom right. 1: the lines of text, outlined.'
  - title: What do you do?
    kind: read
    text: |
      A text message says: “Parcel held. Install the app and choose a delivery time”, with a link. You pressed it, but the phone won't install. What do you do?
    compare:
      - text: I press “Settings” and allow installs
        why: No. That's exactly what scammers need; the app could take your codes and money.
        good: false
      - text: I press “Cancel” and delete the message
        why: Right. A real courier doesn't send apps by link.
        good: true
  - title: Press “Cancel”
    kind: do
    away: true
    text: Press **Cancel** (1). Don't press “Settings”, and don't switch anything on there.
    image:
      src: media/shared/unknownapp/cancel.svg
      alt: 'The same window. 1: the left of the two buttons at the bottom, outlined.'
      marked: [Cancel]
    tip: On a Samsung, the message may mention Auto Blocker protection. Do the same; allow nothing.
  - title: Look in the Play store
    kind: do
    away: true
    text: Do you really need the app? Open the Play store (1) and type the app's name in the search box (2). Real bank and courier apps are there.
    image:
      src: media/shared/apps/store-android.svg
      alt: 'Two Android phones. 1, on the home screen the icon of the store, a triangle, is ringed. 2, at the top of the opened store the search box with a magnifying glass is ringed.'
  - title: Already installed it?
    kind: do
    away: none
    sensitive: true
    text: Already installed an app from a link and typed a code? Turn the phone off. From another phone, call your bank on the number on the back of your card (1).
    image:
      src: media/shared/unknownapp/card.svg
      alt: 'The back of a bank card, and a phone with a call screen beside it. 1: the line of text with the phone number on the card, outlined.'
---
A caller tells you to install a program? See the lesson [“A caller says to install a program? Hang up”](lesson:197-remote-access-scam).

Worried there's already a virus on the phone? See the lesson [“Worried about viruses on an Android phone? Check Play Protect”](lesson:344-play-protect).
