---
# Facts checked 2026-12-14 (not learner text): this website's own screens (src/pages/[...lang]/save.astro,
# progress.astro), its button words (locales/en.json) and the login email (content/en/emails/login-code.txt).
# needs: the steps exist only where logging in is switched on (site.config.yaml > features.emailCodeLogin).
# While it is off, the site shows the short version only.
# Translators: the bold button words are this website's own; copy them from your locales/<lang>.json
# (nav.progress, progress.save, save.send, save.check ...). A unit test compares them.
id: 02-save-progress
status: published
translatedFrom: {lang: lt, source: "248b462f38e1", practice: "4e81252c4e07"}
order: 2
group: internet
title: How to continue on another phone or computer
summary: You log in with a 6-digit code from an email, with no password. Your finished lessons appear there too.
minutes: 10
recipe: how-to
level: everyday
teaches: [login-code]
uses: [email-address]
needs: emailCodeLogin
short:
  - Your progress is already saved on this device, by itself. You need no account for that.
  - "{{#if features.emailCodeLogin}}You only need to log in to continue on another phone or computer.{{else}}Logging in is not available on this website yet. For now, open [**My progress**](tab:progress) › **Print my progress card**: print the card or send yourself its link. On another phone, scan the card's code; on a computer, open the link: your progress moves over.{{/if}}"
  - "{{#if features.emailCodeLogin}}There is no password. You type your email address and get a 6-digit code by email.{{else}}Your progress is not kept on our server: only on this device and on your card.{{/if}}"
explain:
  image: media/shared/explain/same-bookmark.svg
  alt: Two open books on two stands. Both have the same yellow bookmark in the same place, joined by a dotted line. Between them, a person holds an envelope.
  lines:
    - Your progress is a bookmark in the book you read here.
    - '{{#if features.emailCodeLogin}}Log in on another phone or computer: the same bookmark is there.{{else}}Your progress card takes the same bookmark to your other phone or computer.{{/if}}'
    - "{{#if features.emailCodeLogin}}The website finds it by your email address. No password needed.{{else}}On the other device, scan the card's code or open its link. No account needed.{{/if}}"
steps:
  - title: Your progress is already saved on this device
    kind: read
    text: |
      The website remembers by itself which lessons you finished. A finished lesson is marked **Done** in the list.
    image:
      src: media/en/02-save-progress/1.webp
      alt: The list of lessons. The first lesson has a green tick and the word “Done”. An arrow points at that word.
  - title: Open “My progress”
    kind: do
    text: |
      Press [**My progress**](tab:progress). It opens in a new tab, and this lesson stays in its own tab.

      To come back here, choose this lesson's tab. On a phone, first press the square with a number (iPhone: two squares, or ⋯ and “All Tabs”).
    image:
      src: media/en/02-save-progress/2.webp
      alt: This step of the lesson. An arrow points at the link “My progress” in its text.
      marked: [My progress]
  - title: Choose saving with your email
    kind: do
    text: |
      The page shows your lessons. Below them is the part **Continue on another device**.

      There, press **Save my progress with my email**.
    image:
      src: media/en/02-save-progress/3.webp
      alt: The part “Continue on another device” of the page “My progress”. An arrow points at the button “Save my progress with my email”.
      marked: [Save my progress with my email]
      unmarked: {Continue on another device: shown}
  - title: Type your email address
    kind: do
    inTab: Save my progress
    text: |
      In the **Your email address** field (1), type your address. Check every letter.

      Press **Send me the code**.
    image:
      src: media/en/02-save-progress/4.webp
      alt: The page “Save my progress”. An email address is typed in the field marked 1. An arrow points at the button “Send me the code”.
      marked: [Your email address, Send me the code]
    tip: No email address yet? The lesson “Create an email address” makes one; then come back here.
  - title: Find the email with the code
    kind: do
    sensitive: true
    away: true
    text: |
      Open your email. Find the newest message from “{{site.name}}”. Not there? Look in the “Spam” folder.

      The message has 6 numbers: that is your code. It works for a few minutes only, and only once.
    image:
      src: media/en/02-save-progress/5.webp
      alt: An email from this website. The 6 big numbers in the middle of the message, the login code, are circled. At its end, the link for another phone or computer.
    explain:
      diagram: flow
      parts:
        - globe
        - {show: mail, look: blue}
        - {show: ticket, look: amber}
        - {show: door-open, mark: tick}
      alt: 'From left to right: a globe for the website, your envelope in blue, a yellow ticket, and an open door with a green tick.'
      lines:
        - The code is a ticket for one entry.
        - 'The website drops it into your letter box: your email.'
        - Only you can open that box, so the ticket proves it is you.
        - It expires in minutes. Whoever holds it gets in as you.
    warning: Type the code only on this website, and never tell it to anyone.
  - title: Type the code
    kind: do
    sensitive: true
    text: |
      Type the 6 numbers from the message in the field **The code from the email (6 numbers)** (1).

      Press **Check the code**. You will see the words “Done. Your progress is saved.”
    image:
      src: media/en/02-save-progress/6.webp
      alt: The page “Type the code from the email”. 6 numbers are typed in the field marked 1. An arrow points at the button “Check the code”.
      marked: [The code from the email (6 numbers), Check the code]
    tip: Still no email? Press **Send a new code**.
  - title: Continue on another device
    kind: read
    text: |
      On another phone or computer, open the email from “{{site.name}}” and press the link at its end. Do steps 4 to 6 there with the same address. Your finished lessons appear there too.

      Not your own computer? When you finish, open **My progress**, press **My account**, then **Log out on this device**.
    image:
      src: media/en/02-save-progress/7.webp
      alt: The email from this website, at its end. An arrow points at the link for another phone or computer.
---
Many websites log you in this way: you type your email address and get a short code.
