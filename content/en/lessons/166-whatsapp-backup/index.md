---
# Device lesson: back up WhatsApp chats, so a broken phone doesn't lose them. Not learner text.
# Why: years of family photos and messages live only in WhatsApp; lesson 63 (new phone) mentions it only in a tip.
# Lessons 36 (photo backup) and 63 are next door.
# Sources (read 2026-12-26): Android, ⋮ › Settings › Chats › Chat backup › Back up; frequency "Daily"; the copy goes to
# the Google account, connect to Wi-Fi first (https://whatsapp.com/faq/en/android/28000019). iPhone, Settings, since 2026 the profile photo tab (https://www.macrumors.com/2026/03/18/whatsapp-gets-new-profile-tab/) (bottom
# right) › Chats › Chat Backup › Back Up Now, Auto Backup; the copy goes to iCloud (search summary), iCloud Drive on, "Include Videos" off.
# Restore: same number and same Google account / Apple ID; an encrypted copy asks for its password or 64-digit key
# (https://faq.whatsapp.com/1144861179456352, https://faq.whatsapp.com/639067727894647/?cms_platform=android).
# Pictures: drawings without words (media/shared/chat/wa-*.svg).
id: 166-whatsapp-backup
status: published
translatedFrom: {lang: lt, source: "520ae71620fa", practice: "fa3a46b9dd67"}
order: 406
group: device
reviewed: 2026-12-26
unverified: "The steps come from WhatsApp's help page; nobody checked them on a real phone"
title: Keep your WhatsApp chats if the phone breaks
summary: The phone smashed, and all your chats and photos with it? Not if WhatsApp makes a copy every night.
minutes: 3
recipe: how-to
level: everyday
teaches: [chat-backup]
skills: {chat-backup: Back up WhatsApp chats}
platforms: [android, iphone]
short:
  - Connect to Wi-Fi and open WhatsApp’s settings.
  - “Chats”, then “Chat backup”.
  - Press the green button and set how often to “Daily”.
  - On a new phone, use the same Google account or Apple ID and number. WhatsApp offers to restore everything.
steps:
  - title: Open the settings
    kind: do
    away: true
    only: [android]
    text: Connect to Wi-Fi and open WhatsApp. At the top right, press the three dots (1), then the last line, the settings (2).
    image:
      src: media/shared/chat/wa-android-menu.svg
      alt: 'Two phones. 1, at the top right of the chat list, the three dots are outlined. 2, in the menu, the last line is outlined.'
  - title: Open the settings
    kind: do
    away: true
    only: [iphone]
    text: Connect to Wi-Fi and open WhatsApp. At the bottom right, press your photo or the gear (1).
    image:
      src: media/shared/chat/wa-iphone-settings.svg
      alt: 'A phone with the chat list. 1, at the right of the bottom bar, a round photo with a person sign is outlined.'
  - title: Find the backup
    kind: do
    away: true
    text: Press the line with a message sign, **Chats** (1). Lower down, press **Chat backup** (2), the line with a cloud.
    image:
      src: media/shared/chat/wa-backup-open.svg
      alt: 'Two phones. 1, in the settings, the line with a message sign is outlined. 2, in the next list, the line with a cloud is outlined.'
      marked: [Chats, Chat backup]
  - title: Make a copy
    kind: do
    away: true
    text: Press the green button (1) and wait. Asked for a Google account? Choose your own (an iPhone copies to iCloud). Then, in the line for how often, choose **Daily** (2); the copy then makes itself.
    image:
      src: media/shared/chat/wa-backup-now.svg
      alt: 'Two phones. 1, the green button under the cloud is outlined. 2, in the window with the choices, the “Daily” line is outlined.'
      marked: [Daily]
    tip: Want videos kept too? Turn on the switch for videos; the copy gets bigger. The iPhone says it needs iCloud? Turn on iCloud Drive in the phone’s Settings. If you turn on the encrypted backup, write its password or 64-digit key on paper. Lose it, and nobody can open the copy. If space runs short, the phone says so.
---
The phone broke or you got a new one? On the new phone, sign in to the same Google account (on an iPhone, the same Apple ID). Then install WhatsApp, sign in with the same number and, when it offers, press **Restore**. If the copy is locked with a password, it asks for it.
