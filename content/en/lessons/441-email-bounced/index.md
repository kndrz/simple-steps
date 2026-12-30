---
# Lesson: an email wasn't delivered (a notice from "Mail Delivery Subsystem") because of a mistake in the address.
#   Not learner text.
# Translated from the Lithuanian lesson. Why: an email to a new address (a doctor, an employer, a school) goes out with
#   a mistake, and a minute later a notice comes from a sender with an English name. Some think the email service is
#   broken; others never open it and wait for an answer that won't come. One letter, a dot or a space is usually to
#   blame. Next door: 01 (email address), 147 (spam), 116 (forward an email), 51 (a document by email).
# Facts (read 2026-12-28):
# - Gmail Help "Fix bounced or rejected emails" (https://support.google.com/mail/answer/6596): the sender is "Mail
#   Delivery Subsystem" (mailer-daemon@googlemail.com), the subject is often "Delivery Status Notification (Failure)";
#   the section on an address that doesn't exist: a typo or another mistake before or after the "@" (for example
#   "gmal.con"), quotation marks, a dot at the end, spaces before or after the address; make sure you have the
#   person's current address, as it may have changed.
# - Other email services send such notices under other names, but they mean the same, so the lesson teaches
#   recognising the notice and checking the address. Nobody has seen the notice's subject on a real screen in the
#   source language (unverified).
# Pictures: new wordless drawings in media/shared/bounce/. No country facts.
id: 441-email-bounced
status: published
unverified: "The notice's subject comes from Gmail's help; nobody has seen the notice on a real screen"
order: 710
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "ab81b8977962", practice: "5bdea7845c37"}
title: A notice says your email wasn't delivered? Check the address
summary: Sent an email, and a notice came from “Mail Delivery Subsystem”? Your email didn't reach anyone. There's usually a mistake in the address; fix it and send the email again.
minutes: 2
recipe: how-to
level: everyday
teaches: [email-bounce]
skills: {email-bounce: Understand a notice about an undelivered email}
uses: [email-address]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A notice from “Mail Delivery Subsystem” means your email didn't reach anyone.
  - Check the address you used; the notice shows it. Look for a missing letter, a dot or a space.
  - Write the email again, with the corrected address in the “To” line.
  - The address is right? Call the person and ask whether it has changed.
steps:
  - title: What is it?
    kind: read
    text: |
      You sent an email, and a minute later another one came, from “Mail Delivery Subsystem” (1). Its subject is often “Delivery Status Notification (Failure)”. It means your email didn't reach anyone.
    image:
      src: media/shared/bounce/notice.svg
      alt: 'An email app on a phone. 1: at the top of the list, a new email with a red exclamation mark instead of a round sign, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You sent documents to an employer, and this notice came. What do you do?
    compare:
      - text: I send the same email again
        why: No. It will come back again; the address is the same.
        good: false
      - text: I check the address
        why: Right. One missing or swapped letter is usually to blame.
        good: true
  - title: Find the mistake
    kind: do
    away: true
    text: Open the notice; it shows the address you used (1). Compare it, letter by letter, with the one the person gave you.
    image:
      src: media/shared/bounce/address.svg
      alt: 'The notice opened, with a red exclamation mark. 1: the line with the address, outlined and enlarged; in one place there is a gap between the letters, circled in red.'
    tip: 'Common mistakes: a missing letter (“gmal.com”, not “gmail.com”), or a dot or a space at the end of the address.'
  - title: Send it again
    kind: do
    away: true
    text: Start a new email. In the “To” line, type the corrected address (1), write your text and press **Send** (2).
    image:
      src: media/shared/bounce/send.svg
      alt: 'A new email on a phone. 1: at the top, the address line, outlined. 2: at the top right, the button with a paper plane, outlined.'
      marked: [Send]
    tip: A long email? Forward the one you sent to the corrected address; the lesson “Reply to an email or forward it” shows how.
  - title: Still coming back?
    kind: read
    text: |
      No mistakes in the address, and the email still comes back? The person may have changed it. Call them and ask for the new address.
    tip: Got such a notice about an email you never sent? Don't press anything in it; delete it.
---
Waiting for an answer that doesn't come? It may be in spam; the lesson [“An email didn't arrive? Look in Spam”](lesson:147-email-spam) shows where to look.

The lesson [“Reply to an email or forward it”](lesson:116-reply-forward-email) shows how to forward a sent email.
