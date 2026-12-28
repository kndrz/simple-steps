---
# Safety lesson: the phone asks "Trying to sign in?" and it isn't you: press "No, don't allow" and change the Google
#   password. Not learner text.
# Why: someone who knows the password tries to sign in, and a question pops up on the phone; a caller offering "help"
#   asks you to confirm it. One press stops them. Neighbours: 158 (sign-in alert email), 80 (protect your email with
#   your phone), 03 (safe passwords), 29 (bank sign-in app).
# Facts (read 2026-12-28):
# - Google Help 7026266 ("Sign in with Google prompts", read in Lithuanian and English): the prompt "Trying to sign
#   in?"; if you didn't try to sign in, tap "No, don't allow". Prompts reach Android phones signed in to the account,
#   and iPhones with Gmail, Google, YouTube or another Google app. Sometimes you must tap the number shown on the
#   computer screen. The help doesn't name the key that allows the sign-in, so the lesson doesn't either.
# - Google Help 41078: the link to change the password is myaccount.google.com/smartlink/password; you might need to
#   sign in again; "Enter your new password, then select Change Password."
# Pictures: wordless drawings (media/shared/signprompt/).
id: 473-sign-in-prompt
status: published
unverified: "the prompt is drawn from Google's help, not from a screenshot"
translatedFrom: {lang: lt, source: "6be8b976dd54", practice: "45e71a4ac3f3"}
order: 742
group: safe
reviewed: 2026-12-28
title: Your phone asks “Trying to sign in?” and it isn't you? Don't allow it
summary: Google asks on your phone whether it's you signing in to your account. If it isn't you, someone is trying to get into your email. One press stops them.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [sign-in-prompt]
uses: [spot-scam]
skills: {sign-in-prompt: Stop a stranger signing in to your Google account}
platforms: [android, iphone]
short:
  - “Trying to sign in?” means Google is asking whether it's you signing in to your account.
  - Signing in yourself, right now? Then you can allow it.
  - Not you? Press “No, don't allow” and change your password.
  - A caller from a “bank” or from “Google” asks you to confirm it? Hang up.
steps:
  - title: What the question means
    kind: read
    text: When someone signs in to your Google account, your phone shows “Trying to sign in?” (1). Below it, you see which device, where and when.
    image:
      src: media/shared/signprompt/prompt.svg
      alt: 'A phone with a question. 1: the big heading under a four-colour sign is ringed. Below it, a computer, a place and a clock sign; at the bottom, two buttons.'
  - title: Allow it or not
    kind: read
    text: Allow it only when you're signing in yourself, this minute. Every other time, don't allow it.
    compare:
      - text: Allow it, so the question goes away faster
        why: Dangerous. You'd let a stranger into your email.
        good: false
      - text: Allow it only when you're signing in yourself, right now
        why: Right. If it isn't you, don't allow it.
        good: true
  - title: Not you? Don't allow it
    kind: do
    away: true
    text: See a notification? Press it (1). Then press **No, don't allow** (2).
    image:
      src: media/shared/signprompt/no.svg
      alt: 'Two phones. 1: at the top of the locked screen, a notification with a four-colour sign is ringed. 2: on the question that opened, the white button on the left is ringed.'
      marked: ["No, don't allow"]
    warning: A caller from your “bank”, from “Google” or from the police asks you to confirm a sign-in? It's a scammer. Hang up.
    tip: The question asks you to press a number? Do it only when you're signing in yourself. The number must match the one on your computer.
  - title: Change your password
    kind: do
    sensitive: true
    open: {url: https://myaccount.google.com/smartlink/password, name: Google}
    text: Someone may know your password. The key below opens the page to change it.
    there: Type a new password twice (1) and press **Change Password** (2).
    image:
      src: media/shared/signprompt/password.svg
      alt: 'The password change page in the browser of a phone. 1: two fields with dots are ringed. 2: the blue button under them is ringed.'
      marked: [Change Password]
    tip: Asked to sign in? Type your current password first. Don't use the new one anywhere else.
---
Got an email about a new sign-in? [Check whether it was you](lesson:158-sign-in-alert). How to make a good password: the lesson [“Safe passwords”](lesson:03-passwords).
