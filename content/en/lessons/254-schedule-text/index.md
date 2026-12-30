---
# Talk lesson: write a message now, send it later. Not learner text.
# Why this lesson: a birthday message at exactly midnight or a morning reminder for a client; nothing forgotten, and
#   nobody woken up.
# Facts (read 2026-12-27):
# - Google Messages (https://support.google.com/messages/answer/10456318): open a conversation, enter the message,
#   touch and hold Send; choose a suggested time or your own (a calendar, then a clock, then Next); tap Send. To
#   change, send or delete it: the Schedule icon next to the scheduled message. With no Wi-Fi or mobile data at the
#   scheduled time, the message goes out once there is a connection. Samsung's help shows the same app on Samsung
#   phones (long-press the send button).
# - iPhone (https://support.apple.com/en-gb/guide/iphone/iph5ae9a7be6/ios): the Add button › Send Later, tap the time
#   to choose another, write the message, Send; a scheduled message has a dashed outline; to cancel it, hold it and
#   delete it. Works with iMessage only (blue messages), so a tip says so.
# Pictures: wordless drawings (media/shared/sms/schedule-*.svg).
id: 254-schedule-text
status: published
order: 523
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "47b7def0fa99", practice: "9f911667444d"}
title: Write a message now, send it later
summary: A birthday message at exactly midnight, or a morning reminder for a client? Write it now, and the phone will send it for you.
minutes: 3
recipe: how-to
level: everyday
teaches: [schedule-text]
uses: [text-message]
skills: {schedule-text: Schedule a message to go out later}
platforms: [android, iphone]
short:
  - On an Android phone, write the message and hold your finger on the send button. Choose a time and press the send button.
  - On an iPhone, press the plus next to the text box, then “Send Later”. Choose a time, write the message and send it.
  - The message goes out by itself at the time you chose.
steps:
  - title: When is this handy?
    kind: read
    text: You write the message when you think of it, and the phone sends it when it's needed.
    compare:
      - text: A birthday message that goes out at exactly midnight
        why: This works. You'll be asleep, and your message will arrive first.
        good: true
      - text: A reminder for a client that goes out tomorrow at 8:00
        why: This works. You write it in the evening and don't forget, and the client gets it in the morning.
        good: true
      - text: Urgent news the person needs to get now
        why: Send it straight away, with no scheduling.
        good: false
  - title: Hold the send button
    kind: do
    away: true
    only: [android]
    text: In a conversation, write your message and hold your finger on the send button (1). Choose a suggested time (2).
    image:
      src: media/shared/sms/schedule-hold-android.svg
      alt: 'Two conversation screens. First: 1: the blue send button at the bottom right circled. Second: a list that has slid up from the bottom, 2: the first row, with a clock, circled.'
    tip: Want another time? Press the last row, choose the day and the hour, then “Next”.
  - title: Press the plus
    kind: do
    away: true
    only: [iphone]
    text: Open a conversation in Messages. Press the plus to the left of the text box (1), then **Send Later** (2).
    image:
      src: media/shared/sms/schedule-later-iphone.svg
      alt: 'Two conversation screens. First: 1: the plus at the bottom left circled. Second: a list with round signs, 2: the row with a clock circled.'
      marked: [Send Later]
    tip: No “Send Later”? You can only schedule a message to another Apple device this way. Those messages are in blue bubbles.
  - title: Send it
    kind: do
    away: true
    only: [android]
    text: You'll see the chosen time above the text box (1). Press the send button (2). The message with a clock sign (3) will go out at that time.
    image:
      src: media/shared/sms/schedule-send-android.svg
      alt: 'Two conversation screens. First: 1: a row with a clock above the text box circled, 2: the send button circled. Second: the new message, 3: a clock next to it circled.'
    tip: Want to change or delete it? Press the clock sign next to the message.
  - title: Choose a time and send
    kind: do
    away: true
    only: [iphone]
    text: Press the time above the text box (1) and choose the day and the hour. Write the message and press the arrow. The message with a dashed outline (2) will go out at that time.
    image:
      src: media/shared/sms/schedule-send-iphone.svg
      alt: 'Two conversation screens. First: 1: a blue row with a clock above the text box circled. Second: 2: the new message with a dashed outline circled.'
    tip: Changed your mind? Hold your finger on the message and delete it; it won't go out.
---
Until the time comes, you can change or delete the message. On an Android phone, if there's no connection at that time, the message goes out once there is one.

[The lesson on text messages](lesson:81-text-message) shows how to write and send a message.
