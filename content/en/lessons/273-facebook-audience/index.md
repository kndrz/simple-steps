---
# Messaging lesson: a Facebook post's audience, who sees a post (everyone, friends or only you). Not learner text.
# Why this lesson: many people don't know a post can be visible to everyone online; the button under the name says so.
# Facts (read 2026-12-27):
# - Facebook help, "When I post something on Facebook, how do I choose who can see it?" (archived 2021-10-07,
#   https://webcf.waybackmachine.org/web/20211007073351/https://www.facebook.com/help/120939471321735): the audience is
#   chosen with the button under your name while you write a post; Facebook remembers the choice for later posts; the
#   same button is on posts already shared. Facebook doesn't give the current page to robots.
# - ContentStudio (updated 2026-12-02, https://contentstudio.io/blog/how-to-make-facebook-post-shareable): "Tap the
#   audience selector below your name. It shows the last audience you used, such as Friends or Public"; for a shared
#   post, the three dots and "Edit privacy" (on a phone). MakeUseOf (2021, https://www.makeuseof.com/how-to-make-facebook-post-shareable/):
#   on a phone, "Done" after choosing; on a computer, "Edit Audience".
# - Signs: a globe is "Public", two people "Friends", a padlock "Only me".
# The drawings have no words and are shared by every language (media/shared/fbaudience/*.svg).
id: 273-facebook-audience
status: published
unverified: "The button's place comes from Facebook's help and guides; nobody has seen these screens in the current app"
order: 542
group: talk
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "238001b24d3d", practice: "742220aeb472"}
title: Choose who sees your Facebook posts
summary: Your holiday photos can be seen by anyone online, or only by your friends. Choose before you post.
minutes: 3
recipe: how-to
level: everyday
teaches: [post-audience]
skills: {post-audience: Choose who sees a Facebook post}
uses: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - When you write a post, there's a small button under your name. Its sign shows who will see the post.
  - A globe means everyone, even strangers. Two people mean friends only. A padlock means only you.
  - Press that button and choose **Friends**. Next time, Facebook will remember.
  - To change a post you've already shared, press the three dots at its top; the same signs are there.
steps:
  - title: What the sign under your name means
    kind: read
    text: 'When you write a post, a small button sits under your name. A globe means everyone (1), two people mean friends only (2), a padlock means only you (3).'
    image:
      src: media/shared/fbaudience/audience-icons.svg
      alt: 'Three lines. 1: a globe. 2: two people. 3: a padlock.'
  - title: Choose before you post
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Open Facebook and press the box at the top where you write a post (1). Under your name, press the button with the sign (2), choose **Friends** (3) and press **Done**.
    image:
      src: media/shared/fbaudience/audience-phone.svg
      alt: 'Two phones. 1: at the top, a box next to a small photo is outlined. 2: under the name, a small button with a globe is outlined. 3: in the list from the bottom, the line with two people is outlined.'
      marked: [Friends]
      unmarked: {Done: later}
    tip: No **Done** button? Then your choice is saved straight away; just write your post.
  - title: Open Facebook
    kind: do
    only: [windows, mac, chromebook]
    open: {url: 'https://www.facebook.com', name: Facebook}
    text: |
      Press **Open facebook.com**. Facebook opens, with the box for a post at the top (1).
    there: Asked to sign in? Sign in with your Facebook account.
    image:
      src: media/shared/fbaudience/open-computer.svg
      alt: 'A browser on a computer screen with a news feed. 1: at the top, a box next to a small photo is outlined.'
      marked: [Open facebook.com]
  - title: Choose before you post
    kind: do
    only: [windows, mac, chromebook]
    text: |
      At the top, click the box where you write a post (1). Under your name, click the button with the sign (2) and choose **Friends** (3).
    image:
      src: media/shared/fbaudience/audience-computer.svg
      alt: 'Two browser windows. 1: at the top, a box by a small photo is outlined. 2: under the name, a small button with a globe is outlined. 3: in the list that opens, the line with two people is outlined.'
      marked: [Friends]
    tip: See a **Done** button? Click it.
  - title: Check your old posts
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Open your profile. Next to each post's date is the same sign (1). A globe where you don't want one? Press the three dots at the top of the post (2) and change who can see it.
    image:
      src: media/shared/fbaudience/audience-old-phone.svg
      alt: 'A phone with a post with a photo. 1: under the name, next to the date, a small globe is outlined. 2: at the top right, three dots are outlined.'
    tip: To open your profile, press your photo. You can only change your own posts.
  - title: Check your old posts
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Open your profile. Next to each post's date is the same sign (1). A globe where you don't want one? Click the three dots at the top of the post (2) and change who can see it.
    image:
      src: media/shared/fbaudience/audience-old-computer.svg
      alt: 'A post with a photo on a computer screen. 1: under the name, next to the date, a small globe is outlined. 2: at the top right, three dots are outlined.'
    tip: To open your profile, click your photo at the top. You can only change your own posts.
---
Show photos of children, your home address and travel dates to friends only.
