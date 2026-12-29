---
# Lesson: the SMS code didn't come; wait, check the number and the signal, then ask for a new code once. Not learner
#   text.
# Translated from the Lithuanian lesson. Why: a website, a bank or a shop sends a code by text message, and it isn't
#   there. People press "Send again" over and over, get several codes and enter the wrong one. Next door: 147 (a code
#   by email in spam), 124 (airplane mode), 04 (scammers ask for the code).
# Facts (read 2026-12-28):
# - Google Account Help "Fix common issues with 2-Step Verification" (https://support.google.com/accounts/answer/185834):
#   if you asked for several codes, only the newest works; how fast text messages arrive depends on the place and the
#   provider; the plan and the phone must accept text messages.
# - Other websites work in a similar way, but not all the same, so the lesson says "often only the newest works".
#   Each website names the button differently, so the lesson doesn't quote it.
# Pictures: new wordless drawings in media/shared/smscode/; the signal bars are lesson 124's
#   media/shared/airplane/airplane-check.svg. No country facts.
id: 450-sms-code
status: published
order: 719
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "bc254fce087c", practice: "bcde461e663b"}
title: The SMS code didn't come? Wait and check the number
summary: A website or a bank sent a code by text message, but it isn't there? Wait a couple of minutes, check the number and the signal. Then ask for a new code, once.
minutes: 2
recipe: how-to
level: everyday
teaches: [sms-code]
skills: {sms-code: Get an SMS code that didn't come}
uses: [airplane-mode]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - An SMS code is sometimes late. Wait a couple of minutes.
  - Check that the website shows your number and that the phone has a signal.
  - Then ask for a new code, once, and enter the newest one.
  - Never tell anyone the code, even if a “bank employee” calls.
steps:
  - title: What do you do?
    kind: read
    text: |
      A website says the code was sent by text message. Half a minute has passed, and there's no message. What do you do?
    compare:
      - text: I press “Send again” over and over
        why: No. Often only the newest code works, and you'll end up with lots of codes.
        good: false
      - text: I wait a couple of minutes
        why: Right. Text messages are sometimes late.
        good: true
  - title: Check the number
    kind: do
    away: true
    text: Websites often show the last digits of the number (1). Is it your current number?
    image:
      src: media/shared/smscode/number.svg
      alt: 'A code page on a phone. 1: a line with a hidden number, outlined: dots and the last two digits. Below it, six empty boxes for the code.'
    tip: An old number? That's where the code goes. Call the company and ask them to change the number.
  - title: Check the signal
    kind: do
    away: true
    text: At the top of the phone's screen, look at the signal bars (1). They're empty? Turn airplane mode on and off.
    image:
      src: media/shared/airplane/airplane-check.svg
      alt: 'The top of a phone screen, enlarged. 1: the signal bars and the Wi-Fi sign, outlined. Next to them, a green tick.'
    tip: The lesson “Turn airplane mode on and off” shows how.
  - title: Ask for a new code
    kind: do
    away: true
    text: A couple of minutes have passed? Press the link that sends the code again (1), once. Enter the newest code.
    image:
      src: media/shared/smscode/resend.svg
      alt: 'A code page on a phone. 1: a blue link under the code boxes, outlined.'
    tip: The website offers to tell you the code in a call? Choose the call; you'll hear the code on the phone.
  - title: Still nothing?
    kind: read
    text: |
      Look in your messages app; the message may be among spam or unknown senders. Not there either? Call the company on the number given on its website.
    tip: Never tell anyone the code, even if a “bank employee” or a “police officer” calls. Real employees never ask for it.
---
The code should have come by email? It may be in spam; the lesson [“An email didn't arrive? Look in Spam”](lesson:147-email-spam) helps.

How to recognise scammers who ask for a code is shown in the lesson [“Scams: how to spot them”](lesson:04-scams).
