---
id: 209-contacts-backup
status: published
order: 479
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "114f6357c675", practice: "3d91b147b993"}
unverified: "The Android words (All services, Google Contacts sync, View settings, the switch's name) and the iPhone ones (See All, Contacts) come from Google's and Apple's official help pages (2026-12-26); nobody has checked them on a real phone"
title: Keep your contacts in your account
summary: Your phone is lost or you get a new one, and every number stays. Your contacts are kept in your Google or Apple account.
minutes: 4
recipe: how-to
level: confident
teaches: [contacts-backup]
skills: {contacts-backup: Keep your contacts in your account}
uses: [save-contact]
platforms: [android, iphone]
short:
  - On an Android phone, open **Settings**, press your profile picture at the top, then **All services** and **Google Contacts sync**.
  - Press **View settings** and turn on the automatic backup.
  - On an iPhone, open **Settings**, press your name, **iCloud**, **See All**, and turn on **Contacts**.
  - On a new phone, sign in to the same account, and your contacts come back by themselves.
steps:
  - title: How it works
    kind: read
    text: Numbers saved only on the phone or its SIM card go with it. Kept in your account, they come back on a new phone too.
    image:
      src: media/shared/contacts/idea.svg
      alt: 'From left to right: a broken phone with a list of contacts, a cloud with a person sign, and a new phone with the same list.'
  - title: Find the contacts setting
    kind: do
    only: [android]
    away: true
    text: Open **Settings**. Press your profile picture at the top (1), **All services** (2), then **Google Contacts sync** (3).
    image:
      src: media/shared/contacts/android-open.svg
      alt: 'Three enlarged screen parts. 1: at the top of Settings, the profile picture, outlined. 2: on the Google page, the second tab, outlined. 3: in a list, the row with an address book sign, outlined.'
      marked: [All services, Google Contacts sync]
      unmarked: {Settings: earlier}
    tip: No profile picture at the top? In Settings, press the “Google” row, then “All services”.
  - title: Find the contacts setting
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**. Press your name (1), **iCloud** (2), then **See All** (3).
    image:
      src: media/shared/contacts/iphone-open.svg
      alt: 'Three enlarged screen parts. 1: at the top of Settings, the row with your name, outlined. 2: on the account page, the cloud row, outlined. 3: on the iCloud page, a button above the apps, outlined.'
      marked: [iCloud, See All]
      unmarked: {Settings: earlier}
    tip: It may say “Show All” instead. No name at the top, only “Sign in”? Sign in with your Apple Account and come back here.
  - title: Turn on the backup
    kind: do
    only: [android]
    away: true
    text: Choose your Google account. Press **View settings** (1) and turn on **Backup device-only & SIM contacts automatically** (2).
    image:
      src: media/shared/contacts/android-switch.svg
      alt: 'Two enlarged screen parts. 1: under the account row, a button, outlined. 2: on the next screen, the switch in the first row, still off, outlined.'
      marked: [View settings, Backup device-only & SIM contacts automatically]
    tip: Already on? Your contacts are already kept in your account. A child's or work account can't do this, so choose your personal one.
  - title: Turn on contacts in iCloud
    kind: do
    only: [iphone]
    away: true
    text: In the list, turn on **Contacts**. Already on? Your contacts are already kept in iCloud.
    image:
      src: media/shared/contacts/iphone-switch.svg
      alt: An iPhone list of apps with switches. The switch in the row with an address book sign, still off, is outlined. On the right, the same row enlarged.
      marked: [Contacts]
    tip: Have a Google account too? Choose where new contacts go in Settings › Apps › Contacts › Default Account. Want to be sure? On a computer, open [icloud.com](https://www.icloud.com) and sign in – Contacts shows the same people.
  - title: See that it worked
    kind: do
    only: [android]
    open: {url: https://contacts.google.com, name: Google Contacts}
    text: Open contacts.google.com. Do you see your list of contacts (1)? They are kept in your account.
    image:
      src: media/shared/contacts/android-check.svg
      alt: 'contacts.google.com open in a phone browser. 1: the list of contacts, outlined; on the right it is enlarged.'
    tip: Asked to sign in? Use the same Google account. Just turned it on? Wait a few minutes and reload the page.
---
A contact you delete on the phone goes from your account too.

On a new phone, sign in to the same Google or Apple account: your contacts come back by themselves.
