---
# Lesson: silence a ringing phone with one button (the call doesn't end). Not learner text.
# Translated from the Lithuanian lesson. Why: at a meeting, in a queue or at the cinema the phone rings, and people
#   fumble to reject the call. One press of a side button is enough: the ringing stops, the call stays, and you can
#   answer or call back later.
# Facts (read 2026-12-28):
# - Google Android Help (https://support.google.com/android/answer/9082609): to silence the ring when you get a call,
#   press a volume button.
# - Apple iPhone User Guide ("Answer or decline incoming calls on iPhone",
#   https://support.apple.com/guide/iphone/iph3c9947bf/ios): the side button or either volume button silences the call;
#   you can still answer a silenced call until it goes to voicemail; pressing the side button twice quickly declines
#   the call.
# - Silencing stops the ringing on your phone only, so the caller hears the usual ringing tone.
# Pictures: new wordless drawings in media/shared/silencecall/.
# Next door: 50 (silent mode), 82 (call and answer), 154 (the ring's volume).
id: 402-silence-call
status: published
order: 671
group: talk
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "bb99ee88e44e", practice: "55b54d16d3ce"}
title: A call at the wrong moment? Silence it with one button
summary: Press a button on the side of the phone; the ringing stops, but the call doesn't end. Answer or call back when you can.
minutes: 2
recipe: how-to
level: everyday
teaches: [silence-call]
uses: [phone-call]
skills: {silence-call: Silence a ringing phone}
platforms: [android, iphone]
short:
  - When a call comes in, press the volume button on the side of the phone; the ringing stops.
  - On an iPhone, the side button works too.
  - The call doesn't end; you can still answer.
  - If you don't answer, the call shows among the missed calls. Call back when you can.
steps:
  - title: What do you do?
    kind: read
    text: |
      Your phone rings during a meeting. You can't answer right now.
    compare:
      - text: Look on the screen for how to reject the call
        good: false
        why: While you look, the phone keeps ringing.
      - text: Press a button on the side of the phone
        good: true
        why: That works. The phone goes quiet at once, and the call stays; you can answer or call back.
  - title: Silence the call
    kind: do
    only: [android]
    text: When a call comes in, press the volume button (1); the phone goes quiet. The call doesn't end; you can still answer (2).
    image:
      src: media/shared/silencecall/android.svg
      alt: 'A phone with an incoming call; on the right, its side, enlarged. 1: the long volume button, outlined. 2: at the bottom of the screen, the green button with a handset, outlined.'
    tip: Want to try it? Ask someone to call you.
  - title: Silence the call
    kind: do
    only: [iphone]
    text: When a call comes in, press the side button once (1); the phone goes quiet. The call doesn't end; you can still answer (2).
    image:
      src: media/shared/silencecall/iphone.svg
      alt: 'An iPhone with an incoming call; on the right, its side, enlarged. 1: the side button, outlined. 2: at the bottom of the screen, the bar with a green handset, outlined.'
    tip: Either volume button works too. Press the side button twice quickly, and the call is declined.
  - title: Call back when you can
    kind: do
    away: true
    text: The caller hears the usual ringing and doesn't know you silenced it. Later, open the Phone app and the list of calls (1). A missed call is in red (2). Press the handset beside it (3).
    image:
      src: media/shared/call/call-missed.svg
      alt: 'A phone with a list of calls. 1, at the bottom, the tab with the list of calls, outlined. 2, a red entry, outlined. 3, beside it, a small handset, outlined.'
    tip: The tab may be called “Recents”, “Home” or “Calls”.
---
Don't want the phone to ring at a meeting at all? Turn on silent mode, as the lesson [“Silence your phone”](lesson:50-silent-mode) shows.

The lesson [“Call, answer, and call back”](lesson:82-phone-calls) shows how to call back.
