---
# Computer lesson: a word underlined with a red wavy line – fix it, add it to the dictionary, switch spell check on
#   in Chrome. Not learner text.
# Why: when you write an email or fill in a form, the red line worries people or goes unexplained, and fixing it
#   takes two clicks. Lesson 208 teaches autocorrect on a phone; this one is for a computer.
# Facts (read 2026-12-28):
# - ChromeOS help 177875: right-click the word to get "Add to dictionary"; suggested words are at the top of the menu.
# - Chrome help 12027911: More > Settings > Languages, section "Spell check", switch "Check for spelling errors when
#   you type text on web pages". The checking comes from the system (Windows 8 and later: Windows; Mac: macOS;
#   ChromeOS and Linux: Chrome). On a Chromebook the switch is in the system settings (177875), so step 4 is for
#   Windows and Mac only.
# Pictures: wordless drawings (media/shared/spell/).
id: 392-spell-check
status: published
unverified: "on Windows and a Mac the menu line “Add to dictionary” may have another name"
translatedFrom: {lang: lt, source: "e790230086d7", practice: "8eac24b9ed80"}
order: 661
group: device
reviewed: 2026-12-28
title: A word underlined in red? Fix it in two clicks
summary: A red wavy line marks a word the browser doesn't know. Right-click it and choose the right one.
minutes: 3
recipe: how-to
level: everyday
teaches: [spell-check]
uses: [type-text, mouse-touchpad]
skills: {spell-check: Fix a word underlined in red}
platforms: [windows, mac, chromebook]
short:
  - A red wavy line under a word means the browser doesn't know it. Usually it's a spelling mistake.
  - Right-click the word and choose the right one at the top of the menu.
  - Your name underlined? Choose “Add to dictionary” – the browser won't underline it again.
  - No lines at all on Windows or a Mac? In Chrome's settings, under “Languages”, switch spell check on.
steps:
  - title: What the red line means
    kind: read
    text: When you write an email or fill in a form, the browser checks your spelling. It underlines words it doesn't know with a red wavy line. The person you write to won't see the line – only you do.
    image:
      src: media/shared/spell/underline.svg
      alt: 'A computer screen with an email being written. A red wavy line under the first word of a line of text.'
  - title: Fix the word
    kind: do
    away: true
    text: Right-click the underlined word (1). At the top of the menu, choose the right word (2) – it replaces the wrong one.
    image:
      src: media/shared/spell/menu-computer.svg
      alt: 'A computer screen with an email being written. 1 – the underlined word with the mouse pointer, circled. 2 – the first line at the top of the menu that opens, circled.'
    tip: The right word isn't in the menu? Delete the word and type it again.
  - title: A name isn't a mistake
    kind: do
    away: true
    text: The browser also underlines names and rare words. Right-click such a word and choose **Add to dictionary** (1).
    image:
      src: media/shared/spell/dictionary-computer.svg
      alt: 'A computer screen with an email being written. The mouse pointer on the underlined word. 1: in the menu that opens, a line with a book sign is circled.'
      marked: [Add to dictionary]
    tip: You don't have to add it – the line doesn't bother anyone.
  - title: No lines at all
    kind: do
    away: true
    only: [windows, mac]
    text: In Chrome, click the three dots, then “Settings” and **Languages** on the left (1). Under “Spell check”, turn on the switch (2).
    image:
      src: media/shared/spell/settings-computer.svg
      alt: 'A computer screen with the browser settings. 1 – in the list on the left, a line with a globe sign, circled. 2 – on the right, a line with a switch that is off, circled.'
      marked: [Languages]
---
Spell check misses a word that's spelled right but is the wrong word. Read an important email yourself before you send it. On a phone, the keyboard corrects words – see [its own lesson](lesson:208-autocorrect).
