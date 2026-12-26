---
# Account lesson: "Your Google storage is full", free up space. Not learner text.
# Why: the free 15 GB is shared by Gmail, Drive and Photos; once full, emails stop arriving and go back to the sender.
# Lessons 33 (space on the phone) and 36 (photo backup) are next door.
# Sources (read 2026-12-26): https://support.google.com/googleone/answer/9776477 – the storage manager
# https://one.google.com/storage/management, "Clean up suggested items", select and "Delete", then "Delete
# permanently" (no way back; photos: "Move to trash"); storage can take 48–72
# hours to update; with full storage "you can't send or receive emails" (https://support.google.com/mail/answer/6374270).
# Deleted in Google Photos goes from synced devices too (Photos help).
# Picture: a drawing without words (media/shared/storage/storage-clean.svg).
id: 173-google-storage
status: published
translatedFrom: {lang: lt, source: "14e52a5b81f0", practice: "6f60db70dcf9"}
order: 413
group: device
reviewed: 2026-12-26
unverified: "The manager's groups and Delete permanently come from Google One help; nobody checked the screen"
title: Google storage full? Free up space
summary: An email says your Google storage is full, and mail stopped arriving? Clear old big files and the bin, for free.
minutes: 4
recipe: how-to
level: everyday
sensitive: true
teaches: [google-storage]
skills: {google-storage: Free up space in a Google account}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open the Google One storage manager and sign in.
  - Press a suggested group, for example deleted items or large files.
  - Tick what you don’t need, press “Delete”, then “Delete permanently”.
  - Don’t delete photos you have nowhere else; they vanish from the phone too.
steps:
  - title: Why mail stops arriving
    kind: read
    text: |
      The free 15 GB is shared by email, files and photos. When the space runs out, new emails stop arriving.
    compare:
      - text: I empty the bin and spam, and delete old big attachments
        why: Fine. You don’t need them, and a lot of space comes back.
        good: true
      - text: I delete photos I have nowhere else
        why: Risky. They vanish from the phone too. Download them first.
        good: false
  - title: Clear what you don’t need
    kind: do
    open: {url: https://one.google.com/storage/management, name: Google One}
    text: |
      The key below opens the manager. Space frees up in 2–3 days. No need to buy more.
    there: Sign in, press a group (1), tick what you don’t need (2), then **Delete** (3).
    image:
      src: media/shared/storage/storage-clean.svg
      alt: 'Two phones. 1, under the red storage bar, the first group with a bin sign is outlined. 2, in the list, a ticked box is outlined. 3, at the bottom, the blue button with a bin is outlined.'
      marked: [Delete]
    warning: The last key is **Delete permanently**; there’s no way back. Don’t delete photos you have nowhere else; they vanish from the phone too.
    tip: Still short? Look at big Gmail attachments.
---
Storage nearing the limit again? Google emails you ahead. Do the same again; it takes a few minutes.
