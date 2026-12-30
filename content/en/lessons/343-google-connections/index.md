---
# Safety lesson: disconnect sites and apps you signed in to with Google. Not learner text.
# Translated from the Lithuanian lesson. Why: games, shops and apps people tried once stay linked to the Google
# account; the linked apps page shows them, and a few presses remove one.
# Facts (read 2026-12-27): Google Account help (https://support.google.com/accounts/answer/13533235): "Go to your
# Google Account's linked apps page"; select "Sign in with Google", then the app and "See details"; "To remove the
# link, select Stop using Sign in with Google", then "Confirm". "If you delete a link, Google stops automatic sign-in
# to the app. This doesn't delete your data on the app." What a site gets (name, email address, profile picture): Google's
# "How Sign in with Google helps you share data safely". The page is myaccount.google.com/connections.
# Next door: 157 (sign out an old phone), 293 (recovery phone and email), 158 (sign-in alert).
# Pictures: wordless drawings (media/shared/gconnections/): the linked apps list; the site's page and the confirmation.
id: 343-google-connections
status: published
order: 612
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "e74bfa7ece2e", practice: "75e86a195256"}
title: Signed in with Google to a site you no longer use? Disconnect it
summary: Games, shops and apps you once signed in to with Google are still linked to your account. Look through the list and disconnect the ones you don't need.
minutes: 3
recipe: how-to
level: confident
teaches: [google-connections]
skills: {google-connections: Disconnect a site from your Google account}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open myaccount.google.com** below and sign in to your Google account.
  - Press **Sign in with Google** and a site you no longer use.
  - Press **See details**, then **Stop using Sign in with Google** and **Confirm**.
  - Your data on that site isn't deleted; you do that on the site itself.
open: {url: https://myaccount.google.com/connections, label: myaccount.google.com, name: Google}
steps:
  - title: What stays linked
    kind: read
    text: When you sign in to a site with Google, it gets your name, email address and profile picture. The link stays, even if you stopped using the site long ago.
    compare:
      - text: Leave all the links
        why: Sites you no longer use stay linked to your account.
        good: false
      - text: Disconnect the sites you don't use
        why: Good. Your account stays linked only to what you use.
        good: true
  - title: Open the list
    kind: do
    open: {url: https://myaccount.google.com/connections, label: myaccount.google.com, name: Google}
    text: Your Google account's linked apps page opens. Asked to sign in? Sign in.
    there: There, press **Sign in with Google** (1), then a site you don't need (2).
    image:
      src: media/shared/gconnections/list.svg
      alt: 'The account page with a list. 1: the second button at the top is marked. 2: in the list, the second line, with a site sign, is marked.'
      marked: [Sign in with Google]
  - title: Disconnect it
    kind: do
    text: Press **See details** (1), then **Stop using Sign in with Google** (2) and **Confirm** (3).
    image:
      src: media/shared/gconnections/remove.svg
      alt: 'Two pages. On the left, the site''s page; 1: a link is marked; 2: a button at the bottom is marked. On the right, a confirm box; 3: a blue button is marked.'
      marked: [See details, Stop using Sign in with Google, Confirm]
---
Once a site is disconnected, Google no longer signs you in to it automatically, but your data there stays. Want that deleted too? You do it on the site itself, in its settings.

Need the site again? You can sign in to it with Google again. Still signed in on an old phone? See [“Sign an old or lost phone out of your Google account”](lesson:157-sign-out-device).
