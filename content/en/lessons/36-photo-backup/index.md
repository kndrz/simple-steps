---
# New topic (2026-12-24): your photos survive a broken or lost phone. Not learner text.
# Facts checked 2026-12-24:
# - Android, Google Photos: "At the top right, tap your profile photo or initial. Tap Photos settings, then Backup.
#   Turn Backup on or off" (https://support.google.com/photos/answer/6193313). The profile photo shows the status;
#   when done, "Backup complete" (same page and https://support.google.com/photos/answer/9343402). The lesson does
#   not repeat the status words (there are several): it shows the cloud with a tick.
# - A backed-up photo deleted on one device is deleted on the other devices with backup on; the trash keeps it 30
#   days (https://support.google.com/photos/answer/6128858).
# - iPhone: "Go to Settings. Tap your name, then select iCloud. Tap Photos. Turn on Sync this [device]"; the phone
#   says Sync this iPhone. Status: in Photos, tap Collections, then the account button at the top right
#   (https://support.apple.com/108782, https://support.apple.com/guide/icloud/mm7e90c1ba48). "When you delete photos
#   and videos on one device, they're deleted everywhere"; Recently Deleted keeps them 30 days.
# - The amount of free space and paid plans are left out on purpose.
# Translating: take the words of Google Photos and of the iPhone in your language from the same help pages
# (?hl=<code> for Google, support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/backup/).
id: 36-photo-backup
status: published
translatedFrom: {lang: lt, source: "a4bd30095a33", practice: "1b2dc226fcb0"}
order: 255
group: device
reviewed: 2026-12-24
title: Keep your photos if the phone breaks
summary: The phone breaks or goes missing, and your photos stay. Check the backup, switch it on and see that it works.
minutes: 5
recipe: how-to
level: confident
teaches: [photo-backup]
uses: [email-address]
platforms: [android, iphone]
short:
  - On an Android phone, open Google Photos, press your profile picture, **Photos settings**, **Backup** and switch it on.
  - On an iPhone, open **Settings**, press your name, **iCloud**, **Photos** and switch on **Sync this iPhone**.
  - The first time, the photos take a few hours to upload. Leave the phone on Wi-Fi and on the charger.
  - On a new phone, sign in to the same account, and the photos are there again.
  - A photo deleted on the phone also goes from the backup.
steps:
  - title: How a backup works
    kind: read
    text: The phone sends copies of your photos to your account by itself. The phone broke or went missing? Sign in to the same account on a new one, and the photos are there again.
    image:
      src: media/shared/backup/idea.svg
      alt: 'From left to right: a broken phone with photos, a cloud with photos, and a new phone with the same photos.'
  - title: Find the backup
    kind: do
    only: [android]
    away: true
    text: Open Google Photos. Press your profile picture (1), **Photos settings** (2), then **Backup** (3).
    image:
      src: media/shared/backup/android-open.svg
      alt: 'Three phones with Google Photos. 1: the profile picture at the top right, circled. 2: in the window, the line with a gear, circled. 3: in the list, the line with a cloud, circled.'
      marked: [Photos settings, Backup]
    tip: You find the app among all your apps. Asked to sign in? Use the Google account you use on the phone.
  - title: Find the backup
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**. Press your name (1), **iCloud** (2), then **Photos** (3).
    image:
      src: media/shared/backup/iphone-open.svg
      alt: 'Three iPhone screens. 1: at the top of Settings, the line with your name, circled. 2: on the account page, the line with a cloud, circled. 3: the line with a photo sign, circled.'
      marked: [iCloud, Photos]
      unmarked: {Settings: earlier}
    tip: No name at the top, only a line to sign in? Sign in with your Apple account and come back here.
  - title: Switch the backup on
    kind: do
    only: [android]
    away: true
    text: Switch on **Backup**. Already on? Good, the copies are being made.
    image:
      src: media/shared/backup/android-switch.svg
      alt: The backup page on a phone. The switch on the first line is circled, still off. On the right, the same line enlarged.
      marked: [Backup]
    tip: The first time, the photos may take a few hours to upload. Leave the phone on Wi-Fi and on the charger.
  - title: Switch the backup on
    kind: do
    only: [iphone]
    away: true
    text: Switch on **Sync this iPhone**. Already on? Good, the copies are being made.
    image:
      src: media/shared/backup/iphone-switch.svg
      alt: The iPhone's photo settings. The switch on the first line is circled, still off. On the right, the same line enlarged.
      marked: [Sync this iPhone]
    tip: The first time, the photos may take a few hours to upload. Leave the phone on Wi-Fi and on the charger.
  - title: See that it worked
    kind: do
    only: [android]
    away: true
    text: Go back to your photos and press your profile picture (1). Next to the cloud with a tick (2), it says the backup is done? It worked.
    image:
      src: media/shared/backup/android-done.svg
      alt: 'Two phones with Google Photos. 1: the profile picture at the top right, circled. 2: in the window that opens, the line with a cloud and a tick, circled.'
    tip: It says how many are left? The copies are still uploading. Look again later.
  - title: See that it worked
    kind: do
    only: [iphone]
    away: true
    text: Open **Photos**, press **Collections** at the bottom (1), then your picture at the top right (2). Under your name you see how syncing is going.
    image:
      src: media/shared/backup/iphone-done.svg
      alt: 'Two iPhone screens with photos. 1: at the bottom, the second tab, circled. 2: on the next screen, your picture at the top right, circled.'
      marked: [Collections]
      unmarked: {Photos: earlier}
    tip: The copies upload while the phone is on Wi-Fi. Photos still left? Look again later.
---
A photo deleted on the phone also goes from the backup. One deleted by mistake can still be brought back for 30 days.

On a new phone, sign in to the same Google or Apple account: the photos come back by themselves.
