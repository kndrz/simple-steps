---
# Device lesson: tomorrow's weather through a search on the phone. Not learner text.
# Why: an everyday question (will it rain tomorrow, what to wear, can I work outside); a search shows the forecast
# without any app.
# Facts (2026-12-25): a Google search for “weather” and a town shows a forecast card: today at the top, a row of days
# below, hours with the chance of rain. An iPhone also has its own Weather app. The card's layout changes, hence
# unverified:.
# A fork: use your language's word for weather in the example search.
# Pictures: drawings without words, shared by every language (media/shared/weather/): the search box and the
# keyboard's search key (enlarged); the forecast card with a sun and a row of days (enlarged), the second day chosen; the row of hours with
# rain signs and blue numbers under them, an arrow to the right. No words, every text is a bar.
id: 86-weather
status: published
translatedFrom: {lang: lt, source: "a602631508ab", practice: "4c713ca97424"}
order: 314
group: life
reviewed: 2026-12-25
unverified: "The search's forecast card is drawn in general; nobody checked its layout on a real phone"
title: Check tomorrow's weather
summary: Rain or not? Type “weather” and your town; the phone shows tomorrow's forecast hour by hour.
minutes: 2
recipe: how-to
level: start
teaches: [weather]
skills: {weather: Check the weather forecast}
platforms: [android, iphone]
short:
  - Below, press **Open google.com** and type “weather” and your town.
  - Under today's weather, press tomorrow.
  - Slide the hours; the number with % shows the chance of rain.
open: https://www.google.com
steps:
  - title: Search for the weather
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: Press **Open google.com**; the search opens in a new tab. There, type “weather” and your town (1) and press the search key (2).
    image:
      src: media/shared/weather/weather-search.svg
      alt: 'A phone with a search. 1, at the top, the search box, outlined. On the right, the bottom right corner of the keyboard enlarged: 2, the blue search key, outlined.'
  - title: Choose tomorrow
    kind: do
    text: At the top you see today's weather. Below is a row of days; press the second one, tomorrow (1).
    image:
      src: media/shared/weather/weather-days.svg
      alt: 'A phone with a forecast. On the right, the row of days enlarged: 1, the second day, outlined.'
    tip: An iPhone also has the Weather app; there the days are listed one under another.
  - title: Look at the hours
    kind: do
    text: Slide the row of hours (1) to the left with your finger. The number with % under an hour is the chance of rain.
    image:
      src: media/shared/weather/weather-hours.svg
      alt: 'A phone with a forecast. 1, the row of hours with rain signs and blue numbers under them, outlined.'
    tip: No % shown? Press “Precipitation” above the hours. 70% or more? Take an umbrella.
---
Tomorrow's forecast is usually right. A week ahead, it's only a guess.
