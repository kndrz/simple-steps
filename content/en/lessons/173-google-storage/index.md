---
# Account lesson: "Your Google storage is full", free up space. Not learner text.
# Why: up to 15 GB free, shared by Gmail, Drive and Photos; once full, emails stop arriving and go back to the sender.
# Lessons 33 (space on the phone) and 36 (photo backup) are next door.
# Sources (read 2026-12-26): https://support.google.com/googleone/answer/9776477 – the storage manager
# https://one.google.com/storage/management, "Clean up suggested items", select files, "at the top right, click
# Delete", read the consent text, tick the box and "Delete permanently" (no way back; photos: "Move to trash"); after
# deleting a lot it usually takes up to 48–72 hours. With full storage you can't send or receive emails
# (https://support.google.com/mail/answer/6374270). "Up to 15 GB": https://support.google.com/googleone/answer/2375123.
# Deleted in Google Photos goes from synced devices too and stays 30 days in the bin
# (https://support.google.com/photos/answer/6128858). The help's phone tabs go through the apps ("Manage storage",
# "Review", "Delete"), hence the app tip on phones.
# Pictures: drawings without words (media/shared/storage/), one for phones and one for computers.
id: 173-google-storage
status: published
translatedFrom: {lang: lt, source: "78c6cef3fc3e", practice: "91d7cac5b9fe"}
order: 413
group: device
reviewed: 2026-12-26
unverified: "Clean up suggested items, Delete at the top right, the consent box and Delete permanently come from Google One's computer help; nobody checked a phone or the real screen"
title: Google storage full? Free up space
summary: Got an email saying your Google storage is full, and mail stopped arriving? Clear old big files and the bin, for free.
minutes: 4
recipe: how-to
level: everyday
sensitive: true
teaches: [google-storage]
skills: {google-storage: Free up space in a Google account}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open one.google.com** below and sign in.
  - Press a suggested group, for example the bin or large files.
  - Tick what you don’t need, press **Delete**, then **Delete permanently**.
  - Don’t delete photos you have nowhere else; they vanish from the phone too.
open: {url: https://one.google.com/storage/management, name: Google One}
steps:
  - title: Why mail stops arriving
    kind: read
    text: |
      You get up to 15 GB for free, shared by email, files and photos. When it runs out, emails stop arriving and you can’t send any.
    compare:
      - text: I empty the bin and delete old emails with big attachments
        why: Fine, if you don’t need them. A lot of space comes back.
        good: true
      - text: I delete photos I have nowhere else
        why: Risky. They vanish from the phone too. Pick other groups.
        good: false
  - title: Open the storage manager
    kind: do
    only: [android, iphone]
    open: {url: https://one.google.com/storage/management, name: Google One}
    text: |
      The button below opens the Google One storage manager. No need to buy space.
    there: Sign in. Under “Clean up suggested items”, press a group (1).
    image:
      src: media/shared/storage/storage-open-phone.svg
      alt: 'The manager on a phone. 1, under the red storage bar, the first group with a bin sign is outlined.'
    tip: An app opened? Swipe right what to delete and left what to keep, then press **Review** and **Delete**.
  - title: Open the storage manager
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://one.google.com/storage/management, name: Google One}
    text: |
      The button below opens the Google One storage manager. No need to buy space.
    there: Sign in. Under “Clean up suggested items”, press a group (1).
    image:
      src: media/shared/storage/storage-open-computer.svg
      alt: 'The manager in a browser window. 1, under the red storage bar, the first group with a bin sign is outlined.'
  - title: Delete what you don’t need
    kind: do
    only: [android, iphone]
    text: |
      Tick what you don’t need (1), then **Delete** at the top right (2). In the window, tick the box and **Delete permanently** (3). Space frees up in 2–3 days.
    image:
      src: media/shared/storage/storage-delete-phone.svg
      alt: 'Two phones. 1, a ticked box in the list is outlined. 2, at the top right, the button with a bin is outlined. 3, in the window, the ticked box and the blue button are outlined.'
      marked: [Delete, Delete permanently]
    warning: There’s no way back. Don’t delete photos you have nowhere else.
    tip: For photos the button says **Move to trash**; they stay in the bin for 30 days. Still short of space? Look at big Gmail emails.
  - title: Delete what you don’t need
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Tick what you don’t need (1), then **Delete** at the top right (2). In the window, tick the box and **Delete permanently** (3). Space frees up in 2–3 days.
    image:
      src: media/shared/storage/storage-delete-computer.svg
      alt: 'Two browser windows. 1, a ticked box in the list is outlined. 2, at the top right, the button with a bin is outlined. 3, in the window, the ticked box and the blue button are outlined.'
      marked: [Delete, Delete permanently]
    warning: There’s no way back. Don’t delete photos you have nowhere else.
    tip: For photos the button says **Move to trash**; they stay in the bin for 30 days. Still short of space? Look at big Gmail emails.
---
Storage nearing the limit again? Open the manager with this lesson’s button, not a link in an email: scammers send such emails too.
