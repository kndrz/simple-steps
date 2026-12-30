---
# Internet lesson: add a second email address to the Gmail app on a phone and switch between addresses. Not learner text.
# Translated from the Lithuanian lesson. Why: a work and a personal address, or an old Outlook one; mail in the address
#   nobody opens stays unread for weeks (from a doctor, an employer or an office).
# Facts (read 2026-12-28): Gmail Help "Add another email account to the Gmail app"
#   (https://support.google.com/mail/answer/6078445), Android tab: at the top right, in the search bar, tap Profile;
#   "Add another account", then Google; another mail service from the list or Other; follow the steps on the screen;
#   all mail together is under the menu at the top left, "All inboxes". The iPhone tab's text wasn't readable; it is the
#   same app (unverified). That an address is switched by pressing the picture and choosing another account isn't
#   written in the help: that is how the same account window works.
# The sign-in step names the password, so it is sensitive.
# Pictures: wordless drawings (media/shared/gmailadd/): the account window, the list of mail services, switching.
# Next door: 01 (an email address), 147 (spam), 114 (an old email).
id: 363-second-email
status: published
unverified: "Nobody has seen the iPhone app's words, and switching addresses is described from the account window, not from the help's words"
order: 632
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "ba567eb17e77", practice: "b22647fc89d4"}
title: Two email addresses? Add both to the Gmail app
summary: A work and a personal address, or an old Outlook one? Mail in the second address goes unread. Add it to Gmail, and both are in one place.
minutes: 3
recipe: how-to
level: everyday
teaches: [second-email]
uses: [email-address]
skills: {second-email: Add a second email address to the Gmail app}
platforms: [android, iphone]
short:
  - In the Gmail app, press your picture at the top right.
  - Press **Add another account**, then Google or your mail service.
  - Sign in with the second address.
  - To switch, press the picture again and choose the other address.
steps:
  - title: Why both in one place?
    kind: read
    text: Mail comes to two addresses, work and personal. You rarely open the second one. How do you not miss an important email?
    compare:
      - text: Open the second address in a browser once a week
        why: You'll keep forgetting; an email from a doctor or an employer waits a week.
        good: false
      - text: Add both addresses to the Gmail app
        why: Good. You'll see new mail in both addresses at once.
        good: true
  - title: Add the second address
    kind: do
    away: true
    text: Open Gmail. Press your picture at the top right (1), then **Add another account** (2).
    image:
      src: media/shared/gmailadd/menu.svg
      alt: 'Two phones with the Gmail app. 1: on the left, at the end of the search bar, the profile picture is ringed. 2: on the right, in the window that opened, the row with a person and a plus is ringed.'
      marked: [Add another account]
  - title: Sign in
    kind: do
    away: true
    sensitive: true
    text: Press **Google** (1). Type in the second address and its password, then follow the steps on the screen.
    image:
      src: media/shared/gmailadd/provider.svg
      alt: 'A phone with a list of mail services. 1: the first row, with a coloured ring, is ringed.'
      marked: [Google]
    tip: The second address isn't Gmail, for example Outlook? Instead of **Google**, choose it in the list. Not there? Choose **Other**.
  - title: Switch address
    kind: do
    away: true
    text: To see the other address's mail, press the picture at the top right and choose that address (1).
    image:
      src: media/shared/gmailadd/switch.svg
      alt: 'A phone with the account window open. At the top, the current account; below it, 1: the second account is ringed.'
    tip: Want to see all your mail together? Press the menu at the top left, then **All inboxes**.
---
Your mail stays where it was; the app only shows both addresses in one place. No email address yet? Start with the lesson [“Create an email address”](lesson:01-email).
