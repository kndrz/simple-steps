---
# Safety lesson: an email about a "new" bank account for a payment - invoice and payment diversion fraud. Not learner text.
# This is the general version every fork starts from: it names no country, no police site and no currency.
# Why: scammers pose as a tradesperson, landlord or supplier and ask for payment into another account; the money is
#   usually gone, and the real person is still unpaid. Next door: lessons 04 (scams), 67 (pay a bill), 260 (task scam).
# Facts (read 2026-12-27):
# - UK police, Report Fraud, "Mandate fraud": also called Payment Diversion Fraud and Business Email Compromise; check the
#   request through the supplier's official, verifiable contact details; if you paid, tell your bank as soon as
#   possible (https://www.reportfraud.police.uk/mandate-fraud/).
# - Police Scotland, Take Five, "Invoice and mandate scam": they pose as a builder, solicitor or tradesperson; emails can
#   come from a hacked supplier account or a look-alike address; they give new bank details; check by calling a number
#   you already know, not through the same email thread; if you paid, contact your bank at once and report it
#   (https://scotland.police.uk/what-s-happening/campaigns/2020/take-five/personal/invoice-and-mandate-scam).
# - Step 1's email is made up; it shows no account number.
# Pictures: wordless drawings (media/shared/newaccount/).
id: 264-new-account-scam
status: published
translatedFrom: {lang: lt, source: "75aafc52eef3", practice: "cfe1f644721a"}
countryChecked: [step 3 warning, step 3 tip]
order: 533
group: safe
reviewed: 2026-12-27
title: Asked to pay into a new bank account? Call first
summary: Scammers pose as a tradesperson, landlord or supplier and ask you to pay into a “new” bank account. Call that person on a number you already have.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [new-account-scam]
skills: {new-account-scam: Spot a fake request to pay into a new bank account}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - A tradesperson, landlord or supplier emails to say their bank account has changed? Don't pay until you've called them.
  - Call a number you already have – from the contract or earlier calls. Not the one in the email.
  - The email may even come from their real address – a scammer may have broken into their mailbox.
  - Already paid? Call your bank right away, then the police.
steps:
  - title: Same tradesperson, new account
    kind: read
    text: Your roofer sends a bill for the work – same name, same address, maybe even a reply to your email. Only this time it asks you to pay into a new bank account. That's a common scam.
    example:
      got:
        from: Tom, Roofing
        text: Hello, here is the bill for the roof work. **Our bank account has changed** – you'll find the new number in the attached file. Please pay **today**.
  - title: How the trick works
    kind: read
    text: The scammer breaks into the tradesperson's email or sets up a look-alike address. They see the real bills and change only the bank account number (1). The money goes to the scammer, and the tradesperson never gets paid.
    image:
      src: media/shared/newaccount/swap.svg
      alt: 'Two identical documents with an arrow between them. At the bottom of the left one, a black line of numbers. 1 – on the right one, the same line is red and ringed.'
  - title: Call a number you already have
    kind: read
    text: Before you pay, call that person or company and ask whether they really changed their account. Which number you call matters.
    compare:
      - text: I call the number from the contract or earlier calls
        why: The real tradesperson answers and tells you whether the account changed.
        good: true
      - text: I call the number written in the email
        why: The scammer may have put that number there – and will answer it.
        good: false
    warning: Already sent money? Call your bank right away, then the police. The bank can sometimes still stop the payment.
    tip: You can also report scams on the police website.
  - title: Call and ask
    kind: do
    away: true
    text: Open your contacts and press that person (1). Press the green phone (2) and ask whether they really changed their bank account.
    image:
      src: media/shared/newaccount/call.svg
      alt: 'Two phones. 1 – in the contacts list, the second person is ringed. On the right, their card. 2 – the green phone is ringed.'
    tip: Number not in your contacts? Take it from the contract or from an email you got before this one.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: the police
  step 3 tip: where to report a scam
---
A landlord, a nursery or an online shop asks you to pay into a new account? Do the same. A real person won't mind the call – they want their money too.
