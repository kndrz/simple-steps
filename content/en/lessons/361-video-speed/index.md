---
# Service lesson: slow down a YouTube video (playback speed). Not learner text.
# Translated from the Lithuanian lesson. Why: lesson 188 teaches pausing and going back 10 seconds, but the person in
#   a repair or cooking video still works faster than hands can follow. Slowed down, the whole move can be seen.
# Facts (read 2026-12-28):
# - YouTube Help "Speed up or slow down YouTube videos" (https://support.google.com/youtube/answer/7509567), Android
#   tab: "Tap the video once, then tap Settings" (a gear sign), "Tap Playback speed", "Select the speed at which you'd
#   like the video to play". The iPhone tab's text wasn't readable; it is the same app (unverified).
# - The speed panel on phones (9to5Google, 7 November 2024, YouTube app on Android and iPhone): the current speed at the
#   top, a slider between minus and plus, five presets at the bottom: 0.25, 1.0 (normal), 1.25, 1.5 and 2.0. So 0.75 is
#   reached with minus. How much one press lowers it wasn't checked: the text says to press until it shows 0.75.
# - On a computer, YouTube's keyboard shortcuts (https://support.google.com/youtube/answer/7631406): "<" decreases the
#   playback rate, ">" increases it; in the new interface, click the video player before using shortcuts (a clicked
#   video pauses, so the text says to click it again). < is typed by holding Shift and pressing the comma key on US
#   and many other layouts; a fork whose keyboards put it elsewhere says where.
# Pictures: wordless drawings (media/shared/videospeed/); the video and the keyboard are lesson 188's (howtovideo).
# Next door: 188 (step by step), 136 (subtitles).
id: 361-video-speed
status: published
unverified: "Nobody has seen the iPhone app's words, and the phone's speed panel is drawn from a description, not from a real screen"
order: 630
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "60a74622a386", practice: "ab3439446000"}
title: The person in the video works too fast? Slow the video down
summary: A video shows a job faster than your hands can follow? On YouTube you can slow it down; the moves get calm, and you can still follow the words.
minutes: 3
recipe: how-to
level: everyday
teaches: [video-speed]
uses: [howto-video]
skills: {video-speed: Slow down a video}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - On a phone, press the video once, then the gear and **Playback speed**.
  - Press minus until it says 0.75; the video plays slower.
  - On a computer, click the video. Hold down Shift and press the < key.
  - Back to normal speed? Choose 1.0, or hold down Shift and press >.
steps:
  - title: What helps you keep up?
    kind: read
    text: In the video, the repairer takes a part off and puts it back in a few seconds. You can't keep up. What do you do?
    compare:
      - text: Go back every few seconds
        why: That works, but the move is still too fast; you'll watch it several times.
        good: false
      - text: Slow the video down
        why: Good. You see the same move calmly, from start to finish.
        good: true
  - title: Open the speed
    kind: do
    only: [android, iphone]
    away: true
    text: Press the video once, then the gear (1). In the list that opens, press **Playback speed** (2).
    image:
      src: media/shared/videospeed/phone-menu.svg
      alt: 'Two phones with a YouTube video. 1: on the left, the gear at the top right of the video is ringed. 2: on the right, in the list that opened at the bottom, the row with a speedometer sign is ringed.'
      marked: [Playback speed]
    tip: No gear? The buttons hide after a few seconds; press the video once again.
  - title: Slow it down
    kind: do
    only: [android, iphone]
    away: true
    text: Press minus (1) until the top says 0.75. The video plays slower, and you can still follow the words.
    image:
      src: media/shared/videospeed/phone-slider.svg
      alt: 'A phone with a video, the speed panel at the bottom, enlarged on the right. At the top, the current speed; below, a bar between minus and plus; at the bottom, five choices. 1: the minus is ringed.'
    tip: Normal speed is 1.0. Press 1.0 at the bottom of the panel to go back to it.
  - title: Slow it down with the keyboard
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Click the video; it pauses. Hold down Shift (1) and press < (2). Click the video again; it plays slower.
    image:
      src: media/shared/videospeed/computer-key.svg
      alt: 'A keyboard and a browser (youtube.com) with a video, a speedometer sign at its top. 1: the left Shift key with an arrow is ringed. 2: the key with < and a comma is ringed.'
    tip: Too slow now? Hold down Shift and press >; the video speeds up.
  - title: Now your own video
    kind: do
    open: {url: https://www.youtube.com, name: YouTube}
    text: Open YouTube and the video you'll work from.
    there: There or in the app, find the video (1), open it (2) and slow it down to 0.75.
    image:
      src: media/shared/howtovideo/search.svg
      alt: 'YouTube on a phone and in a browser (youtube.com). 1: on the phone the magnifying glass at the top is circled, on the computer the search box. 2: the first video is circled on both.'
    tip: A window about cookies? Press **Reject all**. On a phone, the video opened in the YouTube app? That's fine; the speed changes the same way.
---
Slowing down helps with fast speech too, for example when you're learning a language. To pause a video and go back 10 seconds, see [“Follow a how-to video step by step”](lesson:188-how-to-video).
