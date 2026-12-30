---
# Email lesson: write a Gmail email now and let it go later, at a time you choose. Not learner text.
# Why: an email to a client or an office written late in the evening reads better in the morning, and birthday wishes
#   can be written in advance. Lesson 254 schedules a phone text only.
# Facts (read 2026-12-28, Gmail help 9214606):
# - On a phone (Android and iPhone): write the email, at the top right "More" (three dots) › "Schedule send" ›
#   choose a time.
# - On a computer: "Compose", write the email, at the bottom left next to "Send" – the down arrow › "Schedule send".
# - Scheduled emails are in "Scheduled"; to cancel, open the email and "Cancel send" (the email becomes a draft).
#   Up to 100 scheduled emails; sent by the time zone you scheduled in.
# - The Lithuanian names of the suggested times were not found, so the text doesn't quote them.
# Pictures: wordless drawings (media/shared/schedsend/).
id: 337-schedule-email
status: published
unverified: "the Gmail window for choosing a time and the Scheduled folder not seen on a real screen in Lithuanian"
translatedFrom: {lang: lt, source: "fb3bf58f0662", practice: "e24a959ee243"}
order: 606
group: talk
reviewed: 2026-12-28
title: Write an email now – Gmail sends it later
summary: Finished an email to a client late in the evening? Gmail sends it by itself – tomorrow morning or whenever you choose.
minutes: 3
recipe: how-to
level: everyday
teaches: [schedule-email]
uses: [email-address]
skills: {schedule-email: Schedule an email}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Write the email as usual, but don't send it.
  - On a phone, press the three dots at the top; on a computer, the arrow next to “Send”.
  - Choose **Schedule send** and a time.
  - The email waits in “Scheduled” and goes out by itself.
steps:
  - title: When does it help?
    kind: read
    text: You write the email when you have time, and the other person gets it when it suits them.
    compare:
      - text: An email written in the evening that the client gets at 8 in the morning
        why: Good. In the morning it's at the top of the list and won't get lost.
        good: true
      - text: Birthday wishes that should arrive on the morning of the birthday
        why: Good. Write them in advance and you won't forget.
        good: true
      - text: An urgent email someone is waiting for now
        why: Send it right away, without scheduling.
        good: false
  - title: Open scheduling
    kind: do
    away: true
    only: [android, iphone]
    text: Write the email, but don't send it. At the top right, press the three dots (1), then **Schedule send** (2).
    image:
      src: media/shared/schedsend/menu-phone.svg
      alt: 'Two phones with a new email. On the first, 1 – the three dots at the top right are ringed. On the second, a menu has opened; 2 – its first line is ringed.'
      marked: [Schedule send]
  - title: Choose a time
    kind: do
    away: true
    only: [android, iphone]
    text: Press one of the suggested times (1), tomorrow morning for example. The email goes out then.
    image:
      src: media/shared/schedsend/time-phone.svg
      alt: 'On a phone, over the email, a window with four lines: three suggested times and a line with a calendar sign. 1 – the first line is ringed.'
    tip: Need another time? Press the line with the calendar sign, choose the day and the hour, then confirm.
  - title: Open scheduling
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Write the email, but don't send it. Click the arrow next to the “Send” button (1), then **Schedule send** (2).
    image:
      src: media/shared/schedsend/menu-computer.svg
      alt: 'Gmail on a computer screen, with a new email window. 1 – at the bottom, the arrow next to the dark send button is ringed. 2 – the line that popped up above it is ringed.'
      marked: [Schedule send]
  - title: Choose a time
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Click one of the suggested times (1), tomorrow morning for example. The email goes out then.
    image:
      src: media/shared/schedsend/time-computer.svg
      alt: 'On a computer screen, over Gmail, a window with four lines: three suggested times and a line with a calendar sign. 1 – the first line is ringed.'
    tip: Need another time? Click the line with the calendar sign, choose the day and the hour, then confirm.
  - title: The email waits
    kind: do
    away: true
    only: [android, iphone]
    text: At the top left, press the three lines and choose **Scheduled** (1). The email waits there for its time (2).
    image:
      src: media/shared/schedsend/scheduled-phone.svg
      alt: 'Two phones. On the first, the side menu is open; 1 – a line with a paper plane and clock sign is ringed. On the second, one email with a red time on the right is ringed (2).'
      marked: [Scheduled]
    tip: Changed your mind? Open the email and press “Cancel send”. It becomes a draft that you can edit.
  - title: The email waits
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: On the left, click **Scheduled** (1). The email waits there for its time (2).
    image:
      src: media/shared/schedsend/scheduled-computer.svg
      alt: 'Gmail on a computer screen. 1 – on the left, a line with a paper plane and clock sign is ringed. 2 – on the right, one email with a red time is ringed.'
      marked: [Scheduled]
    tip: No such line? On the left, click “More”. Changed your mind? Open the email and click “Cancel send”.
---
You can schedule an email with an attachment too. To schedule a text message on your phone, see [Write a message now, send it later](lesson:254-schedule-text).
