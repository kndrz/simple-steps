---
# Internet lesson: get a Gmail email deleted by mistake back from the Bin. Not learner text.
# Translated from the Lithuanian lesson; built like lesson 147 (spam): the same way into the folder.
# Words from Gmail help (https://support.google.com/mail/answer/7401): Bin (Trash in US English), on phones from
# the menu at the top left, on a computer under More on the left; Android: hold the email, More › Move to;
# iPhone: More › Move; computer: tick the box, Move to at the top. Up to 30 days; a deleted draft can't come back.
# The last row's name depends on the inbox tabs (Primary or Inbox), so the text doesn't put it in bold.
# The pictures are wordless drawings (media/shared/mailbin/), like lesson 147's.
id: 302-email-bin
status: published
order: 571
group: internet
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "5119f9eb1627", practice: "c7f08f99575b"}
unverified: "The words come from Gmail's help page; nobody has seen the screens on a real phone or computer"
title: Deleted an email by mistake? Get it back from the Bin
summary: A ticket, a bill or a letter from an office gone with one press? Gmail keeps it in the Bin for 30 days; move it back to your inbox.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-bin]
uses: [email-address]
skills: {email-bin: Get a deleted email back from the Bin}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Deleted Gmail emails wait in the **Bin** folder for 30 days.
  - On a phone, the Gmail menu at the top left, then **Bin**.
  - On a computer, **More** on the left, then **Bin**.
  - Hold your finger on the email (on a computer, tick its box) and move it to your inbox.
steps:
  - title: An email has gone
    kind: read
    text: |
      Yesterday you deleted a few emails, and today you need one of them: the one with your ticket.
    compare:
      - text: Write to the sender and ask them to send it again
        why: You can, but it takes time. The email is most likely still in the Bin.
        good: false
      - text: Look in the Bin
        why: That works. Deleted emails wait there for 30 days.
        good: true
  - title: Open the Bin
    kind: do
    only: [android, iphone]
    away: true
    text: Open Gmail. At the top left, press the menu (1), then **Bin** (2).
    image:
      src: media/shared/mailbin/bin-phone.svg
      alt: 'Two phones. 1, the menu sign at the top left of the first is outlined. 2, in the menu list on the second, the row with a bin is outlined.'
      marked: [Bin]
    tip: Can't see the row? Scroll down the list. Your Gmail says “Trash”? It's the same folder.
  - title: Open the Bin
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Open Gmail in the browser. On the left, click **More** (1), then **Bin** (2).
    image:
      src: media/shared/mailbin/bin-computer.svg
      alt: 'The mail page. In the list on the left: 1, the row with a small down arrow is outlined; 2, lower down, the row with a bin is outlined.'
      marked: [More, Bin]
    tip: Can't see the list on the left? At the top left, click the menu sign, the three lines. Your Gmail says “Trash”? It's the same folder.
  - title: Get the email back
    kind: do
    only: [android]
    away: true
    text: Hold your finger on the email you need (1). At the top right, press the three dots (2), then **Move to** (3), and choose your inbox.
    image:
      src: media/shared/mailbin/move-android.svg
      alt: 'Two phones. 1, on the first, a ticked email with a finger mark on it is outlined. 2, the three dots at the top right are outlined. 3, on the second, the first row of the open menu is outlined.'
      marked: [Move to]
    tip: The email will be in your inbox again, where it was before you deleted it.
  - title: Get the email back
    kind: do
    only: [iphone]
    away: true
    text: Hold your finger on the email you need (1). At the top right, press the three dots (2), then **Move** (3), and choose your inbox.
    image:
      src: media/shared/mailbin/move-iphone.svg
      alt: 'Two phones. 1, on the first, a ticked email with a finger mark on it is outlined. 2, the three dots at the top right are outlined. 3, on the second, the first row of the open menu is outlined.'
      marked: [Move]
    tip: The email will be in your inbox again, where it was before you deleted it.
  - title: Get the email back
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Tick the box to the left of the email you need (1). At the top, click **Move to** (2) and choose your inbox (3).
    image:
      src: media/shared/mailbin/move-computer.svg
      alt: 'The mail page. 1, the ticked box to the left of the first email is outlined. 2, above the list, a folder sign with an arrow is outlined. 3, in the menu that opens, the first row is outlined.'
      marked: [Move to]
    tip: The email will be in your inbox again, where it was before you deleted it.
---
After 30 days, an email in the Bin is deleted for good, so don't wait long. A deleted draft can't come back.

The email isn't in the Bin either? Look in Spam, as [“An email didn't arrive? Look in Spam”](lesson:147-email-spam) shows. You can also search for it, as [“Find an old email”](lesson:114-search-email) shows. Not using Gmail? The folder may be called “Deleted items” or “Trash”.
