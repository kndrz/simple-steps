---
# Safety lesson: got a "new sign-in" email? Check it. Not learner text.
# Why: Google and banks email when an account signs in on a new device; a beginner either panics or ignores it, and
# scammers send copies of these emails. Lessons 4 (scams) and 80 (protect your email) are next door.
# Sources (read 2026-12-26): the "Did you just sign in?" notice; "No, it's not me" signs out other devices, then "Change
# password"; without the notice, myaccount.google.com › Security & sign-in; "Yes" if it was you
# (https://support.google.com/accounts/answer/7305876). The key opens the security events directly
# (myaccount.google.com/notifications), so the email's link isn't needed.
# Pictures: drawings without words, shared by every language (media/shared/alerts/alert-check.svg, alert-check-computer.svg).
id: 158-sign-in-alert
status: published
translatedFrom: {lang: lt, source: "028505aee10d", practice: "a03d7b388c84"}
order: 398
group: safe
reviewed: 2026-12-26
unverified: "The flow comes from Google's help; nobody saw the screens"
title: An email about a new sign-in? Check it
summary: Signed in on a new device? Was it you or someone else? Check in your account, not through the email’s link.
minutes: 3
recipe: how-to
level: everyday
sensitive: true
teaches: [sign-in-alert]
skills: {sign-in-alert: Check a sign-in alert}
uses: [strong-password]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Don’t press the email’s link; the email may be fake.
  - Open your Google account’s security events yourself and press the newest.
  - Was it you? Confirm. Not you? Secure the account and change the password.
  - Signed in on a new phone or computer? Then such an email is normal.
steps:
  - title: The email may be fake
    kind: read
    text: |
      Scammers send emails that look like Google or bank alerts. So check yourself, not through the email.
    compare:
      - text: Press the email’s “Check activity” button
        why: Risky. The button may lead to a fake page that steals your password.
        good: false
      - text: Open your account yourself and look
        why: Fine. A real alert is in your account too.
        good: true
  - title: Check in your account
    kind: do
    only: [android, iphone]
    open: {url: https://myaccount.google.com/notifications, name: Google}
    text: |
      The key below opens your account’s security events. Press the newest one with a warning sign (1).
    there: Was it you? The grey button. Not you? The blue one, which secures the account (2).
    image:
      src: media/shared/alerts/alert-check.svg
      alt: 'Two phones with the account page. 1, in the list, a line with a warning triangle is outlined. 2, on the event’s page, two buttons, grey and blue, are outlined.'
    warning: Not you? Change your password right away.
    tip: An Android phone may ask by itself, “Did you just sign in?”. Answer right there. The email’s sign-in isn’t in your account? Then the email is fake; delete it.
  - title: Check in your account
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://myaccount.google.com/notifications, name: Google}
    text: |
      The key below opens your account’s security events. Press the newest one with a warning sign (1).
    there: Was it you? The grey button. Not you? The blue one, which secures the account (2).
    image:
      src: media/shared/alerts/alert-check-computer.svg
      alt: 'Two browser windows with the account page. 1, in the list, a line with a warning triangle is outlined. 2, on the event’s page, two buttons, grey and blue, are outlined.'
    warning: Not you? Change your password right away.
    tip: The email’s sign-in isn’t in your account? Then the email is fake; delete it. If you have an Android phone, it may ask by itself, “Did you just sign in?”. Answer right there.
---
Make a new password as in the lesson “Safe passwords”. Turn on a second step too, as in the lesson “Protect your email with your phone”.
