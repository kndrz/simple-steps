---
# Phone lesson: a red exclamation mark next to a message: it wasn't sent; send it again and check the signal (Android,
#   iPhone). Not learner text.
# Why: people think the message went and wait for an answer, while the other person never got it.
#   Neighbours: 81 (text message), 124 (airplane mode).
# Facts (read 2026-12-28):
# - Motorola support (red "!" in a text message): the text wasn't sent; open the conversation and send it again;
#   check the signal strength, restart the phone.
# - Google Messages Help 9077245: if messages don't send, check the signal, airplane mode and the contact's number.
#   The app says "Not sent. Tap to try again." (the Lithuanian words weren't checked, so the lesson describes them).
# - Apple Support 118433: a red exclamation mark and "Not Delivered"; tap the mark, then "Try Again"; if that fails,
#   "Send as Text Message". iPhone User Guide iph82fb73ba3: an alert shows if a message can't be sent. The button
#   names weren't checked in Lithuanian, so the lesson describes them.
# Pictures: wordless drawings (media/shared/smsfail/).
id: 455-message-not-sent
status: published
unverified: "the button names are described, not copied; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "f8202ba1c998", practice: "7e530c210371"}
order: 724
group: talk
reviewed: 2026-12-28
title: A red exclamation mark next to a message? Send it again
summary: A red exclamation mark appeared next to your message. It wasn't sent, and the other person didn't get it. Most often, sending it again is enough. If that fails, check the signal.
minutes: 2
recipe: how-to
level: everyday
teaches: [resend-message]
uses: [text-message]
skills: {resend-message: Send a message that wasn't sent again}
platforms: [android, iphone]
short:
  - A red exclamation mark next to a message means it wasn't sent. The other person didn't get it.
  - "On Android, press the message that wasn't sent: the phone tries to send it again."
  - On an iPhone, press the red exclamation mark, then the button that sends it again.
  - Still failing? Check you have signal and airplane mode isn't on.
steps:
  - title: What it looks like
    kind: read
    text: Next to your last message, there's a red exclamation mark, with red words under it (1). The message wasn't sent, and the other person didn't get it. Most often, it happens when the signal is weak.
    image:
      src: media/shared/smsfail/seen.svg
      alt: 'Two phones with a chat. 1: in both, the last message with a red exclamation mark and a red line under it is circled.'
  - title: Send it again
    kind: do
    away: true
    only: [android]
    text: Press the message that wasn't sent (1). The phone tries to send it again. Once it works, the red words go, and grey ones take their place (2).
    image:
      src: media/shared/smsfail/android.svg
      alt: 'Two phones with a chat. 1: a message with a red exclamation mark is circled. 2: on the next screen, the same message has no mark, and the grey words with a tick under it are circled.'
  - title: Send it again
    kind: do
    away: true
    only: [iphone]
    text: Press the red exclamation mark next to the message (1). Buttons appear at the bottom. Press the top one, which sends the message again (2).
    image:
      src: media/shared/smsfail/iphone.svg
      alt: 'Two iPhone screens with a chat. 1: a red exclamation mark next to a green message is circled. 2: on the next screen, a white menu appeared at the bottom, with its top button circled.'
    tip: The same menu may also have a button that sends it as a plain text message. It helps when the internet isn't working.
  - title: Check the signal
    kind: do
    away: true
    text: Look at the top of the screen. You should see the signal bars there (1). See a plane instead (2)? Turn off airplane mode and send the message again.
    image:
      src: media/shared/smsfail/signal.svg
      alt: 'Two phone status bars with the time. 1: in the top one, the signal bars are circled. 2: in the bottom one, a plane sign in the same place is circled.'
    tip: Few bars or none? Go where the signal is better. Still not sending? Check the number and restart the phone.
---
Not sure how to turn off airplane mode? [Here's how](lesson:124-airplane-mode). To write and send a text message, see the [lesson on text messages](lesson:81-text-message).
