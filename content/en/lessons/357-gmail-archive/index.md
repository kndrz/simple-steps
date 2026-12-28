---
# Email lesson: an archived Gmail email isn't deleted – how to archive one, find it and bring it back. Not learner text.
# Why: swipe an email on a phone and it leaves the inbox, so people think they deleted it. It is only archived: it
#   waits in "All mail". Lesson 302 is about the Bin, lesson 114 about search.
# Facts (read 2026-12-28):
# - Gmail help 6576, computer: tick the box next to the message, "At the top, click Archive"; to find it, "On the
#   left, click More" › "All mail" (or search in:archive); to bring it back, tick it and "At the top, click Move to
#   inbox".
# - The same help, Android: touch and hold the email › "Archive" at the top; swipe actions in "Inbox customizations" ›
#   "Mail swipe actions"; to find it, the menu › "All mail"; to bring it back, touch and hold › "More" at the top
#   right › "Move to inbox".
# - Gmail shows "Undo" at the bottom for a moment, as in lesson 168.
# Pictures: wordless drawings (media/shared/archive/).
id: 357-gmail-archive
status: published
unverified: "the iPhone Gmail app's steps are drawn from Google's Android help"
translatedFrom: {lang: lt, source: "2396b12a08fb", practice: "c5c3774f2920"}
order: 626
group: talk
reviewed: 2026-12-28
title: An email vanished from your inbox? It's only archived
summary: Swiped an email and it disappeared? It isn't deleted, it's archived. Here's how to find it and bring it back.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-archive]
uses: [email-address]
skills: {email-archive: Archive and find an email}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - An archived email leaves your inbox but stays in your account.
  - On a phone, swipe an email to the side to archive it; on a computer, tick it and click “Archive”.
  - You'll find it in “All mail” or with search.
  - The “Move to inbox” button brings it back.
steps:
  - title: Archive isn't delete
    kind: read
    text: An archived email leaves your inbox but doesn't vanish. What is worth archiving?
    compare:
      - text: The email with a bill you've paid
        why: Worth it. Your inbox gets tidier, and you'll find the bill when you need it.
        good: true
      - text: An email you still have to answer
        why: No. In your inbox, it reminds you to answer.
        good: false
      - text: A ticket for a concert next month
        why: Worth it. It stays out of the way, and on the day you'll find it with search.
        good: true
  - title: Archive an email
    kind: do
    away: true
    only: [android, iphone]
    text: Open Gmail. Swipe an old email in the list to the side (1) – it leaves your inbox.
    image:
      src: media/shared/archive/swipe.svg
      alt: 'A phone shows a Gmail list. 1 – the second email is circled: it is pushed to the right, and a green strip with a box sign shows under it.'
    tip: Changed your mind? “Undo” shows at the bottom for a moment – press it to bring the email back.
  - title: Archive an email
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Open Gmail. Tick an old email's box (1) and click **Archive** at the top (2). The email leaves your inbox.
    image:
      src: media/shared/archive/archive-computer.svg
      alt: 'A computer screen shows the Gmail inbox. 1 – the ticked box of an email is circled. 2 – the first sign in the bar at the top, a box, is circled.'
      marked: [Archive]
    tip: To see a sign's name, point at it with the mouse.
  - title: Find the archived email
    kind: do
    away: true
    only: [android, iphone]
    text: At the top left, press the three lines. Scroll down and press **All mail** (1). It holds all your emails, archived ones too.
    image:
      src: media/shared/archive/menu-phone.svg
      alt: 'A phone shows the Gmail side menu with rows of signs. 1 – the row with a sign of two envelopes is circled.'
      marked: [All mail]
    tip: Lots of emails? Type the sender's name in the search at the top – search finds archived emails too.
  - title: Find the archived email
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: On the left, click **More** (1), then **All mail** (2). It holds all your emails, archived ones too.
    image:
      src: media/shared/archive/menu-computer.svg
      alt: 'A computer screen shows Gmail. In the left column, 1 – a row with a down arrow is circled, 2 – a row lower down with a sign of two envelopes is circled.'
      marked: [More, All mail]
    tip: Lots of emails? Type the sender's name in the search at the top – search finds archived emails too.
  - title: Move it back to the inbox
    kind: do
    away: true
    only: [android, iphone]
    text: Hold your finger on the email (1). At the top right, press the three dots (2), then **Move to inbox** (3).
    image:
      src: media/shared/archive/move-phone.svg
      alt: 'A phone shows a Gmail list. 1 – a selected email with a blue tick is circled. 2 – three dots at the top right are circled. 3 – the first row of the menu that opened is circled.'
      marked: [Move to inbox]
  - title: Move it back to the inbox
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Tick the email's box (1). At the top, click **Move to inbox** (2).
    image:
      src: media/shared/archive/move-computer.svg
      alt: 'A computer screen shows a Gmail list. 1 – the ticked box of an email is circled. 2 – the first sign in the bar at the top is circled.'
      marked: [Move to inbox]
    tip: To see a sign's name, point at it with the mouse.
---
An archived email waits until you delete it yourself. To find any old email, see [Find an old email](lesson:114-search-email).
