---
# Safety lesson: a threatening email; scammers say they hacked you and filmed you, and demand bitcoin. Not learner text.
# Why this lesson: such emails go to thousands of people, and a real old password in the email makes the threat seem real.
# Facts (read 2026-12-27):
# - ESET Lithuania (https://www.eset.com/lt/apie/naujienos/straipsniai/pranesimai-spaudai/sukciai-vel-emesi-pornografijos-megeju-santazo/):
#   the emails are "only an attempt to blackmail without any private information"; a ransom in bitcoin within 48 hours;
#   don't rush to pay, don't reply, don't click links; change the password named "as soon as possible" and turn on
#   two-factor authentication.
# - UK NCSC (https://www.ncsc.gov.uk/guidance/sextortion-scams-how-to-protect-yourself): the password most likely comes
#   from old data breaches; don't engage, don't pay (paying invites more), report and delete; if you've paid, tell the police.
# - Swiss NCSC (https://www.ncsc.admin.ch/ncsc/en/home/aktuell/im-fokus/2022/wochenrueckblick_27.html): the email may
#   seem to come from your own address, but the sender is faked, which "can be done very easily".
# The spam steps and their drawings come from lesson 78 (media/shared/mail/unsub-spam*.svg). The email drawing has
# no words (media/shared/mail/extortion-email.svg).
id: 268-extortion-email
status: published
order: 537
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "c5df5c84a4de", practice: "94f3af55a3ad"}
countryChecked: [step 2 tip]
title: A scary email demands money? It's a bluff
summary: It says it hacked your computer, shows an old password of yours and demands bitcoin. Thousands of people get the same email.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [extortion-email]
skills: {extortion-email: Spot a threatening email}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - An email says you were filmed and demands bitcoin within 48 hours? It's a bluff.
  - Thousands of people get the same email. Scammers found your password in old lists of leaked data.
  - Don't pay and don't reply. Mark the email as spam.
  - Still using that password? Change it.
steps:
  - title: Recognise this email
    kind: spot
    text: 'It says it hacked your computer and filmed you with the camera. Three signs: an old password of yours (1), a 48-hour deadline (2) and payment in bitcoin (3).'
    image:
      src: media/shared/mail/extortion-email.svg
      alt: 'A phone with an email open. 1, at the top, in the subject line, a key and a hidden password, outlined. 2, a clock and a red number 48, outlined. 3, a coin and a long address, outlined.'
  - title: What do you do?
    kind: read
    text: The email is frightening, but the scammers have nothing. They hope you'll panic and pay.
    compare:
      - text: Pay so they leave you alone
        why: They won't. Whoever pays gets even more emails like this.
        good: false
      - text: Reply that they have nothing
        why: A reply shows your address is real, so more emails come.
        good: false
      - text: Mark it as spam
        why: Right. You don't need to do anything else.
        good: true
    tip: Already paid? Report it to the police, by phone or on the police website.
  - title: Mark it as spam
    kind: do
    only: [android, iphone]
    away: true
    sensitive: true
    text: Open the email in your email app. Don't press any links in it. At the top, press the three dots (1), then “Report spam” (2).
    image:
      src: media/shared/mail/unsub-spam.svg
      alt: 'Two phones with a letter from a grey sender. 1, on the right, three dots, outlined. 2, in the menu, a line, outlined.'
    tip: The email moves to the Spam folder and deletes itself after 30 days.
  - title: Mark it as spam
    kind: do
    only: [windows, mac, chromebook]
    away: true
    sensitive: true
    text: Open the email. Don't click any links in it. Above the email, click the sign with an exclamation mark (1), “Report spam”.
    image:
      src: media/shared/mail/unsub-spam-computer.svg
      alt: 'A computer screen with a letter from a grey sender. 1, in the row of keys above the letter, the sign with an exclamation mark, outlined.'
    tip: The email moves to the Spam folder and deletes itself after 30 days.
country:
  step 2 tip: where to report a scam
---
The email shows a password you still use? Change it and turn on [2-Step Verification](lesson:80-two-step). [A password checkup](lesson:207-password-checkup) shows which of your passwords have leaked.
