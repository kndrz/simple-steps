---
# Safety lesson: a fake copy of a friend's Facebook profile. Not learner text.
# Translated from the Lithuanian lesson. Why: scammers copy a real person's photo and name, send friend requests to
#   their friends, and once accepted ask for money or a code from a text message; the real friend knows nothing.
# Facts (read 2026-12-28):
# - Facebook's Help pages don't load without scripts, so the reporting route was read in other write-ups (groovyPost,
#   "How to Report a Fake Account on Facebook"; Dave's Computer Tips, "How To Report Fake Facebook Friend Request"):
#   the fake profile, the three dots, Report profile, Pretending to be someone, A friend, then choose the friend.
#   Nobody has seen the words in this language (unverified), so the step describes them rather than quoting them.
# - Check in the old chat or by phone, send no money and no codes: the same advice as lessons 75 and 196.
# Pictures: new wordless drawings in media/shared/fakeprofile/.
# Next door: 75 (a "relative" calls and asks for money), 196 (an online friend asks for money), 273 (who sees your
#   Facebook posts).
id: 381-fake-friend-profile
status: published
unverified: "Nobody has seen Facebook's words for reporting a profile in this language"
order: 650
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "8d3639a4fc4c", practice: "0077f2562374"}
title: A friend sends you a friend request again? It may be a fake copy of their profile
summary: Scammers copy a friend's photo and name, and once you accept, they ask for money or a code. Before you accept, ask the friend themselves.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [fake-profile]
uses: [spot-scam]
skills: {fake-profile: Spot a fake copy of a friend's profile}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A friend request from someone who is already your friend? Don't accept it.
  - Ask them in your old chat, or call them.
  - The profile is fake? Report it and warn your friend.
  - Already accepted, and the “friend” asks for money or a code? Send nothing.
steps:
  - title: A request from someone you know
    kind: read
    text: You get a friend request from Anna, although she has been on your friends list for years. The photo is the same, but the profile is new, with only a few photos and friends.
    image:
      src: media/shared/fakeprofile/request.svg
      alt: 'Two profiles with the same photo. On the left, the old one, with many photos and friends. On the right, a new, almost empty one with a friend request button.'
  - title: What do you do?
    kind: read
    text: Maybe Anna has simply made a new profile?
    compare:
      - text: Accept it; it's Anna, after all
        why: That's how scammers get in among your friends. Then they ask for money or a code from a text message.
        good: false
      - text: Ask Anna first
        why: Good. In your old chat or on the phone, the real Anna will tell you whether she made a new profile.
        good: true
  - title: Ask your friend
    kind: do
    away: true
    text: Open your old chat with your friend (1) and ask whether they made a new profile (2). Better still, call them.
    image:
      src: media/shared/fakeprofile/ask.svg
      alt: 'Two phones. 1: in the list of chats on the left, the chat with the friend''s photo, outlined. 2: in the open chat on the right, a new question, outlined.'
    tip: No answer from your friend? Don't accept the request for now. Your real friend won't be offended.
  - title: Report the fake profile
    kind: do
    away: true
    text: Open the fake profile and press the three dots (1). Choose to report the profile, and say that it's pretending to be your friend (2).
    image:
      src: media/shared/fakeprofile/report.svg
      alt: 'Two phones. 1: on the profile on the left, the button with three dots, outlined. 2: in the list that opens on the right, a row with a small flag, outlined.'
      marked: [three dots]
    tip: Tell your friend too; they can warn their other friends.
  - title: Already accepted?
    kind: read
    text: The “friend” asks for money, a code from a text message, or for you to press a link? Send nothing and press nothing. Remove that profile from your friends and report it.
    image:
      src: media/shared/fakeprofile/remove.svg
      alt: 'A chat with the fake profile. Messages with coins and with code boxes are crossed out with a red cross.'
    warning: Already sent money or told them a code? Call your bank at once and report it to the police.
---
Fake profiles turn up in Instagram, Messenger and Viber too. The rule is the same: someone you know writes from a new profile; ask them first.

When someone asks for money by phone, see the lesson [“A “relative” calls and asks for money”](lesson:75-voice-clone-call). When it's someone you met online, see [“An online friend asks for money? Stop”](lesson:196-romance-scam).
