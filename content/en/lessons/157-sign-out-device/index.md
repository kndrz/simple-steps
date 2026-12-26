---
# Safety lesson: sign an old or lost phone out of your Google account. Not learner text.
# Why: a sold, lost or stolen phone still opens your email; the account's device list signs it out from another device.
# Lessons 41 (find a lost phone) and 80 (protect your email) are next door.
# Sources (read 2026-12-26): myaccount.google.com › Security & sign-in › Your devices › Manage all devices › the device ›
# Sign out; several entries with the same name may be one device or several, so sign out of all of them
# (https://support.google.com/accounts/answer/3067630). Lock or erase: https://support.google.com/accounts/answer/7177579.
# The key opens the devices page directly (myaccount.google.com/device-activity).
# Pictures: drawings without words, shared by every language (media/shared/devices/devices-signout.svg, devices-signout-computer.svg).
id: 157-sign-out-device
status: published
translatedFrom: {lang: lt, source: "9367b2f64d88", practice: "1c682ae67dc8"}
order: 397
group: safe
reviewed: 2026-12-26
unverified: "The flow comes from Google's help; nobody saw the screens"
title: Sign an old or lost phone out of your Google account
summary: Sold your phone, lost it, or had it stolen? Sign it out of your account from another device, and your email won’t open on it any more.
minutes: 3
recipe: how-to
level: everyday
sensitive: true
teaches: [sign-out-device]
skills: {sign-out-device: Sign a device out of your account}
uses: [strong-password]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Lost it? Try to find it first.
  - On another device, open your Google account’s list of devices and sign in.
  - Press the old or lost phone, then “Sign out”.
  - Several lines with the same name? Sign out of all of them.
  - Phone stolen? Change your password too.
steps:
  - title: Why sign it out
    kind: read
    text: |
      A phone you’re signed in on opens your email and photos. When the phone isn’t yours any more, sign it out.
    compare:
      - text: I sell the phone and sign it out of my account
        why: Fine. The new owner won’t see your emails.
        good: true
      - text: I lose the phone and wait; it may turn up
        why: Risky. Try to find it first, and if you can’t, sign it out.
        good: false
  - title: Sign the phone out
    kind: do
    only: [android, iphone]
    open: {url: https://myaccount.google.com/device-activity, name: Google}
    text: |
      The key below opens your Google account’s list of devices.
    there: There, sign in, press the old or lost phone (1), then **Sign out** (2).
    image:
      src: media/shared/devices/devices-signout.svg
      alt: 'Two phones with the account page. 1, in the list of devices, a line with a phone sign is outlined. 2, on the device’s page, a blue button is outlined.'
      marked: [Sign out]
    tip: Asked to confirm on the lost phone? Choose another way, for example a text message. Several lines with the same phone name? Sign out of all of them. See a device you don’t know? Sign it out too, then change your password.
  - title: Sign the phone out
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://myaccount.google.com/device-activity, name: Google}
    text: |
      The key below opens your Google account’s list of devices.
    there: There, sign in, press the old or lost phone (1), then **Sign out** (2).
    image:
      src: media/shared/devices/devices-signout-computer.svg
      alt: 'Two browser windows with the account page. 1, in the list of devices, a line with a phone sign is outlined. 2, on the device’s page, a blue button is outlined.'
      marked: [Sign out]
    tip: Asked to confirm on the lost phone? Choose another way, for example a text message. Several lines with the same phone name? Sign out of all of them. See a device you don’t know? Sign it out too, then change your password.
---
Try to find or erase a lost phone first; the lesson “Get ready to find a lost phone” shows how. Sign it out after that: once signed out, an Android phone can’t be found. Phone stolen? Change your Google password too; make up a new one as in the lesson “Safe passwords”.
