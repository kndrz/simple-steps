---
# Computer lesson: add up numbers in Google Sheets (a spreadsheet) and put the total in with a formula. Not learner text.
# Why this lesson: material costs for a job, a holiday budget or the month's bills take long by hand and are easy to
# get wrong; a free spreadsheet in the browser adds them up and recalculates when a price changes. Lesson 151 is the model.
# Facts (read 2026-12-27): Google Sheets help, "View the sum & average of cells"
# (https://support.google.com/docs/answer/66032): "Highlight the cells you want to calculate. In the bottom right, you'll
# see "Sum: total." To see more calculations, click Sum." The address sheets.new opens a new spreadsheet.
# Function names: Sheets shows them translated in 21 languages besides English (https://support.google.com/docs/answer/58515),
# Spanish, German, French and Polish among them. Fork: check how your language writes SUM, and change the formula to match.
# Pictures: drawings without words, shared by every language (media/shared/sheets/).
id: 267-sheet-sum
status: published
order: 536
group: device
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "b626d9ca8deb", practice: "ca4cf1ba127d"}
title: Add up costs in a spreadsheet
summary: Material costs, a holiday budget or the month's bills? Put them in a free Google spreadsheet and it adds them up for you.
minutes: 5
recipe: how-to
level: everyday
teaches: [sheet-sum]
skills: {sheet-sum: Add up numbers in a spreadsheet}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - Press **Open sheets.new** below. An empty spreadsheet opens in a new tab.
  - List what you bought in one column, and the prices in the next.
  - Select the prices, and their total shows at the bottom right.
  - To keep the total in the sheet, type =SUM(B1:B3) in the cell under the prices.
open: https://sheets.new
steps:
  - title: Open an empty spreadsheet
    kind: do
    open: {url: https://sheets.new, name: Google Sheets}
    text: Press **Open sheets.new**. Google Sheets opens with an empty spreadsheet (1).
    there: It asks you to sign in? Sign in to your Google Account, as for Gmail.
    image:
      src: media/shared/sheets/sheets-open.svg
      alt: 'A browser with an empty spreadsheet. 1, empty cells, outlined; the first one, at the top left, is selected in blue.'
      marked: [Open sheets.new]
  - title: List what you bought and the prices
    kind: do
    text: 'In the first column (1), type what you bought: tiles, adhesive, grout. Press Enter after each. Then click the cell next to “tiles” and type the prices the same way: 120, 35, 18 (2).'
    image:
      src: media/shared/sheets/sheets-type.svg
      alt: 'A spreadsheet. 1, three words in the first column, outlined. 2, the numbers 120, 35 and 18 in the second column, outlined.'
    tip: Typed in the wrong cell? Click it and type again; the old text goes.
  - title: See the total
    kind: do
    text: Click 120, then hold down Shift and click 18. All the prices are selected (1). Their total, 173, shows at the bottom right (2).
    image:
      src: media/shared/sheets/sheets-select.svg
      alt: 'A spreadsheet. 1, three selected numbers in the second column, outlined. 2, at the bottom right, a box with the number 173, outlined.'
    tip: Click the total to see the average, the smallest and the largest number too.
  - title: Put the total in the sheet
    kind: do
    text: Copy the formula. Click the cell under 18 (1), press Ctrl+V (on a Mac, Cmd+V), then Enter.
    prompt: '=SUM(B1:B3)'
    image:
      src: media/shared/sheets/sheets-sum.svg
      alt: 'A spreadsheet with three prices. 1, under them, a cell with the number 173, outlined.'
    tip: Change any price, and the total updates by itself.
---
The spreadsheet saves itself. To rename it, click its name at the top left. You'll find it again at sheets.google.com.
