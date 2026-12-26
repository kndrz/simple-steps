---
# Device lesson: reply to a call with a text, straight from the ringing screen. Not learner text. Lessons 82 (call,
# answer, call back) and 81 (a text message) are next door: their skills are in uses:, and the call back uses lesson
# 82's words.
# Why: the phone rings while you're under a sink, at the doctor's or in a meeting; instead of whispering or leaving the
# caller wondering, a ready answer in a few seconds.
# Facts (read 2026-12-26):
# - Google's Phone app: "To reject the call and send a text message to the caller, tap Message" (the icon's alt:
#   "New message"); to answer, "swipe right when your phone is locked, or tap Answer"
#   (https://support.google.com/phoneapp/answer/2811745). Your own answers: More › Settings › "Quick responses",
#   "Ok" (https://support.google.com/phoneapp/answer/2895524). The ready answers are Android's own (AOSP Telecomm):
#   "Can't talk now. What's up?", "I'll call you right back.", "I'll call you later.", "Can't talk now. Call me
#   later?", the setting "Quick responses"
#   (https://android.googlesource.com/platform/packages/services/Telecomm/+/refs/heads/main/res/values/strings.xml).
# - Samsung: "swipe up on the screen to view your Quick Decline messages", "Tap on the Quick Decline message you
#   would like to send to the caller"; they are changed in Phone › three dots › Settings › "Quick decline messages"
#   (https://www.samsung.com/au/support/mobile-devices/send-quick-decline-messages/, updated 2026-08-10). The text
#   names only the swipe, no screen word.
# - iPhone (iOS 27 guide, https://support.apple.com/guide/iphone/iph3c9947bf/ios): "Tap Message, then choose a
#   default reply or tap Custom"; "You can also tap the call banner for more options"; your own replies: Settings ›
#   Apps › Phone › Respond with Text. System strings (iOS 27.0.1, applelocalization.com): CallsDialer "Message"
#   (SEND_MESSAGE), "Remind Me", "slide to answer"; TelephonyUtilities ready replies "Sorry, I can't talk right
#   now.", "I'm on my way.", "Can I call you later?"; ReplyWithMessageSettings "Respond with Text"; on a locked
#   iPhone the switch "Reply with Message" (Face ID & Passcode) allows it.
# - Which screen: the pictures show the whole ringing screen with the red and the green button (as lesson 82 draws
#   it) and the message button above them, as both guides describe it ("tap Answer", "Tap Message"). A locked phone has
#   a slider in place of the two buttons; the message button stays. While the phone is in use, the call shows as a strip
#   at the top ("the system UI displays a heads-up notification instead while the user actively uses the device",
#   https://developer.android.com/training/notify-user/time-sensitive; iPhone: "tap the call banner for more options"):
#   that is in the tips.
# - Nobody has seen where the buttons sit on a real phone, so the text names the button by its word and its sign (a
#   speech bubble), never by its place.
# Translating: take "Message" (Android) from the same Google page (?hl=<code>), the iPhone's "Message" and its ready
# replies from iOS strings (applelocalization.com), and Android's ready answers from AOSP Telecomm (values-<code>).
# Pictures: drawings without words, shared by every language (media/shared/callreply/): a ringing Android phone with a
# round button with a speech bubble above the red and green handsets, then the list of ready answers (the last line
# with a pencil); a ringing iPhone with a clock button and a speech bubble button, then the list of replies and the
# cancel button; the list of calls with the first entry and the handset beside it; a ringing phone with no marks, for
# the test. No words, every text is a bar.
id: 216-reply-with-text
status: published
translatedFrom: {lang: lt, source: "ea0f8e9c6527", practice: "17c4876d6bf0"}
order: 486
group: talk
reviewed: 2026-12-26
unverified: "Nobody has seen the Android ringing screen's Message button (from Google's help) or the Samsung swipe on a real phone; the screens are drawn in general"
title: Can't talk? Reply with a text
summary: The phone rings and you can't talk? In a few seconds, send a text saying you'll call back later.
minutes: 2
recipe: how-to
level: everyday
teaches: [reply-with-text]
uses: [phone-call, text-message]
skills: {reply-with-text: Reply to a call with a text}
platforms: [android, iphone]
short:
  - Can't talk? Reply with a text straight from the ringing screen. The phone goes quiet and the caller gets your text.
  - On an Android phone, press **Message**, the speech bubble, and choose a ready answer. On a Samsung, swipe up from the bottom of the screen and choose a message.
  - On an iPhone, press **Message** and choose a ready answer.
  - When you can talk, call back.
steps:
  - title: When it helps
    kind: read
    text: 'The phone rings while you are under a sink, at the doctor''s or in a meeting? No need to whisper or leave the caller wondering: send a short text straight from the ringing screen.'
    example:
      got:
        from: Your text to the caller
        text: I'll call you later.
  - title: Reply with a text
    kind: do
    only: [android]
    away: true
    text: When the phone rings, press **Message**, the bubble (1). On a Samsung, swipe up from the bottom. Choose an answer (2).
    image:
      src: media/shared/callreply/reply-android.svg
      alt: 'Two Android phones. 1: on the ringing screen, above the red and green handsets, a round button with a speech bubble, outlined. 2: on the next screen, the third ready answer, outlined.'
      marked: [Message]
    tip: 'The call shows only as a strip at the top of the screen? Press the strip itself: the full screen opens. Want to write your own answers? In the Phone app, press the three dots, then “Settings” › “Quick responses”.'
  - title: Reply with a text
    kind: do
    only: [iphone]
    away: true
    text: When the phone rings, press **Message**, the speech bubble (1). Choose a ready answer (2). The phone goes quiet and the caller gets your text.
    image:
      src: media/shared/callreply/reply-iphone.svg
      alt: 'Two iPhones. 1: on the ringing screen, above the green handset, a round button with a speech bubble, outlined. 2: on the next screen, the first ready answer, outlined.'
      marked: [Message]
    tip: 'The call shows only as a strip at the top of the screen? Press it first: the “Message” button appears. Want to write your own answers? Open “Settings”, then “Apps” › “Phone” › “Respond with Text”.'
  - title: Call back
    kind: do
    away: true
    text: When you can talk, open the list of calls in the Phone app. That call is at the top (1). Press it or the handset (2).
    image:
      src: media/shared/callreply/reply-callback.svg
      alt: 'A phone with a list of calls. 1: the first entry, outlined. 2: beside it, a small green handset, outlined.'
    tip: Your text stays in the messages app, in the conversation with that person. Their reply comes there too.
---
Want to try it first? Ask someone close to call you, and reply with a text. When you need it for real, you'll know where to press.
