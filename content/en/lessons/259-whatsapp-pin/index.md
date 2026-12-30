---
# Safety lesson: a WhatsApp PIN (two-step verification) against the "send me the code" takeover. Not learner text.
# This is the general version every fork starts from: it names no country and no person.
# Why: a common scam is a message from someone you know (an account already taken over): "I sent you a code by
# mistake, pass it on". With the code, the scammer takes over the WhatsApp and asks every contact for money. A PIN
# stops the takeover even when the code got out.
# Next door: lesson 196 (romance scam), lesson 04 (scams); lesson 258 (linked devices) is another way into the same account.
# Facts (read 2026-12-27):
# - The scam: the scammer types the victim's number into their own phone, WhatsApp texts the victim a 6-digit
#   registration code, the scammer asks for it, often from a friend's account; with it they take over the account and
#   may set their own PIN (a Lithuanian police and media warning, 2025-02-23; WhatsApp Help: never share your
#   registration code or PIN).
# - Turn it on: Android – ⋮ › Settings › Account › Two-step verification › Turn on; iPhone – Settings › Account ›
#   Two-step verification › Turn on; a 6-digit PIN twice; an email address – it can be skipped, but resets the PIN;
#   WhatsApp now and then asks for the PIN to help you remember it (Malwarebytes, 2025-09; WhatsApp Help, search
#   summary; faq.whatsapp.com can't be reached from here).
# - Forgot the PIN and gave no email: WhatsApp lets you sign in without it only after 7 days (WhatsApp Help, search
#   summary).
# - The iPhone's Settings tab is gradually moving to your profile photo at the bottom right (as in lesson 166).
# Translating: take WhatsApp's words in your language from its security page (whatsapp.com/security) and a phone.
# Pictures: wordless drawings (media/shared/wapin/): Android's menu and Settings; the iPhone's tab and Settings; the
# Account list and the screen to turn it on; the PIN boxes and the email box; for the test, a lock screen with a text
# holding six digits and a chat message under it (no marks).
id: 259-whatsapp-pin
status: published
order: 528
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "366e700f5a22", practice: "cbfb8854e4f1"}
unverified: "The steps come from WhatsApp's English help pages; nobody has checked the in-app words on a real phone"
title: Lock WhatsApp with a PIN so nobody can take it over
summary: “I sent you a code by mistake, pass it on” – that's how scammers take over WhatsApp. With a PIN, they can't.
minutes: 3
recipe: how-to
level: everyday
teaches: [whatsapp-pin]
skills: {whatsapp-pin: Protect WhatsApp with a PIN}
platforms: [android, iphone]
short:
  - Never send anyone the code WhatsApp sent you, not even a friend. With it, a scammer takes over your account.
  - Turn on a PIN. In WhatsApp's settings, press **Account**, **Two-step verification** and **Turn on**.
  - Make up a 6-digit PIN and add your email address – with it, you can reset the PIN.
  - On an Android phone, settings are under the three dots at the top; on an iPhone, at the bottom right.
steps:
  - title: How an account is taken over
    kind: read
    text: A scammer sets up WhatsApp with your number, and you get a 6-digit code by text. Then they ask for it, often from a friend's hacked account. With it, they take over your WhatsApp and ask your friends for money.
    example:
      got:
        from: Ana
        text: Hi! I sent you a code by text by mistake. Could you pass it on? It's really urgent.
    warning: Never send that code to anyone, not even a friend.
  - title: Open your account settings
    kind: do
    only: [android]
    away: true
    text: Open WhatsApp. At the top right, press the three dots (1), then **Settings** (2) and **Account** (3).
    image:
      src: media/shared/wapin/settings-android.svg
      alt: 'Two phones. 1 – at the top right of the chat list, the three dots are circled. 2 – in the menu, the last line is circled. 3 – in Settings, a line with a key sign is circled.'
      marked: [Settings, Account]
  - title: Open your account settings
    kind: do
    only: [iphone]
    away: true
    text: Open WhatsApp. At the bottom right, press your photo or the gear (1), then **Account** (2).
    image:
      src: media/shared/wapin/settings-iphone.svg
      alt: 'Two phones. 1 – at the right of the bottom bar, a round photo is circled. 2 – in Settings, a line with a blue key sign is circled.'
      marked: [Account]
  - title: Turn on the protection
    kind: do
    away: true
    text: Press **Two-step verification** (1), then the green key **Turn on** (2).
    image:
      src: media/shared/wapin/turn-on.svg
      alt: 'Two phones. 1 – in the Account list, a line with a box of three dots is circled. 2 – on the next screen, a green key at the bottom is circled.'
      marked: [Two-step verification, Turn on]
  - title: Make up a PIN
    kind: do
    away: true
    sensitive: true
    text: Make up a 6-digit PIN and enter it twice (1). Then enter your email address (2) – with it, you can reset the PIN if you forget it. Then press the green key on each screen, and the protection is on.
    image:
      src: media/shared/wapin/pin.svg
      alt: 'Two phones. 1 – six boxes for the PIN are circled. 2 – on the next screen, the box for an email address is circled, with a green key under it.'
    tip: Don't pick your birth date or 123456 – scammers try those first. WhatsApp will now and then ask for your PIN so you don't forget it. That's normal.
---
Already sent the code? Open WhatsApp and sign in again with your number – you get a new code, and the scammer is thrown out. Call your family and friends and warn them not to act on requests for money from your number. The app asks for a PIN you never set? The scammer set it – after 7 days, WhatsApp lets you sign in without it.
