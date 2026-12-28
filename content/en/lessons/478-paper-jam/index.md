---
# Translated from the Lithuanian lesson. Why: a stuck sheet stops every print, and a sheet yanked out hard tears and
#   leaves scraps inside. Next door: 446 (the printer won't print), 57 (print).
# Facts (read 2026-12-28):
# - Canon, "What to Do When Paper Is Jammed" (https://ij.manual.canon/ij/webmanual/Manual/All/PRO-310%20series/EN/NTR/ntr_t518.html):
#   "Turn off printer and unplug it"; hold the sheet with both hands and pull slowly so it doesn't tear; check for
#   torn pieces; don't touch the clear film or the white belt; if it won't come out, contact the dealer.
# - Epson, "How to Remove Jammed Paper" (https://www.epson.eu/en_EU/faq/KA-01488/contents): turn the printer off and
#   disconnect the power cable; "Remove the jammed paper gently"; don't tilt the printer, stand it on its side or
#   turn it upside down (ink may leak); check for torn pieces and the rear cover; align the paper, slide the guides
#   against its edge, don't overfill.
# - The lesson quotes no screen words: printers word their messages differently.
# Pictures: new wordless drawings in media/shared/paperjam/ (jam, off, pull, bits).
id: 478-paper-jam
status: published
order: 747
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "b71f65c46f1e", practice: "2070bc7b8ba6"}
title: Paper stuck in the printer? Turn it off and pull the sheet out slowly
summary: The printer stopped and a sheet is stuck inside? Turn the printer off, open the cover and pull the sheet slowly with both hands, so it doesn't tear. Then check that no scraps are left inside.
minutes: 3
recipe: how-to
level: everyday
teaches: [paper-jam]
skills: {paper-jam: Pull a stuck sheet out of the printer}
short:
  - Turn the printer off and pull its plug out of the wall socket.
  - Open the cover where you can see the stuck sheet.
  - Hold the sheet with both hands and pull slowly, so it doesn't tear.
  - Take out all the scraps, close the cover and turn the printer on.
  - The sheet won't come out? Don't force it; take the printer to a repair shop.
steps:
  - title: What happened?
    kind: read
    text: |
      A sheet crumpled and got stuck in the printer (1). The printer won't print until you take it out. The screen or the computer may say the paper is jammed.
    image:
      src: media/shared/paperjam/jam.svg
      alt: 'A printer with a crumpled sheet sticking out, a light blinking beside it. 1: the crumpled sheet, outlined.'
  - title: What do you do?
    kind: read
    text: |
      A crumpled sheet sticks out of the printer. What do you do?
    compare:
      - text: I yank it hard so it comes out faster
        why: No. The sheet may tear and leave scraps inside.
        good: false
      - text: I turn the printer off and pull the sheet slowly
        why: Right. Pulled slowly, a sheet doesn't tear.
        good: true
  - title: Turn the printer off
    kind: do
    away: none
    text: Press the printer's power button (1) and wait until it turns off. Then pull the power cable out of the wall socket (2).
    image:
      src: media/shared/paperjam/off.svg
      alt: 'A printer and a wall socket. 1: the printer''s power button, outlined, a finger on it. 2: the plug being pulled out of the socket, outlined.'
  - title: Pull slowly
    kind: do
    away: none
    text: Open the cover where you can see the sheet. Hold the sheet with both hands (1) and pull slowly, so it doesn't tear.
    image:
      src: media/shared/paperjam/pull.svg
      alt: 'Two hands pull a sheet out of a printer with its cover open, an arrow beside them. 1: both hands on the sheet, outlined.'
    tip: Don't turn the printer over or on its side. The sheet won't come out? Don't force it; take the printer to a repair shop.
  - title: Take out the scraps
    kind: do
    away: none
    text: Shine your phone's torch inside (1) and take out every scrap (2). Then close the cover, plug the cable back in and turn the printer on.
    image:
      src: media/shared/paperjam/bits.svg
      alt: 'A phone shining a light into an open printer, a small scrap of paper inside. 1: the phone with its torch on, outlined. 2: the scrap of paper, outlined.'
    tip: So sheets don't jam again, stack them evenly and not too many. Slide the side guides against the edge of the paper.
---
How to print a document from a computer: see the lesson [“Print a document”](lesson:57-print).
