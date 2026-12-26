---
# Services lesson: check and file the yearly income tax return that the tax office has prepared. Not learner text.
# Why: every spring many people fear the tax return, pay for help or never claim a refund, while the tax office
# fills most of it in. Signing in by phone is lesson 29; scam messages are lesson 12.
# Source country facts (Lithuania, read 2026-12-26): the tax office's public pages and its filing site's help on
# filling in and submitting a return. The Open key opens site.config.yaml › countrySites › taxFiling. A fork rewrites the places under country: for its own tax office.
# Nobody saw the screens after sign-in or filed a return, so the drawings are general (media/shared/tax/).
id: 135-tax-return
status: published
order: 375
group: services
reviewed: 2026-12-26
unverified: "The words come from the tax office’s help pages; nobody saw the screens after sign-in"
countryChecked: [short 1, step 1 open, short 2, short 4, step 1 tip, step 2 tip, step 3 tip, step 4 tip, step 5 tip]
translatedFrom: {lang: lt, source: "f36c959158d3", practice: "6d62f5837864"}
title: Check and file your tax return
summary: The tax office often fills in your return for you. You check the numbers and press one button.
minutes: 6
recipe: how-to
level: confident
teaches: [tax-return]
uses: [confirm-on-phone]
platforms: [windows, mac, chromebook]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 1: the address of the country's tax filing site and how to sign in
  step 1 open: the country's tax filing site
  short 2: what the site calls filling in the form
  short 4: what the submit button is called
  step 1 tip: the country's tax filing site and its ways to sign in
  step 2 tip: what the site calls the menu and the form
  step 3 tip: where to ask about the return in the country
  step 4 tip: what the preview button is called, the payment deadline and when refunds are paid
  step 5 tip: what the submit button is called and where filed returns are
short:
  - '{{#if countrySites.taxFiling.url}}Press **Open {{countrySites.taxFiling.address}}** and sign in the way you sign in to your bank.{{else}}Open your tax office’s filing site and sign in the way you sign in to your bank.{{/if}}'
  - In the filing menu, choose to fill in the form.
  - Compare the income already filled in with what you know.
  - All correct? Press the button that submits the return.
open: {url: https://www.google.com, name: Google, site: taxFiling}
steps:
  - title: Sign in
    kind: do
    open: {url: https://www.google.com, name: Google, site: taxFiling}
    sensitive: true
    text: '{{#if countrySites.taxFiling.url}}Press the key Open {{countrySites.taxFiling.address}}, then Sign in.{{else}}Press **Open google.com** and find your tax office’s filing site.{{/if}} Choose to sign in with your phone (1). Check the code (2) and confirm.'
    image:
      src: media/shared/services/login-choose.svg
      alt: 'Two pages. On the left, three ways to sign in; the middle one, with a phone, is outlined and marked 1. On the right, the code 4827 is outlined, marked 2.'
    tip: You sign in the same way as to your bank (lesson 29). The first time, the site may ask you to accept its terms.
  - title: Open the return
    kind: do
    away: true
    sensitive: true
    text: At the top, open the filing menu (1). Press the first line, the one that fills in a form (2). Then choose your yearly income tax return.
    image:
      src: media/shared/tax/tax-menu.svg
      alt: 'A website in a browser. 1: at the top, the second menu item with a down arrow is outlined. 2: in the list that opens below it, the first line is outlined.'
    tip: The menu may be called “Filing” or “Declarations”. Your income tax return may have a form code.
  - title: Check the numbers
    kind: do
    away: true
    sensitive: true
    text: The boxes already hold your income (1). Compare them with your papers. Add anything missing, or ask the tax office. Check your bank account number too; a refund goes there.
    image:
      src: media/shared/tax/tax-check.svg
      alt: 'A form in a browser with three boxes holding numbers. 1: the first box, 8 400,00, is outlined. Beside it, a sheet of paper with the same number.'
    tip: Don’t understand a number? Ask the tax office before you submit. Its phone number and question form are on its website.
  - title: See what you pay or get back
    kind: do
    away: true
    sensitive: true
    text: Press the preview button. The site shows a sum (1). The words next to it say whether you get it back or need to pay.
    image:
      src: media/shared/tax/tax-result.svg
      alt: 'A summary in a browser. 1: the large sum 145,00 is outlined. On the right, a down arrow; at the bottom, a dark and a light button.'
    tip: The button may be called “Preview”. Look up your country’s deadline to pay; filing on time usually brings a refund sooner.
  - title: Submit
    kind: do
    away: true
    sensitive: true
    text: When everything is correct, press the submit button (1). The site shows a message that the return was filed (2).
    image:
      src: media/shared/tax/tax-submit.svg
      alt: 'Two pages. On the left, at the bottom, a dark button is outlined, marked 1. On the right, a green tick, marked 2, with a button with a down arrow below it.'
    tip: Still unsure? Don’t press; an unfinished return waits for you. The button may be called “Submit”. Filed returns stay on the site.
---
The tax office never sends links to “claim your refund” and never asks for sign-in codes. Delete such an email or text message.
