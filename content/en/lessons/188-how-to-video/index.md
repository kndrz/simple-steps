---
# Life lesson: find a how-to video on YouTube and follow it a part at a time. Not learner text.
# Why: wiper blades, a kettle or a bike chain are easier to sort out when you can watch someone do the job.
# With pause and "back 10 seconds" the learner does the job one part at a time. No account is needed.
# Facts (read 2026-12-26, YouTube Help):
# - Phone (Android and iPhone tabs, https://support.google.com/youtube/answer/7509567): tap the video once, then
#   tap pause; "To rewind, double-tap the left side of the video-screen": 10 seconds; the right side goes forward.
#   The pause button's name for screen readers: https://support.google.com/youtube/answer/6087602. That it sits in
#   the middle of the video, the help does not say: drawn after the app's look (unverified). Nobody checked the
#   play button's word, so the text names it by its sign and place: "the triangle in the same place".
# - Computer (https://support.google.com/youtube/answer/7631406): "Spacebar: Play/Pause when the seek bar is
#   selected", "k: Pause/Play in player", "j: Seek backward 10 seconds in player", l: forward 10 seconds. In the
#   new desktop design you click the player before the shortcuts work: hence the tip of the computer's step 3,
#   with K as the spare key.
# - Search: "Tap Search" (https://support.google.com/youtube/answer/9372650). That it sits top right on a phone
#   and as a box at the top on a computer, the help does not say: drawn after the look.
# - Ads (https://support.google.com/youtube/answer/2467968): a skippable ad can be skipped after 5 seconds; one
#   that cannot be skipped lasts 15 or 20 seconds. The help gives no word for the skip button, so step 2's tip
#   only says to wait.
# - On an iPhone a YouTube link opens in the YouTube app if it is installed
#   (https://support.google.com/youtube/answer/7174035); often on Android too. The app works the same way (the
#   same help's Android and iPhone tabs), so this is only a tip.
# - Cookies: Google shows a visitor in the EU who is not signed in "Before you continue to Google" with "Reject
#   all" (seen live 2026-12-18 and 2026-12-20, lesson 22); YouTube shows the same Google window ("Before you
#   continue to YouTube"). youtube.com is not in locales/en.json › meta.cookieWindows, so step 2's text and the
#   short version name the key. Nobody has seen YouTube's window live in this language (unverified).
# - "Do not repair gas or electrics yourself. Call a technician." are lesson 8's words.
# Translating: take the cookie window's key from Google's window in your language (lesson 22) and the key names
# from the same help pages (?hl=<code>).
# All pictures are wordless drawings shared by every language (media/shared/howtovideo/), one or two marks each:
# search.svg – on the phone the magnifying glass top right and the first video, in the browser (youtube.com) the
# search box and the first result; pause-phone.svg and back-phone.svg – a phone with a video and the video
# enlarged: pause in the middle, or the left side (a fingertip with two rings, three arrows and 10);
# pause-computer.svg and back-computer.svg – a keyboard (the space bar or J) and a paused video in a browser;
# search-type.svg (question 1, no marks) – the empty search box on a phone with its keyboard and in a browser.
# Names and text are bars.
id: 188-how-to-video
status: published
order: 428
group: life
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "cb1775ccb4d7", practice: "1e187cd2ee08"}
unverified: "Nobody has seen YouTube's cookie window in this language; where pause and search sit on a phone is drawn after the app's look"
title: Follow a how-to video step by step
summary: Wiper blades, a kettle or a bike chain? Find a video for your model and do the job a part at a time.
minutes: 5
recipe: how-to
level: everyday
teaches: [howto-video]
uses: [web-search, copy-paste]
skills: {howto-video: Follow a how-to video}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Below, press **Open youtube.com**. A window about cookies? Press **Reject all**.
  - 'Search for the job and the model, for example: “how to change wiper blades Toyota Corolla”.'
  - Watch a part at a time. On a phone, press the video once, then pause; on a computer, press the space bar.
  - Missed a move? On a phone, quickly press the left side of the video twice; on a computer, press J. It goes back 10 seconds.
  - Do not repair gas or electrics yourself. Call a technician.
open: https://www.youtube.com
steps:
  - title: Which search finds the right video?
    kind: read
    text: You need to change the wiper blades on a Toyota Corolla. Here are three YouTube searches.
    compare:
      - text: wiper blades
        why: 'Too broad: you get reviews and ads, not the job.'
        good: false
      - text: how to change wiper blades
        why: The right job, but the clips differ. It may show another car.
        good: false
      - text: how to change wiper blades Toyota Corolla
        why: 'That works: the job and the model. Videos about your exact car.'
        good: true
  - title: Find a video
    kind: do
    open: {url: https://www.youtube.com, name: YouTube}
    text: Copy the words and open YouTube. A window about cookies? Press **Reject all**.
    prompt: how to change wiper blades Toyota Corolla
    there: There, press search (1), paste and search, then open a video (2).
    image:
      src: media/shared/howtovideo/search.svg
      alt: 'YouTube on a phone and in a browser (youtube.com). 1: on the phone the magnifying glass at the top is circled, on the computer the search box. 2: the first video is circled on both.'
    tip: 'Did the YouTube app open? Do the same there. An ad plays first? Wait: the video starts after it.'
  - title: Pause and do that part
    kind: do
    only: [android, iphone]
    text: When the video has shown a part of the job, press the video once, then press pause (1). When that part is done, press the triangle in the same place.
    image:
      src: media/shared/howtovideo/pause-phone.svg
      alt: 'A phone with a video, enlarged beside it. 1: pause in the middle of the video is circled, two upright bars.'
  - title: Pause and do that part
    kind: do
    only: [windows, mac, chromebook]
    text: 'When the video has shown a part of the job, press the space bar (1): the video stops. When that part is done, press it again.'
    image:
      src: media/shared/howtovideo/pause-computer.svg
      alt: 'A keyboard and a browser (youtube.com) with a paused video. 1: the long space bar at the bottom is circled.'
    tip: Key does nothing? Press the video once first. The K key also pauses and plays.
  - title: Go back 10 seconds
    kind: do
    only: [android, iphone]
    text: 'Missed a move? Quickly press the left side of the video twice (1): it goes back 10 seconds.'
    image:
      src: media/shared/howtovideo/back-phone.svg
      alt: 'A phone with a video, enlarged beside it. 1: the left side of the video is circled: a fingertip with two rings, three arrows and 10.'
    tip: Press the right side of the video twice to skip 10 seconds ahead.
  - title: Go back 10 seconds
    kind: do
    only: [windows, mac, chromebook]
    text: 'Missed a move? Press J (1): the video goes back 10 seconds.'
    image:
      src: media/shared/howtovideo/back-computer.svg
      alt: 'A keyboard and a browser (youtube.com) with a video. 1: the J key is circled.'
    tip: The L key skips 10 seconds ahead.
  - title: Now your own job
    kind: do
    open: {url: https://www.youtube.com, name: YouTube}
    text: What do you want to do? Do not repair gas or electrics yourself. Call a technician.
    there: There, search for the job and the model (1), open a video (2) and do it a part at a time.
    image:
      src: media/shared/howtovideo/search.svg
      alt: 'YouTube on a phone and in a browser (youtube.com). 1: on the phone the magnifying glass at the top is circled, on the computer the search box. 2: the first video is circled on both.'
    tip: Lots of results? Pick one with your model in its title.
---
A video in another language? You can often follow the job without the words: watch the hands. You can watch without an account.
