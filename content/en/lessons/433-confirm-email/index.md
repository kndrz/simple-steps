---
# Lesson: confirm your email address after signing up on a website. Not learner text.
# Translated from the Lithuanian lesson. Why: shops, clinics, ChatGPT and offices send an email with a button or a code
#   after sign-up. Beginners wait on the website for it to "refresh" and never open their email. Next door: 01 (an
#   email address), 147 (an email in Spam).
# Facts (read 2026-12-28):
# - Google Account Help, "Use another email to sign in to your Google Account"
#   (https://support.google.com/accounts/answer/176347): after you add another email address, a verification email is
#   sent to it, and pressing the link in it confirms the address; the email might not come right away; if you get one
#   about an account you didn't create, your account is safe.
# - How long the link works is up to each website, so the lesson says only "not long" and teaches asking for the
#   email again.
# - General steps, not any one website's screens. The folder name "Spam" as in lesson 147.
# Pictures: new wordless drawings in media/shared/confirmemail/. No country facts.
id: 433-confirm-email
status: published
order: 702
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "006669adb910", practice: "e99f70553788"}
title: A website asks you to confirm your email? Press the button in its email
summary: After you sign up, the website sends an email with a button or a code. Open your email and press the button; that's how the website knows the address is really yours.
minutes: 2
recipe: how-to
level: everyday
teaches: [confirm-email]
skills: {confirm-email: Confirm your email address}
uses: [email-address]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Signed up, and the website asks you to confirm your email? It has already sent you an email.
  - Don't close the website. Open your email and find the newest email from that website.
  - Press the button in the email, or type the code on the website.
  - No email? Wait a minute and look in the “Spam” folder.
  - Didn't ask for a confirmation email? Don't press anything; delete it.
steps:
  - title: What is the website waiting for?
    kind: read
    text: |
      You signed up on a shop's or clinic's website, and it says: “Confirm your email address.” What do you do?
    compare:
      - text: I wait for the website to refresh
        why: It won't. The website is waiting for you to press the button in its email.
        good: false
      - text: I open my email
        why: Right. The website has already sent an email there.
        good: true
  - title: Find the email
    kind: do
    away: true
    text: Don't close the website. Open your email and find the newest email from that website (1); it's at the top of the list. Open it.
    image:
      src: media/shared/confirmemail/inbox.svg
      alt: 'An email app on a phone. 1: at the top of the list, a new email with a bold line and a round sign on the left, outlined.'
    tip: No email? Wait a minute and look in the “Spam” folder.
  - title: Press the button
    kind: do
    away: true
    text: In the email, press the big button (1), often with the word “Confirm”. The website opens with a message that the address is confirmed (2).
    image:
      src: media/shared/confirmemail/button.svg
      alt: 'Two phones. 1: in the middle of an open email, a big coloured button, outlined. 2: on the other phone, on a website, a green tick, outlined.'
    tip: Not a button but a number code in the email? Type it on the website you left open.
  - title: The button doesn't last long
    kind: read
    text: |
      The button in the email works only for a while. Too late? On the website, ask for the email to be sent again.
    warning: Got a confirmation email although you didn't sign up anywhere? Don't press anything; delete the email. Someone may have mistyped their address.
---
The email never came? The lesson [“An email didn't arrive? Look in Spam”](lesson:147-email-spam) shows where else to look.

No email address yet? Start with the lesson [“Create an email address”](lesson:01-email).
