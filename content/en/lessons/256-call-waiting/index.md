---
# Phone lesson: a second call while you talk – put the first on hold, answer, go back. Not learner text.
# Why: people hear a beep during a call and don't know what to press; they end the first call, or miss the second.
# Next door: lesson 82 (a phone call), lesson 216 (reply with a text when you can't answer).
# Facts (read 2026-12-27):
# - iPhone User Guide (https://support.apple.com/guide/iphone/iph3c9951d7/ios and .../ipha3e70988d/ios): a second call
#   shows Send to Voicemail, Message, Remind Me, End & Accept, Hold & Accept; during two calls, Swap and Merge Calls;
#   Settings › Apps › Phone › Call Waiting (off: calls go to voicemail).
# - Google Phone app help: answering a second call puts the current one on hold; Swap; Merge.
# - Carriers' device guides (Pixel 11 Pro, Galaxy S25): swipe or press the green key to answer; Pixel: More › Swap;
#   Galaxy: Swap; ending the active call returns to the held one. Samsung: Phone › More options › Settings ›
#   Supplementary services › Call waiting.
# - Whether an iPhone takes a held call off hold by itself is not stated, so step 6 only says the other call stays.
# Translating: take the iPhone words from Apple's guide in your language (support.apple.com/<lang-country>/guide/
# iphone/iph3c9951d7/ios), Android's from the Google Phone help (?hl=<code>).
# Pictures: wordless drawings shared by every language (media/shared/callwait/): a call with a strip for the second
# caller; the incoming call screens (Android: the green handset; iPhone: the key with a pause sign); the call screen
# with the key of two arrows; the red key and one call left. The first caller is blue, the second sand.
id: 256-call-waiting
status: published
order: 525
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "9a92855afd9d", practice: "9c1247f84c6a"}
unverified: "Nobody has seen the second-call screens on a real phone: the iPhone words come from Apple's guide, the Android words from Google's help and carriers' guides; the screens are drawn in general"
title: Another call while you're talking? Keep both
summary: On a call, and a second call beeps in? You can put the first call on hold, answer the second, and go back.
minutes: 3
recipe: how-to
level: everyday
teaches: [call-waiting]
uses: [phone-call]
skills: {call-waiting: Answer a second call during a call}
platforms: [android, iphone]
short:
  - A second call beeps in while you talk? The first call can wait while you answer the second.
  - On an Android phone, answer as usual – the first call goes on hold. On an iPhone, press **Hold & Accept**.
  - To go back to the other call, press the key with two arrows. On both Android and iPhone it's called **Swap**.
  - The red key ends only the call you're on.
steps:
  - title: What happens
    kind: read
    text: During a call you hear a beep, and the other caller's name shows on the screen. The person you're talking to doesn't hear it. You can answer now or call back later.
    image:
      src: media/shared/callwait/beep.svg
      alt: 'A phone during a call. At the top of the screen, a strip for the other caller with a red and a green handset; sound waves next to the phone.'
    tip: Can't talk to the second person? Press nothing. The call stops ringing, and you can call back later from your call list.
  - title: Answer the second call
    kind: do
    only: [android]
    away: true
    text: Answer it like any call – swipe or press the green handset (1). The first call goes on hold. That person waits and can't hear you.
    image:
      src: media/shared/callwait/answer-android.svg
      alt: 'Two Android phones. 1 – on the ringing phone, the green handset is circled. On the right, the call screen; at the top, a card with a pause sign: the first caller, on hold.'
    tip: The call shows only as a strip at the top of the screen? Press the green handset in it. A second call never shows up? In the Phone app, press the three dots and **Settings**, then turn on call waiting. On a Samsung phone it's under **Supplementary services**.
  - title: Answer the second call
    kind: do
    only: [iphone]
    away: true
    text: A few keys appear on the screen. Press **Hold & Accept** (1). The first call goes on hold. That person waits and can't hear you.
    image:
      src: media/shared/callwait/answer-iphone.svg
      alt: 'Two iPhones. 1 – on the second call screen, the right-hand green key with a pause sign is circled. On the right, the call screen; at the top, with a pause sign, the first caller, on hold.'
      marked: [Hold & Accept]
    tip: Don't press **End & Accept** – it would end the first call. A second call never shows up? Open **Settings** › **Apps** › **Phone** and turn on **Call Waiting**.
  - title: Go back to the first
    kind: do
    only: [android]
    away: true
    text: Press **Swap**, the key with two arrows (1). Now the second caller waits, and you're talking to the first one again.
    image:
      src: media/shared/callwait/swap-android.svg
      alt: 'Two Android phones during a call. 1 – in the row of keys, the key with two opposite arrows is circled. On the right, the same screen with the callers switched: now the second one is on hold.'
      marked: [Swap]
    tip: Can't see it? On a Pixel it may hide under the three dots. On other phones it may have a different name – look for the two arrows.
  - title: Go back to the first
    kind: do
    only: [iphone]
    away: true
    text: Press **Swap**, the key with two arrows (1). Now the second caller waits, and you're talking to the first one again.
    image:
      src: media/shared/callwait/swap-iphone.svg
      alt: 'Two iPhones during a call. 1 – in the row of keys, the key with two opposite arrows is circled. On the right, the same screen with the callers switched: now the second one is on hold.'
      marked: [Swap]
  - title: End one call
    kind: do
    away: true
    text: When you're done talking, press the red handset (1). Only the call you're on ends. The other one doesn't drop.
    image:
      src: media/shared/callwait/end.svg
      alt: 'A phone during a call, with a caller on hold at the top. 1 – the red handset at the bottom is circled. On the right, one call is left: the one with the first caller.'
---
Before you answer the second call, tell the first person that someone else is calling. On hold, they can't hear you. If they wait too long, they may hang up.
