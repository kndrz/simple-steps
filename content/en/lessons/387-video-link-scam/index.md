---
# Safety lesson: a friend writes "Is this you in the video?" in Messenger and sends a link. Not learner text.
# Translated from the Lithuanian lesson. Why: the message comes from a real friend's account, so people trust it and
#   press; the link leads to a fake Facebook sign-in page, and the password typed there goes to scammers. Then the same
#   message goes out from the new victim's account to all their friends.
# Facts (read 2026-12-28):
# - Sophos (Paul Ducklin, "Is it you in the video? Don't fall for this Messenger scam",
#   https://www.sophos.com/en-us/blog/is-it-you-in-the-video-dont-fall-for-this-messenger-scam): a friend's message
#   "Is it you in the video", with no video; the link goes through a URL shortener to a fake Facebook sign-in page;
#   advice: a second factor, ask the friend another way, don't click the links, change the password at once.
# - Techlicious (Josh Kirschner, 25 May 2021, https://www.techlicious.com/BLOG/FACEBOOK-IS-THIS-YOU-VIDEO-SCAM/): the
#   fake page says you must sign in to watch; advice: don't click, tell the friend by phone, change the password at
#   once if you typed it, turn on a second factor; recover a taken-over account at facebook.com/hacked.
# - Western Australia's ScamNet: the wording varies ("Is that you", "look what I found", "it's you"); contact the
#   friend another way.
# Nobody has seen Facebook's words in the source language, so the steps don't quote them.
# Picture: a new wordless drawing, media/shared/videolink/warn.svg.
# Next door: 80 (a second step), 76 (a forgotten password), 12 (is it a scam).
id: 387-video-link-scam
status: published
order: 656
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "ba6d57e6fc47", practice: "4a67c1b5898d"}
title: A message saying “Is this you in the video?” with a link? Don't press it
summary: A taken-over friend's account often sends this message. The link leads to a fake sign-in page that steals the password. First ask your friend another way.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [video-link-scam]
uses: [spot-scam]
skills: {video-link-scam: Spot a trick link in a friend's message}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A friend suddenly sends a link and asks “Is this you?” Don't press it.
  - Call your friend and ask; most likely their account has been taken over.
  - Pressed it, and you're asked to sign in to Facebook? Close the page.
  - Already typed in your password? Change it right away.
steps:
  - title: A message from a friend
    kind: read
    text: |
      The message came from a real friend's account, but most likely they didn't write it. Scammers take over an account and send the same message to all its friends.
    example:
      got:
        from: Tom
        text: 'Is this you in the video? **video-view.example**'
  - title: What do you do?
    kind: read
    text: |
      You're curious what's in the video. Do you press the link?
    compare:
      - text: Press it and sign in; you want to see the video
        why: The page only looks like Facebook. The password you type goes to the scammers, and they take over your account.
        good: false
      - text: Don't press it, and ask your friend another way
        why: That works. Call them; most likely they sent nothing.
        good: true
  - title: Warn your friend
    kind: do
    away: true
    sensitive: true
    text: Don't press the link. Call your friend (1) or write to them in another app (2). Tell them their account has most likely been taken over.
    image:
      src: media/shared/videolink/warn.svg
      alt: 'Two phones. 1: on the left, on a contact''s card, the green call button, outlined. 2: on the right, in a chat in another app, a new message with an exclamation mark, outlined.'
    tip: You can delete the chat with the link. Suggest that your friend changes their password.
  - title: Already typed in your password?
    kind: read
    text: |
      Change your Facebook password right away. Do you use the same password elsewhere? Change it there too.
    tip: Can't open your account any more? Open [facebook.com/hacked](https://www.facebook.com/hacked) and follow the steps.
    warning: Are the scammers already writing to your friends? Warn them another way, so they don't press links or send money.
---
These messages vary: “Look what I found”, “Is this your photo?”, “Sad news…”. The sign is the same: an unexpected link, and the page that opens asks you to sign in.

A second sign-in step protects an account even when the password is stolen. The lesson [“Protect your email with your phone”](lesson:80-two-step) shows how to turn it on for email.
