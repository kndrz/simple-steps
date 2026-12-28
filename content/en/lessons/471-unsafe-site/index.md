---
# Safety lesson: Chrome's red "Dangerous site" page and its "Your connection is not private" page: go back.
#   Not learner text.
# Why: a scammer's link in a text or an email leads to a site Chrome already knows is dangerous; people look for a way
#   to get in anyway, because the message rushes them. Neighbours: 452 (dangerous file), 462 (unknown program),
#   174 (public Wi-Fi).
# Facts (read 2026-12-28):
# - Chrome Help 99020 ("Manage warnings about unsafe sites"): the red warning "Dangerous site" means don't visit the
#   site. Going on anyway is "Details", then "Visit this unsafe site"; the page says this "isn't recommended". The help
#   doesn't name the key that goes back, so the lesson doesn't either.
# - Chrome Help 95669: the error "Your connection is not private"; on a Wi-Fi network in a cafe or an airport, sign in
#   to the network's page first, then try again.
# Pictures: drawings with no words (media/shared/unsafesite/), colours and layout as in Chrome's warnings.
id: 471-unsafe-site
status: published
unverified: "the warning pages are drawn from the help pages, not from screenshots"
translatedFrom: {lang: lt, source: "f68e079467f7", practice: "0f4eb66774f4"}
order: 740
group: safe
reviewed: 2026-12-28
title: A red warning in the browser? Go back
summary: Instead of the website, Chrome showed a red “Dangerous site” page or the words “Your connection is not private”? Don't go on, even if the message rushes you.
minutes: 2
recipe: stay-safe
level: everyday
teaches: [unsafe-site-warning]
uses: [spot-scam]
skills: {unsafe-site-warning: Heed the browser's warning about a dangerous site}
platforms: [windows, mac, chromebook]
short:
  - A red “Dangerous site” page means the site may steal passwords or card details.
  - “Your connection is not private” means others may see what you type.
  - Click the big button on the right, and the browser goes back. Then close the tab.
  - Don't click “Details” or “Visit this unsafe site”.
steps:
  - title: Why the browser stops you
    kind: read
    text: Chrome checks websites. If a site steals passwords or spreads harmful programs, Chrome shows a warning instead.
    compare:
      - text: Look for a way to get to the site anyway
        why: That's exactly what scammers want. The message rushes you so you don't stop to think.
        good: false
      - text: Go back and close the tab
        why: Right. If the matter is real, you'll sort it out another way.
        good: true
  - title: The red page
    kind: spot
    text: The whole page is red, with a warning sign and the words “Dangerous site” at the top (1). Chrome stops sites already caught cheating this way.
    image:
      src: media/shared/unsafesite/danger.svg
      alt: 'A browser showing a red page. 1 – the white warning triangle and the heading are circled. At the bottom, a small button on the left and a white button on the right.'
  - title: The connection is not private
    kind: spot
    text: A white page with a red triangle and the words “Your connection is not private” (1). The address bar shows a red warning (2). Others may see what you type here.
    image:
      src: media/shared/unsafesite/private.svg
      alt: 'A browser showing a white page. 1 – the red triangle and the heading are circled. 2 – a red sign at the start of the address bar is circled.'
    tip: In a cafe or an airport? First sign in to their Wi-Fi. Sometimes the warning then goes away.
  - title: Go back
    kind: do
    away: browser
    text: Click the big button on the right (1), and the browser goes back. Then close that tab.
    image:
      src: media/shared/unsafesite/back.svg
      alt: 'The same red page. 1 – the white button at the bottom right is circled.'
    warning: Don't click “Details” or “Visit this unsafe site”. Google itself doesn't recommend it.
    tip: Does the warning appear on a site you trust, such as your bank's? Don't go on. Type its address yourself, or phone the bank.
---
The browser blocked a download? [Leave it blocked](lesson:452-dangerous-download). Not sure a message is real? [Here's how to spot scammers](lesson:04-scams).
