---
# Device lesson: stop WhatsApp downloading every video by itself and filling the phone. Not learner text.
# Why: family and work groups send many videos; they download by themselves and eat space and mobile data. Lesson 33
# (free up space) treats the result, this one the cause. Lessons 146 (mute a group) and 166 are next door.
# Sources (read 2026-12-26): WhatsApp, Settings › Storage and data › Media auto-download: "When using mobile data",
# "When connected on Wi-Fi", "When roaming", each with Photos, Audio, Videos, Documents (Android); iPhone, Photos, Audio,
# Videos, Documents, each Never, Wi-Fi, Wi-Fi and Cellular (https://faq.whatsapp.com/366146522333492, the page didn't
# load; a search summary). iPhone settings since 2026: the profile photo at the bottom right
# (https://www.macrumors.com/2026/03/18/whatsapp-gets-new-profile-tab/).
# Pictures: drawings without words (media/shared/chat/wadl-*.svg).
id: 170-whatsapp-autodownload
status: published
translatedFrom: {lang: lt, source: "2fc5e472b0d1", practice: "08f415b804bc"}
order: 410
group: device
reviewed: 2026-12-26
unverified: "The steps come from a summary of WhatsApp's help; nobody checked them on a real phone"
title: Stop WhatsApp filling your phone with videos
summary: Groups send videos, and the phone is full? Let them download only when you press them.
minutes: 3
recipe: how-to
level: everyday
teaches: [media-autodownload]
skills: {media-autodownload: Turn off WhatsApp's automatic video download}
platforms: [android, iphone]
short:
  - In WhatsApp’s settings, press the line with arrows up and down.
  - Android, untick videos in the three lines.
  - iPhone, set videos to “Never”.
  - A video you want downloads when you press it in the chat.
steps:
  - title: Open the settings
    kind: do
    away: true
    only: [android]
    text: Open WhatsApp. At the top right, press the three dots (1), then the last line, the settings (2).
    image:
      src: media/shared/chat/wadl-android-menu.svg
      alt: 'Two phones. 1, at the top right of the chat list, the three dots are outlined. 2, in the menu, the last line is outlined.'
  - title: Open the settings
    kind: do
    away: true
    only: [iphone]
    text: Open WhatsApp. At the bottom right, press your photo (1).
    image:
      src: media/shared/chat/wadl-iphone-you.svg
      alt: 'A phone with the chat list. 1, at the right of the bottom bar, a round photo with a person sign is outlined.'
    tip: A gear there instead? Press it; it’s the same.
  - title: Find the downloads
    kind: do
    away: true
    text: Press the line with arrows up and down, storage and data (1). Lower down are the auto-download lines (2).
    image:
      src: media/shared/chat/wadl-open.svg
      alt: 'Two phones. 1, in the settings, the line with arrows up and down is outlined. 2, on the next screen, three lines under a green heading are outlined.'
  - title: Turn videos off
    kind: do
    away: true
    only: [android]
    text: Press the second line, with “Wi-Fi” (1). Untick the third line, by the film sign, videos (2), and press **OK** (3). A tick there in the other lines? Untick it too.
    image:
      src: media/shared/chat/wadl-android.svg
      alt: 'Two phones. 1, in a list, the second of three lines is outlined. 2, in a window, the third line, with a film sign and no tick, is outlined. 3, at the bottom, the green word on the right is outlined.'
      marked: [OK]
    tip: Phone full of photos too? Untick the picture sign as well.
  - title: Turn videos off
    kind: do
    away: true
    only: [iphone]
    text: Press the third line, with a film sign, videos (1). Choose the first line, **Never** (2).
    image:
      src: media/shared/chat/wadl-iphone.svg
      alt: 'Two phones. 1, in the list, the third line, with a film sign, is outlined. 2, in the next list, the first line with a tick is outlined.'
      marked: [Never]
    tip: Phone full of photos too? Do the same in the line with a picture sign.
---
In the chat, a video now shows with a down arrow. Want to watch it? Press it, and only that one downloads.
