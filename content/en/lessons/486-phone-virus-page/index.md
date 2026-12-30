---
# Safety lesson: a page in the phone's browser says the phone has viruses and tells you to install something or
#   "clean" it: close that tab and press nothing on the page. Not learner text.
# Why: the phone twin of lesson 141 (computer). On phones these pages vibrate, count down and offer an app to
#   install. Closing the browser isn't enough: a phone browser opens the same tabs again, so the tab itself is
#   closed. Neighbours: 141 (on a computer), 471 (the real red browser warning), 88 (site notifications), 344 (Play
#   Protect), 90 (cancel a subscription), 110 (tabs on the phone).
# Facts (read 2026-12-28):
# - ESET Lithuania ("A warning that suddenly appears on the screen pushes you to act at once…"): phones get warnings
#   such as "Your phone has been 'hacked'!" and "167 viruses are attacking your system!"; some fake a vibration; they
#   offer "security" software to install; real protection software "will never ask you to install extra apps
#   through a browser ad".
# - Chrome Help 2765944: "Beware of warnings about viruses or infected devices", a sign of unwanted software.
# - Tabs, as in lesson 110 (Chrome Help 95589; Apple's iPhone guide iph489b9313f): Android, the square with a
#   number at the top, then the cross; iPhone, the two squares at the bottom right, then the cross; with the compact
#   bar, the three dots, then "All Tabs".
# Pictures: wordless drawings (media/shared/phonevirus/).
id: 486-phone-virus-page
status: published
translatedFrom: {lang: lt, source: "64eaffcaa3f9", practice: "b321b93eb537"}
order: 755
group: safe
reviewed: 2026-12-28
title: A page says your phone has a virus? Close the tab
summary: The phone buzzes, the page counts down and tells you to install something? It's a scam. Press nothing on the page; close that tab.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [phone-virus-page]
uses: [fake-virus-page]
skills: {phone-virus-page: Spot a fake virus page on the phone and close the tab}
platforms: [android, iphone]
short:
  - A page says your phone has viruses and tells you to “clean” it or install something right now? It's a scam.
  - Real warnings never tell you to install anything or count down. Press nothing on the page.
  - Close that tab. Closing the browser alone isn't enough.
  - Already installed something or paid? Delete the app and call your bank.
steps:
  - title: What the scam looks like
    kind: read
    text: The page suddenly turns red, the phone buzzes, seconds count down. It says viruses were found, and a big button (1) offers to “clean” the phone or install an app. Real warnings never tell you to install anything.
    image:
      src: media/shared/phonevirus/seen.svg
      alt: 'Two phones, each browser showing a red page with a virus sign and a 0:59 clock. 1: the big green button at the bottom of the page is ringed.'
  - title: What do you do?
    kind: read
    text: The page threatens that the phone will break in a minute.
    compare:
      - text: Press the button and install what it offers
        why: You'll get a costly subscription or a harmful app. It may ask for your card details too.
        good: false
      - text: Close the browser
        why: Not enough. Open the browser again, and the same page is waiting.
        good: false
      - text: Close that tab
        why: That works. The page and the buzzing go with it.
        good: true
  - title: Find your tabs
    kind: do
    only: [android]
    away: browser
    text: At the top, press the square with a number (1). You'll see all your open pages; you'd close a page like that with its cross (2). Now press this lesson's page to come back here.
    image:
      src: media/shared/phonevirus/android-tabs.svg
      alt: 'Two phones. 1: on the first, the square with a number in the top bar is ringed. 2: the second shows two pages; the cross on the red one is ringed.'
    tip: Using another browser? Its tabs button may be at the bottom.
  - title: Find your tabs
    kind: do
    only: [iphone]
    away: browser
    text: At the bottom right, press the two squares (1). You'll see all your open pages; you'd close a page like that with its cross (2). Now press this lesson's page to come back here.
    image:
      src: media/shared/phonevirus/iphone-tabs.svg
      alt: 'Two phones. 1: on the first, the two squares at the right of the bottom bar are ringed. 2: the second shows two pages; the cross on the red one is ringed.'
    tip: Only the address bar at the bottom? Press the three dots, then **All Tabs**.
---
Already installed what the page offered? Delete that app, and check an Android phone with [Play Protect](lesson:344-play-protect). Subscribed? [Cancel the subscription](lesson:90-cancel-subscription). Typed in your card details? Call your bank on the number on your card.

Warnings keep popping up after you closed the page? They're the site's notifications: [turn them off](lesson:88-site-notifications). A red “Dangerous site” page is a real browser warning. It offers to go back, never to install anything ([lesson 471](lesson:471-unsafe-site)). On a computer it's the same trick: [lesson 141](lesson:141-fake-virus-page).
