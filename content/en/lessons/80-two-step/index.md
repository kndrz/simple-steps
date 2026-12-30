---
# Device lesson: 2-Step Verification for a Google account (email). Not learner text.
# Why: a leaked or guessed password is the most common way an email account is taken over, and other accounts
# through it. A second step on the phone closes that way.
# Facts (read 2026-12-25, https://support.google.com/accounts/answer/185839):
# - “Open your Google Account”, “Security & sign-in”, under “How you sign in to Google” select “Turn on 2-Step
#   Verification”, “Follow the onscreen steps”.
# - Backup codes: on the 2-Step Verification page, the “Backup codes” section, “Get backup codes”
#   (https://support.google.com/accounts/answer/1187538).
# - The second step can be a Google prompt on the phone, a text or voice code, an authenticator app, backup codes,
#   a security key or a passkey.
# Nobody saw the screens (they need a sign-in), so they are drawn in general, hence unverified:.
# A fork: take the words from Google's help page in your language.
# Pictures: drawings without words, shared by every language (media/shared/twostep/): the account page with the
# shield line (twostep-open-iphone.svg: the same page on an iPhone); the list line with a phone sign and, on the next page, a blue key; the question on the phone with a
# box for the device and place and two keys (the right one blue). No words, every text is a bar.
id: 80-two-step
status: published
translatedFrom: {lang: lt, source: "a87a60aac6ac", practice: "515ab3322acc"}
order: 308
group: safe
reviewed: 2026-12-25
sensitive: true
unverified: "The words come from Google's help page; nobody saw the account screens on a real phone"
title: Protect your email with your phone
summary: Someone found out your password? With 2-Step Verification they still can't sign in; they'd need your phone too.
minutes: 4
recipe: how-to
level: everyday
teaches: [two-step]
uses: [email-address, strong-password]
skills: {two-step: Turn on 2-Step Verification}
platforms: [android, iphone]
short:
  - Open your Google Account and “Security & sign-in”.
  - Choose “2-Step Verification” and press “Turn on”.
  - From then on, the phone asks whether it's you signing in.
  - Not you? Press “No” and change your password.
  - Get backup codes at once and keep them at home. You need them if you lose your phone.
steps:
  - title: Open security
    kind: do
    only: [android]
    away: true
    text: Open your Google Account. In Settings, press **Google**, then **Manage your Google Account**. Press **Security & sign-in** (1).
    image:
      src: media/shared/twostep/twostep-open.svg
      alt: 'A phone with an account page. 1, the line with a shield sign, outlined.'
      marked: [Security & sign-in]
      unmarked: {Google: earlier, Manage your Google Account: earlier}
    tip: On a computer or in the phone's browser, the account opens at myaccount.google.com. Can't see the line? Swipe the top row to the left.
  - title: Open security
    kind: do
    only: [iphone]
    away: true
    text: Open your Google Account. In the Gmail app, press your picture, then **Manage your Google Account**. Press **Security & sign-in** (1).
    image:
      src: media/shared/twostep/twostep-open-iphone.svg
      alt: 'An iPhone with an account page. 1, the line with a shield sign, outlined.'
      marked: [Security & sign-in]
      unmarked: {Manage your Google Account: earlier}
    tip: On a computer or in the phone's browser, the account opens at myaccount.google.com. Can't see the line? Swipe the top row to the left.
  - title: Turn on 2-Step Verification
    kind: do
    away: true
    text: Under how you sign in to Google, press **2-Step Verification** (1). Press **Turn on** (2) and do what the screen shows. Then press **Backup codes** there and write them down. Keep them at home in case you lose your phone.
    image:
      src: media/shared/twostep/twostep-on.svg
      alt: 'Two phones. 1, in the list, the line with a phone sign, outlined. 2, on the next page, at the bottom, a blue key, outlined.'
      marked: [2-Step Verification, Turn on]
      unmarked: {Backup codes: later}
    tip: You get the codes by pressing “Get backup codes”. You can print them too. Without the codes and without the phone, you may not get into your email.
  - title: Confirm it's you
    kind: do
    away: true
    text: Next time you sign in on a new device, the phone asks whether it's you. Read which device it is and where (1). It's you? Press “Yes” (2).
    image:
      src: media/shared/twostep/twostep-prompt.svg
      alt: 'A phone with a question. 1, a box with the device and the place, outlined. 2, at the bottom right, a blue key, outlined.'
    tip: The phone shows several numbers? Press the one shown on the screen where you're signing in.
    warning: The question came, but you aren't signing in? Press “No” and change your password. Never tell anyone the code.
---
A password can be stolen; your phone is much harder to take. The second step uses that.
