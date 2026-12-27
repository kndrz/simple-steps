---
# Safety lesson: a stranger writes "by mistake", apologises and keeps chatting; that's how investment and romance scams
# start. Not learner text.
# Why this lesson: replying "you've got the wrong number" seems polite, but it is exactly what scammers wait for.
# Facts (read 2026-12-27):
# - US FTC, "Why it's not rude to ignore 'hi, how are you?' text messages from strangers" (2024-06-03,
#   https://www.consumer.ftc.gov/consumer-alerts/2024/05/why-its-not-rude-ignore-hi-how-are-you-text-messages-strangers):
#   after a reply the scammer "will probably apologize… and find a way to keep the conversation going to befriend you",
#   then offers crypto investment advice; "Don't reply to text messages from unknown numbers", delete and report as junk,
#   don't click links; even a short reply can bring more calls and texts.
# - US FTC, "When are you free for coffee?" (2024-08,
#   https://consumer.ftc.gov/consumer-alerts/2024/08/when-are-you-free-coffee-long-lost-friend-or-scammer-trying-get-you-respond):
#   the same trick, a message as if to a friend.
# - Google Messages (https://support.google.com/messages/answer/9061432): hold the conversation, "Block", "Report spam", "OK".
# - iPhone: pressing the number at the top of a chat opens its card; "Block Caller", as in lesson 43.
# The drawings have no words and are shared by every language (media/shared/wrongnumber/*.svg).
id: 272-wrong-number-scam
status: published
unverified: "The iPhone contact card in Messages and the Google Messages box are drawn from the help pages; nobody has seen them on a real phone"
order: 541
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "2db210b23c20", practice: "237ade951465"}
title: A stranger texted you by mistake? Don't reply
summary: An unknown number writes to you like an old friend? Often it's no mistake but a scammer's bait.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [wrong-number-scam]
skills: {wrong-number-scam: Spot a scammer's “wrong number” message}
uses: [spot-scam]
platforms: [android, iphone]
short:
  - An unknown number writes as if it knows you, then says sorry for the mistake? Don't reply.
  - A reply tells scammers your number works. They'll chat for weeks, then suggest you “invest”.
  - Block the number. On an Android phone, hold your finger on the chat in your messages app and press the crossed-out circle.
  - On an iPhone, press the number at the top of the chat, then **Block Caller**.
steps:
  - title: A message as if to a friend
    kind: spot
    text: 'Three signs: a number with no name (1), an apology that invites more chat (2), a nice photo (3). It all starts with “Hi Anna! Is coffee tomorrow still on?”'
    image:
      src: media/shared/wrongnumber/wrong-chat.svg
      alt: 'A chat from an unknown number. 1: at the top, a number instead of a name is outlined. 2: its second message, with a smiling face, is outlined. 3: a small bright photo by the number is outlined.'
  - title: What do you do?
    kind: read
    text: Someone who really got the wrong number will find the right one. You don't need to reply.
    compare:
      - text: Politely reply that they've made a mistake
        why: That's what they want. Your number works, a long friendly chat begins, and then comes a request for money.
        good: false
      - text: Don't reply, and block the number
        why: That number won't write again, and nobody wastes your time.
        good: true
      - text: Press the link they sent to find out who it is
        why: Never. The link may lead to a scam page.
        good: false
  - title: Block the number
    kind: do
    only: [android]
    away: true
    text: |
      Open your messages app and hold your finger on that chat (1). At the top, press the crossed-out circle (2). Tick **Report spam** (3) and press **OK**.
    image:
      src: media/shared/wrongnumber/block-android.svg
      alt: 'Two Android phones. 1: the chat with an unknown number is outlined. 2: at the top, a crossed-out circle is outlined. 3: in the box that opens, a ticked box is outlined, a blue button below.'
      marked: [Report spam]
      unmarked: {OK: later}
    tip: No crossed-out circle? Press the three dots and look for “Block”. The same works in WhatsApp or Viber.
  - title: Block the number
    kind: do
    only: [iphone]
    away: true
    text: |
      In the **Messages** app, open that chat. At the top, press the number (1). Scroll down and press the red **Block Caller** (2), then confirm.
    image:
      src: media/shared/wrongnumber/block-iphone.svg
      alt: 'Two iPhones. 1: at the top of the chat, the number is outlined. 2: at the bottom of the card that opens, a red line is outlined.'
      marked: [Block Caller]
      unmarked: {Messages: earlier}
    tip: Wrote on WhatsApp or Viber? There too, press the number at the top of the chat and look for “Block”.
---
Scammers write from ever new numbers, so next time do the same: don't reply, and block. Already chatting with such a “friend”, and they talk about investing or ask for money? Read [An online friend asks for money? Stop](lesson:196-romance-scam).
