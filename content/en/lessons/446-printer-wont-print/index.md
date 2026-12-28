---
# Lesson: the printer won't print; check it, restart it and cancel the stuck jobs (Windows). Not learner text.
# Translated from the Lithuanian lesson. Why: after clicking "Print" nothing happens, so people click again and again,
#   and then the printer prints everything at once or gets stuck for good. Restarting it and cancelling the waiting
#   jobs usually helps. Next door: 57 (print a document), 125 (restart the computer).
# Facts (read 2026-12-28):
# - Microsoft Support "Fix printer connection and printing problems in Windows" (updated 2026-12-17): turn the printer
#   off and unplug it, wait 30 seconds; check the USB cable, the wireless connection, paper, ink, the cover and a
#   paper jam.
# - Microsoft Support "Troubleshooting offline printer problems in Windows" (updated 2026-12-17): select the printer and
#   select Open print queue on the page that opens; click the three dots and select Cancel all if jobs are waiting.
#   A wireless printer must be on the same network as the computer.
# - The printer settings open from a search in the Start menu. Microsoft writes their name in more than one way, so
#   the lesson says "the first result". Nobody has seen where the three dots sit in the window; the drawing shows the
#   idea.
# Pictures: new wordless drawings in media/shared/printfix/. No country facts.
id: 446-printer-wont-print
status: published
unverified: "Nobody has seen the printer settings or the print queue window on a real screen; the words come from Microsoft's help"
order: 715
group: device
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "9f649f567247", practice: "6c791d2ac704"}
title: The printer won't print? Restart it and clear the queue
summary: You clicked “Print”, and the printer stays silent? Check it, restart it, and cancel the stuck jobs on the computer.
minutes: 3
recipe: how-to
level: everyday
teaches: [printer-fix]
skills: {printer-fix: Get the printer printing again}
uses: [print]
platforms: [windows]
short:
  - The printer is silent? Don't click “Print” again; the pages just pile up in the queue.
  - Check that the printer is on and has paper.
  - Turn it off, unplug it, wait 30 seconds and turn it on again.
  - Still silent? Open the print queue on the computer and cancel all the jobs.
steps:
  - title: What do you do?
    kind: read
    text: |
      You clicked “Print”, but the printer is silent. What do you do?
    compare:
      - text: I click “Print” a few more times
        why: No. All those pages wait in the queue and may come out all at once later.
        good: false
      - text: I check the printer
        why: Right. Often it's simply off, out of paper or stuck.
        good: true
  - title: Check the printer
    kind: do
    away: none
    text: See whether the printer's light is on (1) and whether there's paper in the tray (2).
    image:
      src: media/shared/printfix/check.svg
      alt: 'A printer. 1: a glowing green light on the front, outlined. 2: at the bottom, the pulled-out tray with sheets of paper, outlined.'
    tip: A red or orange light is blinking? Maybe a sheet is stuck or the ink has run out. Look at what the printer's small screen says.
  - title: Restart the printer
    kind: do
    away: none
    text: Turn the printer off and pull its plug out of the socket (1). Wait 30 seconds, plug it back in and turn the printer on.
    image:
      src: media/shared/printfix/restart.svg
      alt: 'A printer and a wall socket. 1: the printer''s plug, pulled out of the socket, outlined. Next to it, a clock.'
  - title: Open the printer settings
    kind: do
    away: true
    text: On the computer, click the Windows sign at the bottom (1) and type “printers”. At the top, click the first result (2).
    image:
      src: media/shared/printfix/search.svg
      alt: 'A computer screen with a menu open. 1: the Windows sign of four squares at the bottom, outlined. 2: the first line at the top of the menu, under the search box, with a printer sign, outlined.'
    tip: Your keyboard has a Windows key with the same sign. Press it and start typing straight away.
  - title: Open the print queue
    kind: do
    away: true
    text: Choose your printer (1), then **Open print queue** (2).
    image:
      src: media/shared/printfix/queue-open.svg
      alt: 'A settings window. 1: on the right, a line with a printer sign, outlined. 2: on the page that opens, the first line, outlined.'
      marked: [Open print queue]
  - title: Cancel the waiting jobs
    kind: do
    away: true
    text: Click the three dots (1), then **Cancel all** (2). Then print the document again.
    image:
      src: media/shared/printfix/cancel.svg
      alt: 'A print queue window with three waiting documents. 1: the three dots at the top right, outlined. 2: a line in the menu that opens, outlined.'
      marked: [Cancel all]
    tip: The queue is empty, or the printer is still silent? Restart the computer and print the document again.
---
A printer connected without a cable, over Wi-Fi? It and the computer must be connected to the same Wi-Fi. Nothing helped? Take the printer to a repair shop and say what you've already tried.

How to print a document is shown in the lesson [“Print a document”](lesson:57-print).

How to restart the computer properly is shown in the lesson [“Restart the computer the right way”](lesson:125-restart-computer).
