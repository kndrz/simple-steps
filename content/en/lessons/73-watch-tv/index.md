---
# Services lesson: a missed show on the public broadcaster's site. Not learner text.
# Why: people miss their shows; the Lithuanian broadcaster's video site is free with no sign-in.
# Facts (the Lithuanian broadcaster's video site, read 2026-12-25 as text, not opened in a browser): its menu has
# search, live, schedule, a list of shows, films and series; no sign-in asked; there is an app. How the schedule
# shows earlier days was not seen, hence unverified:. The lt file names the site and its words.
# The Open key opens site.config.yaml › countrySites › publicTv; a fork names its own broadcaster there, and
# its menu word for the schedule in step 3's tip (country:).
# Pictures: drawings without words, shared by every language (media/shared/tv/*.svg); pages without a device frame, so they fit a phone and a computer.
id: 73-watch-tv
status: published
translatedFrom: {lang: lt, source: "6eacefa41f9f", practice: "63011f427532"}
order: 302
group: services
reviewed: 2026-12-25
unverified: "The site was read only as text: no one has seen the search, the player or the schedule of earlier days on a real screen"
title: Watch a show you missed online
summary: Missed your favourite show? On the public broadcaster's site you can watch it for free, when it suits you.
minutes: 3
recipe: how-to
level: everyday
teaches: [watch-tv-online]
skills: {watch-tv-online: Watch a show on the broadcaster's site}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - '{{#if countrySites.publicTv.url}}Open {{countrySites.publicTv.name}}, the public broadcaster''s video site.{{else}}Open the public broadcaster''s video site.{{/if}}'
  - Press the magnifying glass and type the show's name.
  - Press the triangle, then press the four corners, and the picture fills the screen.
  - The site is free and doesn't ask for a card.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: the name of the schedule in the broadcaster's menu
countryChecked: [step 3 tip]
steps:
  - title: Find the show
    kind: do
    open: {url: https://www.google.com, name: Google, site: publicTv}
    text: '{{#if countrySites.publicTv.url}}Open {{countrySites.publicTv.name}}.{{else}}Open Google and find your public broadcaster''s video site.{{/if}} At the top, press the magnifying glass (1). Type the show''s name and press it in the list (2).'
    image:
      src: media/shared/tv/tv-search.svg
      alt: 'Two screens of a video site. 1, at the top right, a magnifying glass, outlined. 2, under the search box, the first show with a triangle, outlined.'
    tip: Usually you don't need to sign in. The menu also lists all the shows.
  - title: Play it and make it bigger
    kind: do
    text: Press the triangle on the picture (1). To fill the screen, press the four corners at the bottom right (2).
    image:
      src: media/shared/tv/tv-play.svg
      alt: 'A page of the site with a dark picture. Beside it, the picture enlarged: 1, a white circle with a triangle, outlined. Below, the bottom of the picture while it plays, enlarged: 2, on the right, a sign of four corners, outlined.'
    tip: The same corners take you back. On a phone, turn it on its side for an even bigger picture.
  - title: Missed it? Look by day
    kind: do
    text: Don't remember the name? At the top, press the menu (1) and open the schedule. Choose the day (2) and press the show at its time (3).
    image:
      src: media/shared/tv/tv-schedule.svg
      alt: 'The site''s schedule. Beside it, its top part enlarged: 1, at the top, the menu sign, three lines, outlined. 2, in the row of days, the second one, blue, outlined. 3, in the list, a show with a triangle, outlined.'
    tip: The schedule is in the site's menu. Not every show stays on the site; some can only be watched live.
---
The site is free. If someone asks for a card “to watch a show”, it isn't the broadcaster.
