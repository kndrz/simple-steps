---
# Safety lesson: create a passkey for your Google account, so you sign in with the phone's screen lock. Not learner text.
# Translated from the Lithuanian lesson. Why: passwords get forgotten, written on notes or typed into fake pages; a
# passkey stays on the phone and is unlocked with a fingerprint, face or PIN, so it can't be guessed or phished.
# Facts (read 2026-12-27): Google's passkeys page (google.com/account/about/passkeys/): the key "Create a passkey";
# you sign in with the device's screen lock (fingerprint, face, PIN or pattern); biometric data stays on the device.
# Google's help (13548313): the page myaccount.google.com/signinoptions/passkeys; without a screen lock you can't
# create a passkey; the password stays; on an Android phone a passkey may have been created automatically. Nobody
# has seen the phone's confirm window, so the text describes it instead of naming it.
# Next door: 80 (protect your email with your phone), 03 (passwords), 207 (password checkup), 49 (screen lock).
# Pictures: wordless drawings (media/shared/passkey/): the page with the key; the phone's confirm window.
id: 331-passkey
status: published
order: 600
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "7b6e529adec9", practice: "8ca44e413622"}
unverified: "“Create a passkey” comes from Google's passkeys page; nobody has seen the account page or the phone's confirm window on a real screen"
title: 'No password: sign in to your Google account with your fingerprint'
summary: You forget your password, or worry scammers will phish it? Create a passkey, and sign in with your fingerprint, face or phone PIN.
minutes: 3
recipe: how-to
level: confident
teaches: [passkey]
uses: [screen-lock]
skills: {passkey: Sign in with a passkey}
platforms: [android, iphone]
short:
  - Press **Open myaccount.google.com** below and sign in to your Google account.
  - Press **Create a passkey**.
  - Confirm with the phone's screen lock; your fingerprint, face or PIN.
  - Next time, Google asks you to unlock the phone instead of typing a password.
open: {url: https://myaccount.google.com/signinoptions/passkeys, label: myaccount.google.com, name: Google}
steps:
  - title: Why a passkey is better
    kind: read
    text: A password can be forgotten, guessed or typed into a fake page. A passkey is kept on your phone and unlocked with your fingerprint, face or PIN.
    compare:
      - text: A password
        why: You have to remember it and type it. Scammers can phish it with a fake page.
        good: false
      - text: A passkey
        why: Good. Unlocking the phone is enough, and it can't be guessed or phished.
        good: true
  - title: Create a passkey
    kind: do
    open: {url: https://myaccount.google.com/signinoptions/passkeys, label: myaccount.google.com, name: Google}
    text: The passkeys page of your Google account opens. Asked to sign in? Sign in.
    there: There, press **Create a passkey** (1).
    image:
      src: media/shared/passkey/create.svg
      alt: 'A phone with a page open. At the top, a key sign and a few lines. 1: a blue key is marked.'
      marked: [Create a passkey]
    tip: No screen lock on the phone? Set one up first; without it, you can't create a passkey.
  - title: Confirm with the screen lock
    kind: do
    sensitive: true
    text: The phone asks you to confirm. Touch the sensor, look at the screen or type your PIN (1).
    image:
      src: media/shared/passkey/confirm.svg
      alt: 'A phone with a box risen at the bottom. 1: a fingerprint sign is marked.'
    tip: Already see a passkey on the page? Then it's there; nothing more to do.
---
Next time you sign in, Google asks you to unlock the phone instead of typing a password. The password doesn't go away; keep it somewhere safe in case you lose the phone.

To lock your phone with a PIN, see [“Lock your phone with a PIN”](lesson:49-screen-lock).
