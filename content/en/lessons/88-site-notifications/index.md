---
# Safety lesson: stop a website's notifications (fake "virus" alerts and ads). Not learner text.
# Why: a site asks "Allow notifications?", someone presses Allow, and the phone or computer starts showing
# "Your phone is infected" and ads. No app to install: blocking that site is enough.
# Facts (2026-12-25):
# - Computer (Chrome Help "Use notifications to get alerts", https://support.google.com/chrome/answer/3220216):
#   More › Settings › Privacy and security › Site settings › Notifications; sections "Allowed to send
#   notifications" and "Not allowed to send notifications"; Block; "Use quieter messaging". Each site in the
#   list has a three-dot menu (Block, Edit, Remove): the same words are in the pop-ups part of that page; nobody
#   read them in the notifications list on a real screen.
# - Chrome on Android: three dots › Settings › Site settings › Notifications; a switch beside each site, a
#   switched-off site moves to Blocked (digitalcitizen.life, updated 2025-10-08; Google's Android tab lists no steps).
#   The words Settings, Site settings and Notifications are in Chromium's Android strings (read 2026-12-25).
# - iPhone: only a site added to the Home Screen can send notifications (iOS 16.4 and later); turn them off
#   like an app's (Settings › Notifications).
# A fork: take the words from your language's Chrome Help page (add ?hl=<code>).
# Pictures: drawings without words, shared by every language (media/shared/sitenotify/): a phone full of fake
# alerts and a crossed-out bell; Chrome's menu and settings on a phone; the list of sites with switches; Chrome's
# settings on a computer; the list of sites with a three-dot menu.
id: 88-site-notifications
status: published
translatedFrom: {lang: lt, source: "b85b7257dd07", practice: "763b0eb8dc70"}
order: 320
group: safe
reviewed: 2026-12-25
unverified: "The Android words come from Chromium's strings and the switches in the list from a review; the computer's Block menu from the pop-ups help; nobody checked them on a real screen"
title: Stop a website's notifications
summary: Pop-up “virus” alerts and ads? A website you once pressed “Allow” for is sending them. Block it.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [site-notifications]
skills: {site-notifications: Stop a website's notifications}
platforms: [android, windows, mac, chromebook]
short:
  - Fake “virus” alerts often come from a website you once allowed to send notifications.
  - On an Android phone, in Chrome open “Settings” › “Site settings” › “Notifications” and switch that site off.
  - On a computer, in Chrome open “Settings” › “Privacy and security” › “Site settings” › “Notifications” and choose “Block” beside the site.
  - A site asks to send notifications? Don't press “Allow”.
steps:
  - title: Where the “viruses” come from
    kind: read
    text: Once you press “Allow”, a site can send ads and fake warnings. It isn't a virus, just a site's notifications, so there's nothing to install. The site's address is in the notification itself.
    example:
      got:
        from: Chrome
        text: '**cheap-prize.example** · Your device is infected! **Press here** to clean it.'
    tip: Don't press such a notification. It leads to an ad or a scam.
  - title: Open the site settings
    kind: do
    only: [android]
    away: true
    text: Open Chrome. At the top right, press the three dots (1), then **Settings** (2). Further down, press **Site settings** (3), then **Notifications**.
    image:
      src: media/shared/sitenotify/sitenotify-open-android.svg
      alt: 'Two phones. 1: the three dots at the top right, ringed. 2: in the menu, the line with a gear, ringed. 3: on the next screen, the third line, ringed.'
      marked: [three dots, Settings, Site settings]
      unmarked: {Notifications: later}
    tip: Is another browser sending them, such as Samsung Internet? Look for “Notifications” in its settings. The browser's name is in the notification itself.
  - title: Switch the site off
    kind: do
    only: [android]
    away: true
    text: The list shows the sites you allowed to send notifications. Beside the site whose address was in the notification, turn off the switch (1). Don't remember the address? Switch off every site you don't know.
    image:
      src: media/shared/sitenotify/sitenotify-off-android.svg
      alt: 'A phone with a list of sites. 1: the first site''s switch, on and green, ringed.'
      marked: [switch]
    tip: No switch? Press the site and turn notifications off on its page. Don't want sites to ask at all? Turn off the switch at the top.
  - title: Open the site settings
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: In Chrome, at the top right, press the three dots (1), then **Settings** (2). On the left, press **Privacy and security** (3), on the right **Site settings** (4). Further down, press **Notifications**.
    image:
      src: media/shared/sitenotify/sitenotify-open-computer.svg
      alt: 'A browser window. 1: the three dots at the top right. 2: the line with a gear in their menu. 3: on the left, the line with a shield sign. 4: on the right, the last line with an arrow ›.'
      marked: [three dots, Settings, Privacy and security, Site settings]
      unmarked: {Notifications: later}
    tip: Another browser, such as Edge or Safari? Look for “Notifications” in its settings.
  - title: Block the site
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Under “Allowed to send notifications”, find the site whose address was in the notification. Beside it, press the three dots (1), then **Block** (2). Don't remember the address? Block every site you don't know.
    image:
      src: media/shared/sitenotify/sitenotify-block-computer.svg
      alt: 'A browser window with a list of sites. 1: the three dots beside the second site, ringed. 2: the first line of their menu, ringed.'
      marked: [three dots, Block]
---
A site asks again to send notifications? Don't press “Allow”, and no such notifications will come. On an iPhone, a website can't send notifications unless you have added it to the Home Screen. Then turn them off like an app's: “Settings” › “Notifications”.
