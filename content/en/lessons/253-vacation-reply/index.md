---
# Talk lesson: Gmail's vacation responder. Not learner text.
# Why this lesson: a holiday, a hospital stay or a busy week; clients and colleagues get a polite reply with the date
#   you're back instead of silence. With a last day entered, the responder turns itself off after it.
# Facts (read 2026-12-27, https://support.google.com/mail/answer/25922, all three tabs):
# - Computer: "In the top right, click Settings" and then "See all settings"; on the General tab, the "Vacation
#   responder" section; "Select Vacation responder on"; "Fill in the date range, subject, and message"; "At the bottom
#   of the page, click Save Changes".
# - Android: Menu › Settings › choose your account › "Vacation responder" › "At the top, turn the "Vacation responder"
#   switch On" › date range, subject, message › "Done".
# - iPhone: Menu › Settings › under "Compose and Reply", "Vacation responder" › turn it on › date range, subject,
#   message › "At the top right, tap Save".
# - The reply starts at 00:00 on the start date and stops at 23:59 on the end date; a box under the message sends it
#   to your contacts only.
# Safety line (one, calm): don't write that nobody's at home.
# Pictures: wordless drawings (media/shared/email/gmail-menu-*.svg, gmail-settings-open.svg, vacation-*.svg).
#   The number is made up (+000 600 ..., as in lesson 101).
id: 253-vacation-reply
status: published
order: 522
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "02285c892088", practice: "73262097756f"}
unverified: "The screens are drawn from Google's help pages, not from a real screen"
title: Going away? Let your email reply for you
summary: On holiday or in hospital? Gmail will politely tell everyone who writes when you'll be back.
minutes: 4
recipe: how-to
level: confident
teaches: [vacation-reply]
uses: [email-address]
skills: {vacation-reply: Turn on an automatic reply when you're away}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - In Gmail's settings, find “Vacation responder” and turn it on.
  - Enter the first and last day, a subject and a short message with the date you're back.
  - Save. After the last day, the responder turns itself off.
steps:
  - title: What to write in the reply?
    kind: read
    text: Everyone who writes to you will get this reply. The date you're back and what to do if it's urgent are enough.
    compare:
      - text: I'm back on 12 January. If it's urgent, call +000 600 00000.
        why: This works. It's clear when you'll reply and how to reach you urgently.
        good: true
      - text: I'm at the seaside all week, and nobody's at home.
        why: Strangers get the reply too. Don't say your home is empty.
        good: false
      - text: I can't reply right now.
        why: It's not clear when you'll reply. Write the date you're back.
        good: false
  - title: Open the settings
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: You'll turn on the responder in Gmail's settings.
    there: There, click the gear at the top right (1), then **See all settings** (2).
    image:
      src: media/shared/email/gmail-settings-open.svg
      alt: 'Gmail on a computer. 1: the gear at the top right circled. In the panel that opens on the right, 2: a button at the top circled.'
      marked: [See all settings]
  - title: Open the settings
    kind: do
    away: true
    only: [android]
    text: Open Gmail. At the top left, press the menu (1), then **Settings** at the bottom (2).
    image:
      src: media/shared/email/gmail-menu-android.svg
      alt: 'Two Gmail screens. First: the list of emails, 1: the menu sign at the top left circled. Second: the open menu, 2: a row with a gear at the bottom circled.'
      marked: [Settings]
    tip: Can't see Settings? Scroll down the menu; it's right at the bottom.
  - title: Open the settings
    kind: do
    away: true
    only: [iphone]
    text: Open Gmail. At the top left, press the menu (1), then **Settings** at the bottom (2).
    image:
      src: media/shared/email/gmail-menu-iphone.svg
      alt: 'Two Gmail screens. First: the list of emails, 1: the menu sign at the top left circled. Second: the open menu, 2: a row with a gear at the bottom circled.'
      marked: [Settings]
    tip: Can't see Settings? Scroll down the menu; it's right at the bottom.
  - title: Turn on the responder
    kind: do
    only: [windows, mac, chromebook]
    text: Scroll down to “Vacation responder”. Choose **Vacation responder on** (1). Enter the dates, subject and message (2). At the bottom, click **Save Changes** (3).
    image:
      src: media/shared/email/vacation-computer.svg
      alt: 'The settings page. 1: the second choice, with a blue dot, circled. 2: below it, the boxes circled: two dates, a subject and a message. 3: a blue button at the bottom circled.'
      marked: [Vacation responder on, Save Changes]
    tip: Don't know when you'll be back? Leave the last day empty, and turn the responder off yourself when you're back.
  - title: Turn on the responder
    kind: do
    away: true
    only: [android]
    text: Press your address, then **Vacation responder** (1). Turn on the switch (2). Enter the dates, subject and message (3). At the top, press **Done** (4).
    image:
      src: media/shared/email/vacation-android.svg
      alt: 'Two screens. First: a list of settings, 1: one row circled. Second: 2: a switch, still off, circled, 3: two dates, a subject and a message, 4: a button at the top right.'
      marked: [Vacation responder, Done]
  - title: Turn on the responder
    kind: do
    away: true
    only: [iphone]
    text: Press **Vacation responder** (1). Turn on the switch (2). Enter the dates, subject and message (3). At the top right, press **Save** (4).
    image:
      src: media/shared/email/vacation-iphone.svg
      alt: 'Two screens. First: a list of settings, 1: one row circled. Second: 2: a switch, still off, circled, 3: two dates, a subject and a message, 4: a button at the top right.'
      marked: [Vacation responder, Save]
---
The responder starts at 00:00 on the first day and stops at 23:59 on the last day. Back early? Turn it off in the same place.

Want only people you know to get the reply? Under the message, tick the box that sends it to your contacts only.
