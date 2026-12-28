---
# Device lesson: send a YouTube video from the phone to the TV. Not learner text.
# Translated from the Lithuanian lesson. Why: a concert, a recipe or a match is better on the big screen; people look
#   for a cable or show the whole phone screen, and then everyone sees their messages. When the phone sends the video,
#   the TV plays it by itself and the phone stays free.
# Facts (read 2026-12-28):
# - YouTube Help (https://support.google.com/youtube/answer/7640706, Android and iOS tabs): the phone and the TV on the
#   same Wi-Fi; open YouTube on the TV; on the phone open a video and press Cast in the player; pick the TV or streaming
#   device; Android 17 and newer need the Nearby devices permission, iOS 14 and newer Local Network (the app can ask by
#   itself); to stop: Cast, then This device (Android) or This phone (iPhone).
# - Chromecast Help (https://support.google.com/chromecast/answer/2995235): the same Wi-Fi; while the video plays, the
#   phone can do other tasks; the phone controls pausing and the scrollbar.
# - Screen mirroring shows the whole phone screen (lesson 212, Samsung Smart View), so the read step compares the two.
# Nobody has seen the app's words on a real phone in Lithuanian (unverified).
# Pictures: lesson 212's tv/cast-wifi.svg (with its alt) and new wordless drawings in media/shared/castvideo/ (the Cast
#   sign in the player; the list of TVs and the TV; the sign while casting and the phone's line in the list).
# Next door: 212 (photos on the TV), 242 (computer on the TV), 136 (subtitles), 37 (Wi-Fi).
id: 370-youtube-tv
status: published
unverified: "Nobody has seen the YouTube app's keys (Cast, This device, This phone) on a real phone in Lithuanian; the words come from YouTube Help"
order: 639
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "bc7586a26dee", practice: "334fef839b7a"}
title: Found a video on your phone? Play it on the TV
summary: Send a concert, a recipe or a match from the YouTube app to the TV. Your phone becomes the remote.
minutes: 3
recipe: how-to
level: everyday
teaches: [cast-video]
uses: [connect-wifi]
skills: {cast-video: Send a YouTube video to the TV}
platforms: [android, iphone]
short:
  - The phone and the TV must be on the same Wi-Fi network. Open YouTube on the TV.
  - On the phone, in the YouTube app, open the video and press the Cast sign at its top.
  - Pick your TV in the list; the video starts on it.
  - When you're done, press the Cast sign, then **This device** (on an iPhone, **This phone**).
steps:
  - title: Which way is easier?
    kind: read
    text: There are two ways to show a video on the TV. Which is easier?
    compare:
      - text: Send the video from the YouTube app
        why: Easier. The TV shows only the video, and meanwhile you can use the phone as usual.
        good: true
      - text: Show the whole phone screen on the TV
        why: Everyone sees your messages too. When the phone's screen goes dark, the picture may go too.
        good: false
  - title: Connect the phone to the same Wi-Fi
    kind: do
    away: true
    text: Turn on the TV and open YouTube on it. Connect the phone to the same Wi-Fi as the TV. You'll find the network's name in the TV's settings (1); pick the same network on the phone (2).
    image:
      src: media/shared/tv/cast-wifi.svg
      alt: "A TV and a phone. 1: in the TV's settings, the Wi-Fi line with a house sign is outlined. 2: in the phone's list of networks, the line with the same house sign is outlined."
    tip: No YouTube on the TV? Then you'll need a streaming box, such as a Chromecast.
  - title: Press the Cast sign
    kind: do
    away: true
    text: On the phone, open the YouTube app and the video you want. At the top of the video, press the Cast sign (1).
    image:
      src: media/shared/castvideo/button.svg
      alt: 'A phone with a video of mountains and a lake open. 1: at the top of the video, next to the gear, the sign of a screen with waves is outlined.'
      marked: [Cast sign]
    tip: Can't see the sign? Press the video once, and the buttons appear.
  - title: Pick your TV
    kind: do
    away: true
    text: In the list, press your TV's name (1). The video starts on the TV (2), and the phone becomes the remote.
    image:
      src: media/shared/castvideo/choose.svg
      alt: '1: in the list that came up at the bottom of the phone, the first line, with a TV sign, is outlined. 2: on the right, a TV showing the same mountains is outlined.'
    tip: The phone asks whether to allow finding devices? Press “Allow”. Your TV isn't in the list? Check that it's on and connected to the same Wi-Fi.
  - title: Stop sending
    kind: do
    only: [android]
    away: true
    text: Done? Press the Cast sign (1), then **This device** (2). The video comes back to the phone.
    image:
      src: media/shared/castvideo/stop-android.svg
      alt: 'Two Android phones. 1: on the left one, at the top of the video, a blue sign of a screen with waves is outlined. 2: on the right one, in the list at the bottom, the line with a phone sign is outlined.'
      marked: [Cast sign, This device]
  - title: Stop sending
    kind: do
    only: [iphone]
    away: true
    text: Done? Press the Cast sign (1), then **This phone** (2). The video comes back to the phone.
    image:
      src: media/shared/castvideo/stop-iphone.svg
      alt: 'Two iPhones. 1: on the left one, at the top of the video, a blue sign of a screen with waves is outlined. 2: on the right one, in the list at the bottom, the line with a phone sign is outlined.'
      marked: [Cast sign, This phone]
---
To show photos on the TV, see the lesson [“Show your phone's photos on the TV”](lesson:212-photos-on-tv). Can't make out the speech in a video? The lesson [“Turn on subtitles on a video”](lesson:136-video-subtitles) shows how to turn subtitles on.
