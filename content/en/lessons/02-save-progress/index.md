---
# Facts checked 2026-12-14 (not learner text): this website's own screens (src/pages/[...lang]/save.astro,
# progress.astro), its button words (locales/en.json) and the login email (content/en/emails/login-code.txt).
# needs: the steps exist only where logging in is switched on (site.config.yaml > features.emailCodeLogin).
# While it is off, the site shows the short version only.
# Translators: the bold button words are this website's own; copy them from your locales/<lang>.json
# (nav.progress, progress.save, save.send, save.check ...). A unit test compares them.
id: 02-save-progress
status: published
translatedFrom: {lang: lt, source: "182462e52969"}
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
  - "{{#if features.emailCodeLogin}}You only need to log in to continue on another phone or computer.{{else}}Logging in is not available on this website yet. For now, print a progress card: [**My progress**](tab:progress) › **Print my progress card**. With it, you continue on another device.{{/if}}"
  - "{{#if features.emailCodeLogin}}There is no password. You type your email address and get a 6-digit code by email.{{else}}For now, your progress is sent nowhere.{{/if}}"
  - "{{#if features.emailCodeLogin}}Type the code only on this website. Never tell it to anyone, whoever asks.{{else}}Once logging in is available, this lesson shows how to do it.{{/if}}"
explain:
  image: media/shared/explain/same-bookmark.svg
  alt: Two open books on two stands. Both have the same yellow bookmark in the same place, joined by a dotted line. Between them, a person holds an envelope.
  lines:
    - Your progress is a bookmark in the book you read here.
    - '{{#if features.emailCodeLogin}}Log in on another phone or computer: the same bookmark is there.{{else}}Once logging in is available, the same bookmark is on your other phone or computer too.{{/if}}'
    - "{{#if features.emailCodeLogin}}The website finds it by your email address. No password needed.{{else}}Then the website will find it by your email address, with no password.{{/if}}"
steps:
  - title: Your progress is already saved on this device
    kind: read
    text: |
      The website remembers by itself which lessons you finished. A finished lesson is marked **Done** in the list.

      You only log in when you want to continue on another phone or computer.
    image:
      src: media/en/02-save-progress/1.webp
      alt: The list of lessons. The first lesson has a green tick and the word “Done”. An arrow points at that word.
  - title: Open “My progress”
    kind: do
    text: |
      Press [**My progress**](tab:progress). That page opens in a new tab, and this lesson stays open in its own tab.

      Do the next steps in that tab. To come back here, choose this lesson's tab, as in lesson 0.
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
  - title: Type your email address
    kind: do
    text: |
      In the field **Your email address** (1), type your address. Check every letter.

      Press **Send me the code**. You need no password here.
    image:
      src: media/en/02-save-progress/4.webp
      alt: The page “Save my progress”. An email address is typed in the field. An arrow points at the button “Send me the code”.
      marked: [Your email address, Send me the code]
    tip: No email address yet? [Make one first](lesson:01-email).
  - title: Find the email with the code
    kind: do
    away: true
    text: |
      Open your email. Find the newest message from “{{site.name}}”.

      The message has 6 numbers: that is your code. It works for a few minutes only, and only once.
    image:
      src: media/en/02-save-progress/5.webp
      alt: An email from this website. The 6 big numbers in the middle of the message, the login code, are circled.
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
    warning: Never tell the code to anyone, not even on the phone. This website never calls you. Type the code only in its field.
  - title: Type the code
    kind: do
    text: |
      Go back to the tab where you asked for the code. Type the 6 numbers from the message in the field (1), **The code from the email (6 numbers)**.

      Press **Check the code**. You will see the words “Done. Your progress is saved.”
    image:
      src: media/en/02-save-progress/6.webp
      alt: The page “Type the code from the email”. 6 numbers are typed in the field. An arrow points at the button “Check the code”.
      marked: [The code from the email (6 numbers), Check the code]
    tip: Still no email? Look in the “Spam” folder of your email, or press **Send a new code**.
  - title: Continue on another device
    kind: read
    text: |
      On another phone or computer, open this website and do these steps again with the same email address. Your finished lessons appear there too.
    image:
      src: media/en/02-save-progress/7.webp
      alt: The part “My account” of the page “Save my progress”. The button “Log out on this device” is circled.
    tip: In the picture, the button **Log out on this device** is circled. You do not need to press it on your own phone or computer.
    warning: Not your own computer? When you finish, open **My progress**, press **My account**, then **Log out on this device**.
---
Many websites log you in this way: you type your email address and get a short code. Here you can try it without any risk.
