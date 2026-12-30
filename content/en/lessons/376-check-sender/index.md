---
# Safety lesson: an email shows only a name; the address shows who really wrote. How to see it in Gmail and report a
#   fake. Not learner text.
# Why: the Gmail app shows only the sender's name, and the sender types that name themselves, so scammers type a
#   bank's or a post office's name. The part after "@" often gives them away. Lesson 165 teaches reading a link's
#   address, lesson 268 that an address can be faked, lesson 147 is about spam.
# Facts (read 2026-12-28):
# - Gmail help 8253: check that the email address and the sender's name match. On a computer: open the message, "Next
#   to Reply, click More", then "Report phishing".
# - Gmail help 9248680, Android: "At the top left of the email, tap the profile picture"; iPhone: tap the profile
#   picture at the top left, then scroll down to "Contact details".
# - Gmail help 1311182: you see the sender's email address next to their name if you haven't received emails from
#   them before.
# - The phone step "Report spam" and its drawing come from lesson 78 (media/shared/mail/unsub-spam.svg), as in 268.
# The example addresses use the reserved ".example" names, as in lesson 165. Pictures: wordless drawings
#   (media/shared/sender/).
id: 376-check-sender
status: published
unverified: "the iPhone Gmail card is drawn from Google's Android help"
translatedFrom: {lang: lt, source: "cb28897c54ff", practice: "0e05560752b7"}
order: 645
group: safe
reviewed: 2026-12-28
title: An email “from your bank”? Look at the address behind the name
summary: The sender types their own name, and so does a scammer. Press the picture next to the name and read the address. A strange address gives the trick away.
minutes: 3
recipe: how-to
level: everyday
teaches: [check-sender]
uses: [email-address, check-link]
skills: {check-sender: See a sender's real address}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - The sender's name, such as “Bank”, “Post office” or “Courier”, is typed by the sender. What counts is the address.
  - On a phone, press the sender's picture or letter to see the address. On a computer it's written next to the name.
  - Look at what comes after “@” – the real company's name must be there.
  - A strange address? The email is fake – don't press anything in it, and report it.
  - The address looks right? Still don't press its links – open the app or the website yourself.
steps:
  - title: The name and the address
    kind: read
    text: Anyone can type any name into an email. The address tells you more – look at what comes after “@”. Which email really comes from “bank.example”?
    compare:
      - text: '`Bank <info@bank.example>`'
        why: Yes – after “@” it says “bank.example”.
        good: true
      - text: '`Bank <info@bannk.example>`'
        why: No – “bannk” has two n's. Scammers change one letter and hope you won't notice.
        good: false
      - text: '`Bank <security@bank.example.helpdesk.example>`'
        why: No – the address ends in “helpdesk.example”. As with a link, the end is what counts.
        good: false
    warning: Even a real address can be faked. The email asks you to sign in or pay? Don't press its links – open the app yourself.
  - title: On a phone, press the picture
    kind: do
    away: true
    only: [android, iphone]
    text: Open the email in the Gmail app. At the top left, press the sender's picture or letter (1). In the card that opens, read the address (2).
    image:
      src: media/shared/sender/card-phone.svg
      alt: 'Two phones. 1, at the top left of an open email, the sender''s round picture, outlined. 2, in the card that opened, a line with an envelope sign and “@”, outlined.'
    tip: No address in the card? Scroll down to “Contact details”.
  - title: On a computer, the address is next to the name
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Open the email in Gmail. Next to the sender's name, the address is written in grey (1).
    image:
      src: media/shared/sender/address-computer.svg
      alt: 'A computer screen with an email open in Gmail. 1, next to the sender''s name in bold, a grey address in angle brackets with “@” in the middle, outlined.'
    tip: Gmail shows the address when someone writes to you for the first time. Scammers usually do.
  - title: A strange address? Report it
    kind: do
    away: true
    only: [android, iphone]
    text: Don't press the email's links. At the top, press the three dots (1), then “Report spam” (2).
    image:
      src: media/shared/mail/unsub-spam.svg
      alt: 'Two phones with a letter from a grey sender. 1, on the right, three dots, outlined. 2, in the menu, a line, outlined.'
    tip: The email moves to the Spam folder and deletes itself after 30 days.
  - title: A strange address? Report it
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Don't press the email's links. Next to “Reply”, click the three dots (1), then **Report phishing** (2).
    image:
      src: media/shared/sender/report-computer.svg
      alt: 'A computer screen with an email open in Gmail. 1, on the right next to the reply arrow, three dots, outlined. 2, in the menu that opened, a line with a hook sign, outlined.'
      marked: [Report phishing]
---
To read a link's address without pressing it, see the lesson [See where a link goes before you press it](lesson:165-check-link).
