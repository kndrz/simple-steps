---
# Browser lesson: two people share one computer: each gets their own Chrome profile with their own e-mail, passwords
#   and history. Not learner text.
# Why: one Chrome on a family computer: another person's mailbox opens, saved passwords and history mix, people read or
#   delete each other's mail by mistake. A profile of their own keeps everything apart.
#   Neighbours: 89 (a private window for a guest), 157 (sign out on other devices), 153 (saved passwords).
# Facts (read 2026-12-28):
# - Chromium's code (chrome/browser/ui/views/profiles/profile_menu_view.cc, main branch): the profile menu has the line
#   IDS_PROFILE_MENU_ADD_PROFILE and the list of other profiles IDS_PROFILE_MENU_PROFILES_LIST_TITLE.
# - Google Chrome's strings (chrome/app/google_chrome_strings.grd): "Add Chrome profile", "Other Chrome profiles",
#   "Manage Chrome profiles", "Set up your new Chrome profile", "Customize your Chrome profile" (title case on a Mac).
# - The profile strings (chrome/app/profiles_strings.grdp): "Sign in"; the key without an account has several versions
#   ("Continue without an account", "Don't sign in", "Stay signed out"), so the lesson doesn't name it; the name
#   field "Add a name or label for your profile"; "Done".
# Pictures: wordless drawings (media/shared/chromeprofile/).
id: 498-chrome-profile
status: published
translatedFrom: {lang: lt, source: "a7b41a189c11", practice: "0c706c18bfa3"}
order: 767
group: internet
reviewed: 2026-12-28
title: Two people use one computer? Give each their own Chrome profile
summary: One Chrome browser for the whole family means shared email, passwords and history. A profile for each person keeps it all apart, and nobody reads someone else's mail.
minutes: 3
recipe: how-to
level: everyday
teaches: [chrome-profile]
skills: {chrome-profile: Make a separate Chrome profile for another person}
platforms: [windows, mac]
short:
  - In Chrome, at the top right, click your profile picture, then **Add Chrome profile**.
  - The other person signs in with their Google Account, or carries on without one.
  - Type a name, choose a colour and click **Done**.
  - A separate window opens, with only that person's email, passwords and history.
steps:
  - title: Add a profile
    kind: do
    away: browser
    text: At the top right, click your profile picture (1). At the bottom of the menu, click **Add Chrome profile** (2).
    image:
      src: media/shared/chromeprofile/menu.svg
      alt: 'A browser on a computer with the profile menu open. 1: the round profile picture at the top right is ringed. 2: a line with a plus sign at the bottom of the menu is ringed.'
      marked: [Add Chrome profile]
    tip: You see a letter or an outline of a person instead of a picture? Click that.
  - title: Sign in
    kind: do
    away: true
    text: A new window opens. Let the other person click **Sign in** (1) and sign in with their own Google Account. No account? Click the button next to it (2).
    image:
      src: media/shared/chromeprofile/signin.svg
      alt: 'The new profile window on a computer. 1: a blue button at the bottom right is ringed. 2: a white button next to it is ringed.'
      marked: [Sign in]
  - title: Type a name
    kind: do
    away: true
    text: Type a name for the profile (1), such as that person's name. Choose a colour (2) and click **Done** (3).
    image:
      src: media/shared/chromeprofile/name.svg
      alt: 'The profile window on a computer. 1: the name box is ringed. 2: a row of coloured circles is ringed. 3: a button at the bottom right is ringed.'
      marked: [Done]
    tip: The colour shows at a glance whose window is open.
  - title: Switch profiles
    kind: do
    away: true
    text: A new window has opened; it's that person's Chrome. To go back to your own profile, click the profile picture (1). Under **Other Chrome profiles**, click your name (2).
    image:
      src: media/shared/chromeprofile/switch.svg
      alt: 'A browser in another colour with its profile menu open. 1: the profile picture at the top right is ringed. 2: a line with another profile at the bottom of the menu is ringed.'
      marked: [Other Chrome profiles]
---
Someone needs your computer just once, such as a guest? Don't make a profile: a [private window](lesson:89-private-window) is enough.

A profile no longer needed? Delete it through **Manage Chrome profiles** in the same menu.
