---
# Life lesson: ask for your money back for an app or game bought by mistake. Not learner text.
# Translated from the Lithuanian lesson. Why: a child pressed Buy on the phone, or you made a mistake yourself; people
#   think the money is gone, or block their card, although the store has a short form for refunds.
# Facts (read 2026-12-28):
# - Google Play Help (https://support.google.com/googleplay/answer/15574897): play.google.com, the profile picture,
#   Payments & subscriptions, Budget & order history; next to the order, Report a problem; choose your situation, fill in
#   the form and mark that you want a refund; Submit; a decision within one to four days; several requests for the same
#   purchase don't speed it up; after 48 hours, write to the developer. The link opens the order history directly
#   (play.google.com/store/account/orderhistory).
# - Apple Support (https://support.apple.com/118223, 2026-10-01): sign in to reportaproblem.apple.com; I'd like to,
#   Request a refund; the reason, Next; choose the app, Submit; an update within 24 to 48 hours. The site's words are in
#   English.
# Nobody has seen the choices in the Google Play form in Lithuanian (unverified), so the step says "what happened".
# Pictures: new wordless drawings in media/shared/refund/ (three of Google Play, three of Apple's page).
# Next door: 90 (cancel a subscription), 325 (a child and YouTube), 34 (apps).
id: 374-app-refund
status: published
unverified: "Nobody has seen the choices in the Google Play form in Lithuanian"
order: 643
group: life
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "1de5feb9c6cc", practice: "ec0f4c5e657b"}
title: Bought an app by mistake? Ask for your money back
summary: A child pressed Buy, or you made a mistake yourself? Fill in the store's short form; you'll get an answer within a few days.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-refund]
skills: {app-refund: Ask for your money back for an app bought by mistake}
platforms: [android, iphone]
short:
  - On an Android phone, open your Google Play order history and press **Report a problem** next to the purchase.
  - On an iPhone, open [reportaproblem.apple.com](https://reportaproblem.apple.com), then **I'd like to** and **Request a refund**.
  - Choose what happened and send the form.
  - The sooner you ask, the better. There's no need to block your card.
steps:
  - title: What do you do?
    kind: read
    text: A child pressed Buy on the phone, and money was taken for a game. What do you do?
    compare:
      - text: Wait; maybe the money comes back by itself
        why: It won't. You have to ask for it.
        good: false
      - text: Call the bank and block the card
        why: No need; it isn't theft. The store's form is enough.
        good: false
      - text: Fill in the store's form at once
        why: Good. The sooner you ask, the better the chance of getting the money back.
        good: true
  - title: Find the purchase
    kind: do
    only: [android]
    open: {url: 'https://play.google.com/store/account/orderhistory', name: Google Play}
    text: |
      Your list of Google Play purchases opens.
    there: There, next to the purchase, press **Report a problem** (1).
    image:
      src: media/shared/refund/play-list.svg
      alt: 'A list of purchases on a phone: three lines with coloured app icons. 1: in the first line, the blue link is outlined.'
      marked: [Report a problem]
    tip: Asked to sign in? Use the same Google account as on your phone.
  - title: Choose what happened
    kind: do
    only: [android]
    away: true
    text: In the list, choose what happened (1), for example that you bought it by mistake.
    image:
      src: media/shared/refund/play-reason.svg
      alt: 'Four choices with circles on a phone. 1: the second one, marked with a blue dot, is outlined.'
  - title: Send the form
    kind: do
    only: [android]
    away: true
    text: Mark that you want your money back (1). Press **Submit** (2).
    image:
      src: media/shared/refund/play-submit.svg
      alt: 'A form with a text box on a phone. 1: a ticked box is outlined. 2: at the bottom right, the blue button is outlined.'
      marked: [Submit]
    tip: You usually get a decision within one to four days. There's no need to send the same form again.
  - title: Open Apple's page
    kind: do
    only: [iphone]
    open: {url: 'https://reportaproblem.apple.com', name: reportaproblem.apple.com}
    text: |
      Apple's page opens. Sign in to your Apple Account.
    there: There, press **I'd like to** (1), then **Request a refund** (2).
    image:
      src: media/shared/refund/apple-menu.svg
      alt: 'A page with a drop-down list on an iPhone. 1: the list box is outlined. 2: in the list that opened under it, the first line is outlined.'
      marked: [I'd like to, Request a refund]
    tip: No such words? Look for the list at the top of the page; it opens the choices.
  - title: Give the reason
    kind: do
    only: [iphone]
    away: true
    text: Choose the reason (1), for example that you bought it by mistake. Press **Next** (2).
    image:
      src: media/shared/refund/apple-reason.svg
      alt: 'Two drop-down lists on an iPhone. 1: the second list is outlined. 2: under it, the blue button is outlined.'
      marked: [Next]
  - title: Choose the purchase
    kind: do
    only: [iphone]
    away: true
    text: Tick the app you bought by mistake (1). Press **Submit** (2).
    image:
      src: media/shared/refund/apple-submit.svg
      alt: 'Three purchases with boxes on an iPhone. 1: the first one, ticked, is outlined. 2: at the bottom right, the blue button is outlined.'
      marked: [Submit]
    tip: Wait 24 to 48 hours for an answer. If the money is returned, it goes back to the card you paid with.
---
Paying every month for an app you no longer use? The lesson [“Cancel a subscription you no longer use”](lesson:90-cancel-subscription) shows how to stop it.
