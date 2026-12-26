---
# Everyday lesson: an icon for a site you use often, on the phone's Home screen. Not learner text.
# Facts checked 2026-12-25:
# - iPhone (iOS 27, Safari, read 2026-12-26): "Tap [the Page Menu button], then tap Share" (with the Bottom or Top tabs
#   layout: "tap [the Share button]"), "Scroll down the list of options, then tap Add to Home Screen", "Tap Add"
#   (https://support.apple.com/guide/iphone/iph42ab2f3a7/27/ios/27). The bar, left to right: Back, Page menu, search
#   field, Reload, More. iOS 26 said "Tap the More button, then tap Share"
#   (https://support.apple.com/guide/iphone/iph42ab2f3a7/26/ios/26): that is step 3's tip.
# - Android (Chrome): the three dots at the top right › "Add to Home screen" › sometimes "Create shortcut" or
#   "Install" › "Add". Google's Chrome help (https://support.google.com/chrome/answer/9658361, read 2026-12-25) says
#   More › "Install and create shortcut" › "Install": that is step 2's tip. The other words come from how-to pages of other sites, not from a Google source or a real
#   screen: hence unverified.
# - iOS 26: the Add screen has an "Open as Web App" switch, on by default; the icon then opens without the Safari bar,
#   with its own storage (WebKit bug 181849).
# - Samsung Internet: three lines at the bottom right › "Add page to" › "Home screen" (Tom's Guide).
# - The practice is this site itself (away: none in steps 2 and 3). The site's manifest has no start_url, so the icon
#   opens the page it was made on. Step 4 holds either way: "this website opens", and "Lessons" leads back.
# Pictures: wordless drawings shared by every language (media/shared/homescreen/*.svg).
id: 52-home-screen
status: published
translatedFrom: {lang: lt, source: "1432de6a48ff", practice: "ad79173899fc"}
unverified: the Android menu words come from how-to pages, not from a real screen
order: 277
group: device
reviewed: 2026-12-25
title: A website on your Home screen
summary: Open the same website again and again? Add its icon to the Home screen and open it with one press.
minutes: 3
recipe: how-to
level: everyday
teaches: [home-screen-shortcut]
skills: {home-screen-shortcut: Add a website's icon to the Home screen}
platforms: [android, iphone]
short:
  - Open the website you use often.
  - On an Android phone, press the three dots at the top, then **Add to Home screen** and **Add**.
  - On an iPhone, press the small sign left of the address, **Share**, then **Add to Home Screen** and **Add**.
  - Open the website by pressing its icon on the Home screen.
steps:
  - title: Why it helps
    kind: read
    text: Open a website you use often with one press on its icon (1), like an app. You will try it with this website. Reading on a computer? Open this lesson on your phone.
    image:
      src: media/shared/homescreen/home-icon-phone.svg
      alt: 'A phone Home screen with app icons. 1: a new icon at the bottom, circled. On the right it is shown bigger.'
  - title: Open the menu
    kind: do
    only: [android]
    away: none
    text: On this page, press the three dots at the top right (1), then **Add to Home screen** (2).
    image:
      src: media/shared/homescreen/menu-android.svg
      alt: 'An Android phone with a website and a menu open. Shown bigger on the right: 1, the three dots at the top right, circled; 2, in the menu, the line with a phone and a plus, circled.'
      marked: [Add to Home screen]
    tip: No such line? Press “Install and create shortcut”, then “Install”. No three dots at the top, but three lines at the bottom right? Press them, then “Add page to” and “Home screen”.
  - title: Open the menu
    kind: do
    only: [iphone]
    away: none
    text: At the bottom of Safari, press the small sign left of the address (1), then **Share** (2).
    image:
      src: media/shared/homescreen/share-iphone.svg
      alt: 'Two iPhones with a website. 1: at the bottom, left of the address, a small sign, enlarged above it and circled. 2: in the menu that opened, the line with a square and an arrow up, circled.'
      marked: [Share]
    tip: 'No “Share” in that menu? Press the three dots right of the address, then “Share”. See a square with an arrow up? That is the Share button (on an iPad, at the top right).'
  - title: Add the icon
    kind: do
    only: [android]
    away: none
    text: If the phone asks, choose “Create shortcut”. Then press **Add** (1), and “Add” again if the phone asks once more.
    image:
      src: media/shared/homescreen/add-android.svg
      alt: 'A box on an Android phone with the website’s icon and name. 1: the key at the bottom right, circled. On the right it is shown bigger.'
      marked: [Add]
    tip: Name too long? Type a shorter one before you press “Add”.
  - title: Add the icon
    kind: do
    only: [iphone]
    away: none
    text: Scroll down and press **Add to Home Screen** (1). See an “Open as Web App” switch? Turn it off. Then press **Add** (2) at the top right.
    image:
      src: media/shared/homescreen/add-iphone.svg
      alt: 'Two iPhones. 1: in the share list, the line with a square and a plus, circled. 2: in the next screen, the key at the top right, circled.'
      marked: [Add to Home Screen, Add]
    tip: No such line? At the bottom of the list, press “Edit Actions” and add it. Switch turned off? The icon then opens in Safari, with your progress.
  - title: Open it from the icon
    kind: do
    away: true
    text: |
      Go back to the Home screen and find the new icon with the website’s name (1).

      Press it: this website opens. Did it open? It worked.

      To come back to this lesson, press “Lessons” at the top and scroll to “A website on your Home screen”.
    image:
      src: media/shared/homescreen/home-icon-phone.svg
      alt: 'A phone Home screen with app icons. 1: a new icon at the bottom, circled. On the right it is shown bigger.'
    tip: 'Cannot find the icon? Swipe the Home screen to the left, to the last page.'
  - title: Now your own website
    kind: do
    only: [android]
    away: true
    text: 'Open a website you use often, for example the one to book a doctor. Do the same: the three dots (1), then **Add to Home screen** (2).'
    image:
      src: media/shared/homescreen/menu-android.svg
      alt: 'An Android phone with a website and a menu open. Shown bigger on the right: 1, the three dots at the top right, circled; 2, in the menu, the line with a phone and a plus, circled.'
      marked: [Add to Home screen]
    warning: Never make an icon for your bank from a link in a message. For the bank, use its app.
  - title: Now your own website
    kind: do
    only: [iphone]
    away: true
    text: 'Open a website you use often, for example the one to book a doctor. Do the same: the small sign left of the address (1), **Share** (2), then **Add to Home Screen**.'
    image:
      src: media/shared/homescreen/share-iphone.svg
      alt: 'Two iPhones with a website. 1: at the bottom, left of the address, a small sign, enlarged above it and circled. 2: in the menu that opened, the line with a square and an arrow up, circled.'
      marked: [Share]
      unmarked: {Add to Home Screen: later}
    warning: Never make an icon for your bank from a link in a message. For the bank, use its app.
---
The icon is only a link. Don't need it any more? Hold your finger on it and remove it. The website stays as it is.
