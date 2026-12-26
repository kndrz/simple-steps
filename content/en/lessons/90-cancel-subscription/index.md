---
# New lesson: cancel a paid app subscription you no longer need. Not learner text.
# Why this lesson: a free trial turns into a paid subscription by itself, and deleting the app does not stop the
# payments.
# Facts (2026-12-25):
# - Android: in Play Store, press the profile picture at the top right, then Payments & subscriptions ›
#   Subscriptions (https://support.google.com/googleplay/answer/9281767); select the subscription, tap "Cancel
#   subscription" and follow the instructions; "When you uninstall the app, your subscription won't cancel"; after
#   cancelling "you'll still be able to use your subscription for the time you've already paid"; a cancelled
#   subscription offers "Resubscribe", which shows it is cancelled (https://support.google.com/googleplay/answer/7018481).
#   Nobody read the reason question off a real screen.
# - iPhone: Settings › your name › Subscriptions › the subscription › Cancel Subscription (you may need to scroll);
#   no Cancel button, or an expiration message in red text, means it is already cancelled; cancel a free trial at
#   least 24 hours before it ends; not in the list: maybe it was bought from another company or with another
#   Apple Account; only a family member can cancel their own subscription (https://support.apple.com/118428).
# A fork: take the words from your country's Google and Apple help pages. Step 5 names the iPhone's button in
# quotes because the source language's help page shows it in English; the drawings are the same for every language.
# Pictures: drawings without words, shared by every language (media/shared/subscriptions/): Play Store with the
# profile picture outlined, and its menu with a card sign; a list of subscriptions, and a subscription's page with
# a button at the bottom; iPhone Settings with the name card, and the account page with a two-arrow sign; a list
# of subscriptions, and a subscription's page with a red line at the bottom; for question 1, a bank statement where
# the same app and the same amount come back every month.
id: 90-cancel-subscription
translatedFrom: {lang: lt, source: "32e09ce97f59", practice: "10050372a800"}
status: published
order: 322
group: life
reviewed: 2026-12-25
unverified: "The words come from Google's and Apple's help pages; nobody read the cancel buttons off a real screen in your language"
title: Cancel a subscription you no longer use
summary: An app takes money every month, though you no longer use it? Cancel the subscription in a few minutes. Deleting the app is not enough.
minutes: 3
recipe: how-to
level: everyday
teaches: [cancel-subscription]
uses: [install-app]
skills: {cancel-subscription: Cancel an app's subscription}
platforms: [android, iphone]
short:
  - On an Android phone, open the Play Store, press your picture at the top right, then **Payments & subscriptions**.
  - On an iPhone, open **Settings**, press your name at the top, then **Subscriptions**.
  - Press the subscription you no longer need, then “Cancel subscription”.
  - Deleting the app does not cancel the subscription. What you have paid for keeps working until the period ends.
steps:
  - title: What stops the payments?
    kind: read
    text: |
      A subscription takes money every month or every year, until you cancel it.
    compare:
      - text: Stop opening the app
        why: The money is still taken.
        good: false
      - text: Delete the app
        why: The app is gone, but the subscription and its charge stay.
        good: false
      - text: Cancel the subscription
        why: That works. The payments stop, and you keep the time you paid for.
        good: true
  - title: Open your subscriptions
    kind: do
    only: [android]
    away: true
    text: Open the Play Store. At the top right, press your picture (1), then **Payments & subscriptions** (2) and “Subscriptions”.
    image:
      src: media/shared/subscriptions/subs-open-android.svg
      alt: 'Two Android phones. 1: at the top right of the Play Store, the round profile picture is outlined. 2: in the menu that opens, the line with a card sign is outlined.'
      marked: [your picture, Payments & subscriptions]
    tip: A letter instead of a picture? That is your initial. Press it.
  - title: Cancel the subscription
    kind: do
    only: [android]
    away: true
    text: Press the subscription you no longer need (1). At the bottom, press **Cancel subscription** (2). Asked for a reason? Pick any and confirm.
    image:
      src: media/shared/subscriptions/subs-cancel-android.svg
      alt: 'Two phones. 1: in the list of subscriptions, the first one, with a blue app icon, is outlined. 2: at the bottom of the subscription page, a button is outlined.'
      marked: [Cancel subscription]
    tip: You see “Resubscribe”? It is already cancelled. Not in the list? You may be paying the company directly; its name is on your bank statement.
  - title: Open your subscriptions
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings** and press your name at the top (1), then **Subscriptions** (2).
    image:
      src: media/shared/subscriptions/subs-open-iphone.svg
      alt: 'Two iPhone screens. 1: at the top of Settings, the card with a round photo and a name is outlined. 2: on the account page, the line with a two-arrow sign is outlined.'
      marked: [your name, Subscriptions]
      unmarked: {Settings: earlier}
    tip: A family member took out the subscription? Only they can cancel it, on their own phone.
  - title: Cancel the subscription
    kind: do
    only: [iphone]
    away: true
    text: Press the subscription you no longer need (1). At the bottom, press “Cancel Subscription” (2). You may need to scroll down. Confirm.
    image:
      src: media/shared/subscriptions/subs-cancel-iphone.svg
      alt: 'Two iPhone screens. 1: in the list of subscriptions, the first one, with a blue app icon, is outlined. 2: at the bottom of the subscription page, a red line is outlined.'
    tip: No such button, and a date in red at the bottom? It is already cancelled. Not in the list? You may be paying the company directly.
---
Cancel a free trial at least a day before it ends, or the subscription starts charging by itself.
