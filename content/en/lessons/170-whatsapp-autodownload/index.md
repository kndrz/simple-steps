---
# Device lesson: stop WhatsApp downloading every video by itself and filling the phone. Not learner text.
# Why: family and work groups send many videos; they download by themselves and eat space and mobile data. Lesson 33
# (free up space) treats the result, this one the cause. Lessons 146 (mute a group) and 166 are next door.
# Sources (read 2026-12-26): WhatsApp, Settings › Storage and data › Media auto-download: "When using mobile data",
# "When connected on Wi-Fi", "When roaming", each with Photos, Audio, Videos, Documents (Android); iPhone, four lines
# Photos, Audio, Videos, Documents, each Never, Wi-Fi, Wi-Fi and Cellular (https://faq.whatsapp.com/366146522333492, the
# page didn't open from here; a search summary; SamMobile, October 2026, and MacRumors confirm the path). No source
# mentions signs by these lines, so the steps name the words.
# Storage and data › Manage storage › Larger than 5 MB deletes big files (https://faq.whatsapp.com/5503646096388294,
# https://www.macrumors.com/how-to/review-delete-whatsapp-media/). Turning the download off deletes nothing already
# downloaded. iPhone: Settings › Chats › Save to Photos (on at first) copies every downloaded photo and video to Photos
# (https://www.macrumors.com/how-to/stop-whatsapp-saving-images-iphone-photos-app/).
# iPhone settings since 2026: the profile photo at the bottom right, rolled out gradually, so many phones still show the
# Settings gear (https://www.macrumors.com/2026/03/18/whatsapp-gets-new-profile-tab/).
# Pictures: drawings without words (media/shared/chat/wadl-*.svg).
id: 170-whatsapp-autodownload
status: published
translatedFrom: {lang: lt, source: "d6c3db9d328b", practice: "36ce40b99a09"}
order: 410
group: device
reviewed: 2026-12-26
unverified: "The steps come from a summary of WhatsApp's help; nobody checked them on a real phone"
title: Stop WhatsApp filling your phone with videos
summary: Groups send lots of videos? Let the phone download only the ones you press.
minutes: 3
recipe: how-to
level: everyday
teaches: [media-autodownload]
skills: {media-autodownload: Turn off WhatsApp's automatic video download}
platforms: [android, iphone]
short:
  - In WhatsApp’s settings, press **Storage and data**.
  - Android, untick **Videos** in the three lines.
  - iPhone, press **Videos** and choose **Never**.
  - A video you want downloads when you press it in the chat.
steps:
  - title: Open the settings
    kind: do
    away: true
    only: [android]
    text: Open WhatsApp. At the top right, press the three dots (1), then the last line, **Settings** (2).
    image:
      src: media/shared/chat/wadl-android-menu.svg
      alt: 'Two phones. 1, at the top right of the chat list, the three dots are outlined. 2, in the menu, the last line is outlined.'
      marked: [Settings]
  - title: Open the settings
    kind: do
    away: true
    only: [iphone]
    text: Open WhatsApp. At the bottom right, press your photo or the gear, **Settings** (1).
    image:
      src: media/shared/chat/wadl-iphone-you.svg
      alt: 'A phone with the chat list. 1, at the right of the bottom bar, a round photo with a person sign is outlined.'
      marked: [Settings]
  - title: Find the downloads
    kind: do
    away: true
    only: [android]
    text: Press **Storage and data** (1). Lower down are the three auto-download lines (2).
    image:
      src: media/shared/chat/wadl-open.svg
      alt: 'Two phones. 1, in the settings, the fourth line is outlined. 2, on the next screen, three lines under a green heading are outlined.'
      marked: [Storage and data]
  - title: Find the downloads
    kind: do
    away: true
    only: [iphone]
    text: Press **Storage and data**, the line with arrows up and down (1). Lower down are the four auto-download lines (2).
    image:
      src: media/shared/chat/wadl-open-iphone.svg
      alt: 'Two phones. 1, in the settings, the line with arrows up and down is outlined. 2, on the next screen, four lines under a grey heading are outlined.'
      marked: [Storage and data]
  - title: Turn videos off
    kind: do
    away: true
    only: [android]
    text: Press the second line, with “Wi-Fi” (1). Untick **Videos**, the third line (2), and press **OK** (3). A tick there in the other lines? Untick it too.
    image:
      src: media/shared/chat/wadl-android.svg
      alt: 'Two phones. 1, in a list, the second of three lines is outlined. 2, in a window of four lines, the third, with no tick, is outlined. 3, at the bottom, the green word on the right is outlined.'
      marked: [Videos, OK]
    tip: Too many photos as well? Untick “Photos” too.
  - title: Turn videos off
    kind: do
    away: true
    only: [iphone]
    text: Press **Videos**, the third line (1). Choose the first line, **Never** (2).
    image:
      src: media/shared/chat/wadl-iphone.svg
      alt: 'Two phones. 1, in a list of four lines, the third is outlined. 2, in the next list, the first line with a tick is outlined.'
      marked: [Videos, Never]
    tip: Too many photos as well? Do the same in the “Photos” line. Also, in the “Chats” settings, turn off “Save to Photos”, so videos aren’t copied to Photos as well.
---
In the chat, a video now shows with a down arrow. Want to watch it? Press it, and only that one downloads.

What has already downloaded stays on the phone. Phone already full? **Storage and data** › **Manage storage** › **Larger than 5 MB**, and delete the big videos there. More in [Free up space](lesson:33-free-space).
