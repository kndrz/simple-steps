---
# Safety lesson: a free ban on loans in your name (in Lithuania, "STOP vartojimo kreditams"). Not learner text.
# Translated from the Lithuanian lesson. Why: with stolen personal details or a photo of an ID, scammers try to take out
#   quick loans in other people's names. In some countries anyone can sign up to a register that lenders must check.
#   The lesson shows how to sign up online, and how to leave when you need a loan yourself.
# Facts (read 2026-12-28):
# - Bank of Lithuania, "STOP vartojimo kreditams" (https://www.lb.lt/lt/stop-vartojimo-kreditams, updated 2024-09-17):
#   a person on the register cannot be given consumer credit (leasing and credit cards included); lenders need not
#   check it for housing loans; it doesn't affect agreements already signed; it holds only in Lithuania; joining and
#   leaving are free; you can leave at any time, the same way; with no period given, you stay on it for 2 years; it
#   doesn't affect your credit history. Ways to sign up: online through the e-government gateway
#   (https://bvartai.lb.lt/banklink/avk), in person in Vilnius, by registered post or by email.
# - Bank of Lithuania news of 2024-06-10 on scammers taking loans in other people's names: the simplest way to sign
#   up is online, through the e-government gateway.
# - All of these are country facts (country:). Nobody saw the screens after signing in, so the drawings are general.
#   The template says the facts in general words.
# Pictures: new wordless drawings in media/shared/creditstop/; the sign-in drawing is shared with lessons 135 and 32
#   (media/shared/services/login-choose.svg), with lesson 135's alt text.
# Next door: 29 (signing in with your phone), 283 (the "safe account"), 318 (other people's money through your account).
id: 404-loan-ban
status: published
unverified: "Nobody saw the screens after signing in to the e-government gateway: the steps follow the Bank of Lithuania's page"
order: 673
group: safe
reviewed: 2026-12-28
countryChecked: [short 2, step 1 tip, step 3 open, step 3 tip, step 4 tip, step 5 tip]
translatedFrom: {lang: lt, source: "5a5ba5044fda", practice: "e5571d6c15df"}
title: Not planning to borrow? Stop anyone taking a loan in your name
summary: Sign up to a special register, and scammers can't take out a loan in your name. If you need a loan yourself, you take your name off.
minutes: 4
recipe: stay-safe
level: confident
teaches: [loan-ban]
uses: [confirm-on-phone]
skills: {loan-ban: Ban loans in your name}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Sign up to a special register, and you're safe from loans scammers try to take out in your name.
  - Ask your central bank or consumer office whether your country has one, and what it costs.
  - Sign up online; sign in the way you sign in to your bank.
  - If you need a loan, take your name off the same way.
country:
  short 2: where to ask whether the country has such a register, and what signing up costs
  step 1 tip: who keeps the register, and which loans it covers
  step 3 open: the official page of the register (here, a search engine to find it)
  step 3 tip: the other ways to sign up
  step 4 tip: how long you stay on the register
  step 5 tip: what leaving the register costs, and whether it shows in your credit history
steps:
  - title: How does it work?
    kind: read
    text: With your personal details, scammers can try to take out a loan in your name. Sign up to a special register (1), and you stop them. A lender checks the register and refuses the loan (2).
    image:
      src: media/shared/creditstop/what.svg
      alt: 'On the left, a list of people. 1: a row with a photo and a lock, outlined. An arrow to the right. On the right, a phone with the amount 1000. 2: a pink message with a red cross, outlined.'
    tip: Ask who keeps the register and which loans it covers; often consumer loans and credit cards, but not home loans.
  - title: What do you do?
    kind: read
    text: |
      You've lost your wallet with your ID in it. You aren't planning to borrow.
    compare:
      - text: Do nothing; maybe nobody will use the ID
        good: false
        why: With your details, scammers can try to take out a loan. You'd find out only when you had to pay it back.
      - text: Report the ID lost and sign up to the register
        good: true
        why: That works. No one can take out a loan in your name.
  - title: Sign in
    kind: do
    sensitive: true
    open: {url: https://www.google.com, name: Google}
    text: Find the register's official page and choose to sign up online.
    there: There, sign in with your phone (1), check the code (2) and confirm.
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Two pages. On the left, three ways to sign in; the middle one, with a phone, is outlined and marked 1. On the right, the code 4827 is outlined, marked 2.'
    tip: You can often sign up in person or by post too.
  - title: Send the request
    kind: do
    away: true
    sensitive: true
    text: Fill in the request (1) and send it (2).
    image:
      src: media/shared/creditstop/form.svg
      alt: 'A website in a browser. 1: the form, outlined: two fields, a drop-down box with the number 2, and a ticked box. 2: the blue button, outlined. On the right, a big lock sign.'
    tip: You may be able to choose how long you stay on the register.
  - title: If you need a loan
    kind: read
    text: |
      While you're on the register, you can't get a consumer loan yourself either. If you need one, take your name off the register the same way.
    tip: Ask whether leaving costs anything, and whether the register shows in your credit history.
---
Think a loan has already been taken out in your name? Tell the lender and the police at once.

The [lesson on signing in to your bank](lesson:29-confirm-on-phone) shows how to confirm with your phone.
