---
# Computer lesson: you clicked a button on a site but nothing opened, because Chrome blocked a new (pop-up) window.
#   How to allow it for one site you trust. Not learner text.
# Why: a shop's, an office's or a bank's site opens its payment, sign-in or print window separately, and Chrome blocks
#   it. People click again and again, and nothing happens. Neighbours: 452, 04.
# Facts (read 2026-12-28):
# - Chrome Help 95472: in the address bar, click the blocked pop-up sign; to see the window once, click its link;
#   to always allow, "Always allow pop-ups and redirects from [site]", then "Done". "Not all pop-ups are ads or spam."
# - Screen words from Chromium's strings: the sign "Pop-up blocked"; in the bubble "Pop-ups were blocked on this
#   page.", "Always allow pop-ups and redirects from $1", "Continue blocking", the button "Done".
# Pictures: drawings with no words (media/shared/popup/).
id: 461-allow-popup
status: published
unverified: "the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "eb4371665426", practice: "4f0ef9ea0627"}
order: 730
group: internet
reviewed: 2026-12-28
title: Nothing opens on a website? Let it open a new window
summary: You clicked a button on a website and nothing happened? Chrome may have blocked a new window. Allow new windows for that site only.
minutes: 3
recipe: how-to
level: everyday
teaches: [allow-popup]
skills: {allow-popup: Let a trusted website open a new window}
platforms: [windows, mac, chromebook]
short:
  - You clicked a button on a website and nothing opened? Look at the right end of the address bar.
  - Is there a crossed-out window sign? Then Chrome blocked a new window the site wanted to open.
  - Click the sign, choose “Always allow…” and click **Done**. Then click the site's button again.
  - Only allow a site you trust, such as your bank, a public office or a shop you buy from.
steps:
  - title: The button doesn't work?
    kind: read
    text: On a shop's website you clicked “Pay”, but nothing opened. What do you do?
    compare:
      - text: Click the button again and again
        why: It won't help. Chrome blocks the new window the site wants to open every time.
        good: false
      - text: Look at the address bar
        why: Right. If there's a crossed-out window sign, you can allow that window.
        good: true
  - title: Click the sign
    kind: do
    away: browser
    text: At the right end of the address bar, click the crossed-out window sign (1). A box opens saying pop-ups were blocked.
    image:
      src: media/shared/popup/blocked.svg
      alt: 'A browser on a laptop, showing a shop page with a blue button. 1: a crossed-out window sign at the right end of the address bar is circled.'
    tip: No sign? Then Chrome blocked nothing. Wait a few seconds and try again.
  - title: Allow this site
    kind: do
    away: browser
    text: Click the line “Always allow pop-ups and redirects from…” (1). Then click **Done** (2).
    image:
      src: media/shared/popup/allow.svg
      alt: 'The same page, with a box open on the right. 1: the first of two choices is circled, and it is chosen. 2: a blue button at the bottom right is circled.'
      marked: [Done]
    tip: Weren't expecting a new window? Leave “Continue blocking”. That's how Chrome keeps out fake ads too.
  - title: Click again
    kind: do
    away: browser
    text: On the website, click the same button again (1). Now the new window opens (2).
    image:
      src: media/shared/popup/again.svg
      alt: 'The same page. 1: a blue button on the left is circled. 2: a new window with a green button, open over the page on the right, is circled.'
---
Not every new window is an ad. But if a site shows lots of them and you weren't expecting any, better close it. To learn how to spot a trick, see [the lesson about scams](lesson:04-scams).
