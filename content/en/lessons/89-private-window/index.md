---
# Internet lesson: on someone else's computer (a library, a hotel, a friend's), sign in in an Incognito window so
# the computer doesn't remember you once it's closed. Not learner text.
# Facts (Chrome Help "Browse in Incognito mode", https://support.google.com/chrome/answer/95464, read 2026-12-25):
# - More (three dots at the top right) › New Incognito window; Ctrl + Shift + n (Windows, ChromeOS),
#   ⌘ + Shift + n (Mac).
# - On leaving, Chrome keeps no site data, cookies or record of the sites visited; the session ends when every
#   Incognito window is closed. A school, an employer or the internet provider can still see the activity.
# - Downloaded files and bookmarks stay on the computer (same page).
# A fork: take the words from your language's Chrome Help page (add ?hl=<code>).
# Pictures: drawings without words, shared by every language (media/shared/private/).
id: 89-private-window
status: published
translatedFrom: {lang: lt, source: "20905593e8e5", practice: "a4e78c911470"}
order: 321
group: internet
reviewed: 2026-12-25
title: Use a private window on someone else's computer
summary: A library or a friend's computer? Use an Incognito window to sign in, and once it's closed the computer won't remember you.
minutes: 3
recipe: how-to
level: everyday
teaches: [private-window]
skills: {private-window: Browse in an Incognito window}
platforms: [windows, mac, chromebook]
short:
  - On someone else's computer, open an Incognito window. Sign in to your email there, but not to your bank.
  - In Chrome, press the three dots at the top right, then **New Incognito window**.
  - When you're done, close that window. The computer forgets the account and the sites you visited.
  - Delete downloaded files yourself; they stay on the computer.
steps:
  - title: Why it helps
    kind: read
    text: There are several ways to sign in on someone else's computer. Only one leaves nothing of your account for the next person.
    compare:
      - text: Sign in using an ordinary window
        why: The computer may remember you. The next person could open your email.
        good: false
      - text: Save the password in the browser
        why: The next person signs in as you, no password needed.
        good: false
      - text: Sign in using a dark Incognito window
        why: That works. Close the window, and the computer forgets the account and the sites you visited.
        good: true
  - title: Open an Incognito window
    kind: do
    away: browser
    text: In Chrome, at the top right, press the three dots (1), then **New Incognito window** (2).
    image:
      src: media/shared/private/private-open.svg
      alt: 'A browser window. 1: the three dots at the top right, outlined. 2: in their menu, the third line with a hat-and-glasses sign, outlined.'
      marked: [three dots, New Incognito window]
    tip: Faster? Press Ctrl, Shift and N together (on a Mac, Cmd, Shift and N). Another browser? Look for the word “InPrivate” or “private” in its menu.
  - title: Sign in using the dark window
    kind: do
    away: true
    sensitive: true
    text: A dark window opens with a hat-and-glasses sign at the top (1). Open your email there and sign in as usual.
    image:
      src: media/shared/private/private-window.svg
      alt: 'A dark browser window. 1: the hat-and-glasses sign at the top right, outlined.'
      marked: [hat-and-glasses sign]
    tip: The site offers to remember you on this computer? Say no.
    warning: Don't sign in to your bank here. A strange computer can record what you type, and Incognito doesn't stop that.
  - title: Close the window when you're done
    kind: do
    only: [windows, chromebook]
    away: true
    text: When you're done, press the cross at the top right of the dark window (1). The computer forgets your account.
    image:
      src: media/shared/private/private-close.svg
      alt: 'A dark browser window. 1: the cross at the top right, outlined.'
      marked: [cross]
    tip: Opened several dark windows? Close them all.
  - title: Close the window when you're done
    kind: do
    only: [mac]
    away: true
    text: When you're done, press the red button at the top left of the dark window (1). The computer forgets your account.
    image:
      src: media/shared/private/private-close-mac.svg
      alt: 'A dark browser window. 1: the red button at the top left, outlined.'
      marked: [red button]
    tip: Opened several dark windows? Close them all.
---
An Incognito window doesn't hide you from websites or an employer. It only makes sure this computer won't remember you. Downloaded files stay on the computer, so delete them yourself.
