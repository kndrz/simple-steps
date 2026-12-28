---
# Internet lesson: a website's window about cookies – what to press so ads don't follow you. Not learner text.
# This is the general version every fork starts from: it names no country and no regulator.
# Why: almost every website first shows a window about cookies. People don't know they can say no, press "Accept all",
# and ads follow them around the internet. Saying no takes two presses.
# Next door: lesson 130 (delete history and cookies), lesson 89 (private window).
# Facts (read 2026-12-27):
# - A cookie is a small text file saved on your device; some are needed for a site to work and need no consent,
#   analytics cookies can be refused; clearing the browser's history removes them all (the EU's own site,
#   https://european-union.europa.eu/cookies_en).
# - The EDPB cookie banner taskforce report (2023-01-18, paragraphs 8 and 34,
#   https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf): most
#   authorities see no reject option on any layer as an infringement; withdrawing consent must be as easy as giving
#   it (GDPR art. 7(3)). Where a law says so is a fact of one country (step 2 tip).
# - Real keys differ: "Reject non-essential" (chatgpt.com), "Reject all" (google.com), "Reject" (copilot.com):
#   locales/en.json › meta.cookieWindows. So step 3 names several.
# - The key to say no is often less bright than "Accept", so the picture draws it white with an outline.
# - Necessary cookies can't be switched off (a grey, locked switch); others are sometimes already on, so step 4 asks
#   to turn off those that are on, and the picture shows the switches as the learner finds them.
# Pictures: wordless drawings shared by every language and device (media/shared/cookies/): a browser window with a
# site and the cookie window at the bottom – a blue key to agree, a white key with a blue outline to say no, an
# underlined settings link; the same page without the window; a settings window with four switches (the first on and
# locked, the second off, two on) and a blue key to save.
id: 257-cookie-window
status: published
order: 526
group: internet
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "107ade3b0da8", practice: "7a7f144f4cfd"}
countryChecked: [step 2 tip]
title: A website asks about cookies? What to press
summary: Almost every website first shows a window about cookies. You can say no – the site still works, but won't let ad companies track you.
minutes: 3
recipe: how-to
level: everyday
teaches: [cookie-window]
skills: {cookie-window: Say no to cookies a website doesn't need}
platforms: [android, iphone, windows, mac, chromebook]
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 2 tip: the rule on taking consent back
short:
  - A website first shows a window about cookies? You can agree, but you can also say no. The site usually works just the same.
  - Look for **Reject all**, **Reject** or **Necessary only**.
  - No such key? Press **Settings**, turn off the switches that are on, and press **Save**.
  - Agree to all, and you let the site and ad companies track what you look at.
steps:
  - title: The cookie window
    kind: read
    text: Cookies are small files a website saves on your device. Some are needed for the site to work, for example to keep items in your basket. Others count your visits and show ads that follow you around.
    example:
      got:
        from: The site's window
        text: 'We use cookies to make the site work and to show you ads picked for you. Accept all · Reject all · Settings'
  - title: Three keys
    kind: spot
    text: The words differ, but the keys come in three kinds. **Accept all** (1) lets the site and ad companies track you. **Reject all** (2) keeps only the necessary cookies. **Settings** (3) lets you choose yourself.
    image:
      src: media/shared/cookies/window.svg
      alt: 'A website with a window about cookies at the bottom. 1 – a blue key is circled. 2 – a white key with a blue outline is circled. 3 – an underlined link on the right is circled.'
    tip: In many countries the law says taking your yes back must be as easy as giving it.
  - title: Say no
    kind: do
    away: browser
    text: In a new tab, open a news or shop website. In the cookie window, press **Reject all** (1), **Reject** or **Necessary only**. The window goes away, and the site works.
    image:
      src: media/shared/cookies/reject.svg
      alt: 'Two websites. 1 – on the left, in the cookie window, a white key with a blue outline is circled. On the right, the same site without the window.'
      marked: [Reject all, Reject, Necessary only]
    tip: No window? This site already remembers your choice, or doesn't ask about cookies. Try another site.
  - title: No key to say no?
    kind: do
    away: browser
    text: Press **Settings** (1). Turn off the switches that are on (2). Then press **Save** (3).
    image:
      src: media/shared/cookies/settings.svg
      alt: 'Two websites. 1 – on the left, an underlined link in the cookie window is circled. On the right, a settings window: 2 – two switches that are on, 3 – a wide blue key at the bottom, both circled.'
      marked: [Settings, Save]
    tip: The first switch can't be turned off – those are the necessary cookies, and the site won't work without them. The key may also be called “Confirm my choices”.
---
Changed your mind? Many websites have a link about cookies at the bottom of the page, where you can change your choice. Or clear your browser's cookies ([lesson 130](lesson:130-delete-history)) – next time, the site asks again.
