---
# Safety lesson: a stranger added you to a WhatsApp group – leave, report it and let only your contacts add you.
#   Not learner text.
# This is the general version every fork starts from: it names no country and no currency.
# Why: investment and "easy job" scammers add people to groups where members boast about their profits and an
#   "adviser" asks you to write privately. Next door: 260 (task scam), 30 (fake ads), 146 (mute a group).
# Facts (read 2026-12-27):
# - When someone who isn't in your contacts adds you to a new group, WhatsApp shows a safety overview with facts about
#   the group and tips; you can leave without opening the chat; notifications stay muted until you say you'll stay
#   (Meta, 2025-08-05, https://about.fb.com/news/2025/08/new-whatsapp-tools-tips-beat-messaging-scams/).
# - Who can add you: Settings › Privacy › Groups – Everyone, My contacts, My contacts except…; on Android, Settings is
#   under the three dots at the top right; in the group info: Report group and Exit group (Bitdefender, 2024-09-10,
#   updated 2026-07-24).
# - Someone who can't add you can only send a private invite in a chat; you have three days to accept it (WhatsApp
#   blog, https://blog.whatsapp.com/new-privacy-settings-for-groups).
# - Leaving: Exit group or Exit and delete for me; only the admins learn that you left (bestforandroid.com, 2026).
# - faq.whatsapp.com can't be reached from here. The way to the settings is as in lesson 259; from 2026 the iPhone
#   settings are slowly moving to your profile photo at the bottom right.
# Pictures: wordless drawings (media/shared/group/).
id: 276-group-stranger
status: published
unverified: "The steps come from the WhatsApp blog and articles in English; nobody has checked the in-app words on a real phone"
translatedFrom: {lang: lt, source: "12d4e6a4f648", practice: "a8dce6ba23be"}
order: 545
group: safe
reviewed: 2026-12-27
title: A stranger added you to a group? Leave, and stop it happening again
summary: Scammers add people to WhatsApp groups that offer “investments” or “easy work”. Leave such a group and let only your contacts add you.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [group-privacy]
skills: {group-privacy: Leave a stranger's group and choose who can add you}
uses: [spot-scam]
platforms: [android, iphone]
short:
  - A stranger added you to a WhatsApp group? Don't write anything and don't press any links.
  - Press the group's name at the top, scroll down and choose **Exit group**.
  - It offers earnings or investments? Before you leave, press **Report group**.
  - In Settings, press **Privacy**, then **Groups**, and choose **My contacts**.
steps:
  - title: A group you never asked to join
    kind: read
    text: You've been added to a group you know nothing about. Members boast about their profits, and the admin urges you to message an “adviser”. Many investment and job scams start like this.
    example:
      got:
        from: VIP Investors Club
        text: Welcome! Every day we share tips, **profits of up to 30% a week**. **Message our adviser** – she'll help you start. **Only a few places left!**
  - title: Leave the group
    kind: do
    away: true
    text: Open the group and press its name at the top (1). Scroll down, press the red **Exit group** (2) and confirm.
    image:
      src: media/shared/group/exit.svg
      alt: 'Two phones. 1 – at the top of the group chat, the group name is ringed. 2 – at the bottom of the group info, a red row with an exit sign is ringed.'
      marked: [Exit group]
    tip: The group offers earnings or investments? First press **Report group** – then WhatsApp can shut it down.
  - title: Open the privacy settings
    kind: do
    only: [android]
    away: true
    text: In the chat list, press the three dots at the top right (1), then **Settings** (2) and **Privacy** (3).
    image:
      src: media/shared/group/settings-android.svg
      alt: 'Two phones. 1 – the three dots at the top right of the chat list are ringed. 2 – the last row of the menu is ringed. 3 – in the settings, the row with a lock sign is ringed.'
      marked: [Settings, Privacy]
  - title: Open the privacy settings
    kind: do
    only: [iphone]
    away: true
    text: At the bottom right, press your photo or the gear (1), then **Privacy** (2).
    image:
      src: media/shared/group/settings-iphone.svg
      alt: 'Two phones. 1 – the round photo at the right of the bottom bar is ringed. 2 – in the settings, the row with a grey lock sign is ringed.'
      marked: [Privacy]
  - title: Let only your contacts add you
    kind: do
    away: true
    text: Scroll down and press **Groups** (1). Choose **My contacts** (2) – strangers can no longer add you to groups.
    image:
      src: media/shared/group/groups.svg
      alt: 'Two phones. 1 – the fifth row of the privacy list is ringed. 2 – on the next screen, the second of three choices is ringed; it is selected.'
      marked: [Groups, My contacts]
    tip: A stranger can then only invite you. The invite comes as a private message, and you decide whether to join. It lasts three days.
---
In newer versions of WhatsApp, a group like this starts out muted, and you're shown an overview of it. You can leave without even opening the chat. Only the group's admins learn that you left.
