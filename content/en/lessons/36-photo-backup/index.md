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
# Translating: name the Google Photos app as its label reads under the icon on a phone in your language (in
# English: Photos, not "Google Photos"); keep the pinwheel tip. Take the words of Google Photos and of the iPhone in your language from the same help pages
# (?hl=<code> for Google, support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/backup/).
id: 36-photo-backup
status: published
translatedFrom: {lang: lt, source: "0e36c2dddcfb", practice: "49da6e6a3058"}
order: 255
group: device
reviewed: 2026-12-24
title: Keep your photos if the phone breaks
summary: The phone breaks or goes missing, and your photos stay. Check the backup, switch it on and see that it works.
minutes: 5
recipe: how-to
level: everyday
teaches: [photo-backup]
uses: [email-address]
platforms: [android, iphone]
short:
  - On Android, open the **Photos** app, press your profile picture or letter, **Photos settings**, **Backup** and switch it on.
  - On an iPhone, open **Settings**, press your name, **iCloud**, **Photos** and switch on **Sync this iPhone**.
  - The first time, the photos take a few hours to upload. Leave the phone on Wi-Fi and on the charger.
  - On a new phone, sign in to the same account, and the photos come back.
  - A photo deleted on the phone also disappears from the backup.
steps:
  - title: How a backup works
    kind: read
    text: When the backup is on, the phone sends copies of your photos to your account by itself. On a new phone, you see them again.
    image:
      src: media/shared/backup/idea.svg
      alt: 'From left to right: a broken phone with photos, a cloud with photos, and a new phone with the same photos.'
  - title: Find the backup setting
    kind: do
    only: [android]
    away: true
    text: Open the **Photos** app. Press your profile picture or letter at the top right (1), then **Photos settings** (2) and **Backup** (3). You see someone else's name? Don't switch the backup on. The photos would go to that person's account.
    image:
      src: media/shared/backup/android-open.svg
      alt: 'Three Google Photos screens, enlarged. 1: the profile picture at the top right, circled. 2: in the window, the line with a gear, circled. 3: in the list, the line with a cloud, circled.'
      marked: [Photos settings, Backup]
      unmarked: {Photos: earlier}
    tip: Google's **Photos** app has a coloured pinwheel. You find it among all your apps. Asked to sign in? Use the Google account you use on the phone.
  - title: Find the backup setting
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**. Press your name (1), **iCloud** (2), then **Photos** (3). Someone else's name at the top? Don't switch the backup on. The photos would go to that person's account.
    image:
      src: media/shared/backup/iphone-open.svg
      alt: 'Three iPhone screens, enlarged. 1: at the top of Settings, the line with your name, circled. 2: on the account page, the line with a cloud, circled. 3: the line with a photo sign, circled.'
      marked: [iCloud, Photos]
      unmarked: {Settings: earlier}
    tip: No name at the top, only a line to sign in? Sign in with your Apple account and come back here.
  - title: Switch the backup on
    kind: do
    only: [android]
    away: true
    text: Switch on **Backup**. Already on? The copies are being made.
    image:
      src: media/shared/backup/android-switch.svg
      alt: The backup page on a phone. The switch on the first line is circled, still off. On the right, the same line enlarged.
      marked: [Backup]
    tip: The first time, the photos may take a few hours to upload. Leave the phone on Wi-Fi and on the charger.
  - title: Switch the backup on
    kind: do
    only: [iphone]
    away: true
    text: Switch on **Sync this iPhone**. On an iPad it says iPad instead of iPhone. Already on? The copies are being made.
    image:
      src: media/shared/backup/iphone-switch.svg
      alt: The iPhone's photo settings. The switch on the first line is circled, still off. On the right, the same line enlarged.
      marked: [Sync this iPhone]
    tip: The first time, the photos may take a few hours to upload. Leave the phone on Wi-Fi and on the charger.
  - title: See that it worked
    kind: do
    only: [android]
    away: true
    text: Press the back arrow until you see your photos. Press your profile picture or letter (1). Does it say done next to the cloud (2), or how many are left? The backup works.
    image:
      src: media/shared/backup/android-done.svg
      alt: 'Two Google Photos screens, enlarged. 1: the profile picture at the top right, circled. 2: in the window that opens, the line with a cloud and a tick, circled.'
    tip: 'The first time, all the photos take a few hours to upload. Look again later: it will say done.'
    warning: It says the account is out of space? Then new photos are no longer copied.
  - title: See that it worked
    kind: do
    only: [iphone]
    away: true
    text: 'Open **Photos**, press **Collections** (1), then the circle with your picture or initials at the top right (2). Does it say done under your name, or how many are left? Either way it worked: the backup is on.'
    image:
      src: media/shared/backup/iphone-done.svg
      alt: 'Two iPhone screens with photos, enlarged. 1: at the bottom, the second tab, circled. 2: on the next screen, your picture at the top right, circled.'
      marked: [Collections]
      unmarked: {Photos: earlier}
    tip: 'The copies upload while the phone is on Wi-Fi. Look again in a few hours: it will say done.'
    warning: It says the account is out of space? Then new photos are no longer copied.
---
A photo deleted on the phone also disappears from the backup. One deleted by mistake can still be brought back for 30 days.

On a new phone, sign in to the same Google or Apple account: the photos come back by themselves.

The free space in an account is limited, and in a Google account email shares it. When it runs out, the copies stop and email may stop arriving. More space costs money.

Write the account's email address and password in a notebook at home. Without them you may not get the photos back on a new phone.
