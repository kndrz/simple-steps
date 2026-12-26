---
# Safety lesson: Password Checkup in Google Password Manager. Not learner text.
# Why: whoever saves passwords in a Google Account learns in a minute which ones leaked, repeat or are weak, and
# what to change first. How to change one: lessons 03-passwords and 76-reset-password.
# Facts checked 2026-12-26:
# - https://support.google.com/accounts/answer/9457609 ("Change compromised passwords in your Google Account"):
#   in other browsers "go to passwords.google.com", "Select Go to Password Checkup, then Check passwords", "You may
#   need to sign in"; the checkup link is https://passwords.google.com/checkup/start. Chrome on a computer: "More",
#   "Passwords and autofill", "Google Password Manager", "On the left, select Checkup". Groups: "Exposed", "Weak",
#   "Used in multiple accounts"; sections on compromised, reused and weak passwords; change compromised passwords
#   as soon as you can. The page does not describe a "Change password" key next to an account.
# Nobody saw the results screen (it needs a sign-in): the words of the group lines and the key next to a site that
# opens it, so the steps describe them by sign and place, hence unverified:. A fork: take the words from Google's
# help page in your language.
# Pictures: drawings without words, shared by every language (media/shared/pwcheck/*.svg), a page without a device
# frame, passwords.google.com at the top, enlarged on the right: a shield with a tick and a blue key; three lines (a
# red triangle, two squares, low bars), numbered 1 to 3; a list of sites with a key on the right.
id: 207-password-checkup
translatedFrom: {lang: lt, source: "15d8055d9aca", practice: "1d9186e465e8"}
status: published
order: 477
group: safe
reviewed: 2026-12-26
sensitive: true
unverified: "The words come from Google's help page; nobody saw the checkup results on a real device"
title: Check your passwords
summary: Do you save passwords in your Google Account? In a minute you'll know which ones leaked or repeat, and what to change first.
minutes: 3
recipe: how-to
level: confident
teaches: [password-checkup]
skills: {password-checkup: Check your saved passwords}
uses: [email-address, reset-password]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open [passwords.google.com](https://passwords.google.com/checkup/start) and sign in with your Google Account.
  - Press “Check passwords”.
  - Change compromised (leaked) passwords first.
  - Then the ones you use in several accounts, and the weak ones.
steps:
  - title: Start the checkup
    kind: do
    open: {url: https://passwords.google.com/checkup/start, label: passwords.google.com, name: Google Password Manager}
    text: Google Password Manager opens. If it asks, sign in with your Google Account.
    there: There, press **Check passwords** (1).
    image:
      src: media/shared/pwcheck/pw-open.svg
      alt: 'The page passwords.google.com. Enlarged on the right: a shield with a tick, under it a blue key, outlined, 1.'
      marked: [Check passwords]
    tip: In Chrome it's also under “More”, “Passwords and autofill”, “Google Password Manager”, then “Checkup” on the left. Passwords saved on an iPhone in Apple's Passwords app are checked by that app itself.
  - title: See what it found
    kind: do
    inTab: Google
    text: The checkup shows three groups, compromised (1), used in several accounts (2) and weak (3). First, press the line with a red triangle (1).
    image:
      src: media/shared/pwcheck/pw-groups.svg
      alt: 'The page passwords.google.com with three lines. 1, with a red triangle. 2, with two squares. 3, with low bars.'
      marked: [red triangle]
    tip: All green? Nothing to change. A group missing? Nothing was found in it.
  - title: Change a leaked password
    kind: do
    inTab: Google
    text: Next to a site, press the key on the right (1) and that site opens. Change the password there. Then change the ones used in several accounts too.
    image:
      src: media/shared/pwcheck/pw-change.svg
      alt: 'A list of sites with a red triangle at the top. Enlarged on the right: next to the first site, a key, outlined, 1.'
      marked: [key on the right]
    tip: The lesson “Forgot your password? Make a new one” shows how to change it. Make the new one long and different from the others, as in “Safe passwords”.
---
A compromised password doesn't mean anyone has signed in; just change it first.
