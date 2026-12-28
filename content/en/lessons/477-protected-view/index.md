---
# Translated from the Lithuanian lesson. Why: Word opens files from emails and the internet in Protected View, and
#   people think the document is broken or locked. It is also a guard against viruses in files, so the button is not
#   always worth pressing. Next door: 243 (open an attachment).
# Facts (read 2026-12-28):
# - Microsoft, "What is Protected View?" (https://support.microsoft.com/office/what-is-protected-view-d6f09ac7-e6b9-4495-8e43-2bbcdbcb6653,
#   read in Lithuanian): files from the internet and other possibly unsafe places open read-only; the yellow message
#   bar says to be careful, as files from the internet can contain viruses, and that staying in Protected View is
#   safer unless you need to edit; "Enable Editing" is on the bar. A red bar means a problem was found in the file,
#   and editing may be dangerous; it offers "Edit Anyway".
# - Microsoft, "Enable editing in your document" (https://support.microsoft.com/en-us/word/enable-editing-in-your-document).
# - Microsoft, "Macros from the internet are blocked by default in Office"
#   (https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked): macros in files from the
#   internet are a common way in for viruses, hence the tip not to enable them.
# Pictures: new wordless media/shared/protview/bar.svg, enable.svg, red.svg.
id: 477-protected-view
status: published
unverified: "nobody has seen Word's bar in Lithuanian; its words come from Microsoft's help page"
order: 746
group: internet
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "5eb25d6c28e8", practice: "b5fbad9e5212"}
title: Can't type in a document from an email? Enable editing if you know the sender
summary: Word opened a document from an email read-only, with a yellow bar on top? That protects the computer from viruses. Know the sender and expected the file? Click Enable Editing. Only read a stranger's file.
minutes: 2
recipe: how-to
level: everyday
teaches: [protected-view]
skills: {protected-view: Edit a Word document that came by email}
uses: [open-attachment]
platforms: [windows]
short:
  - Word opens files from emails and the internet read-only; that protects you from viruses.
  - Know the sender and expected the document? In the yellow bar, click **Enable Editing**.
  - An unexpected email? Only read the document, and if in doubt, call the sender.
  - A red bar? Close the file and ask for it to be sent again.
steps:
  - title: What is this?
    kind: read
    text: |
      Word opens a document from an email or the internet in Protected View. A yellow bar shows on top (1), and you can't type. This protects the computer from viruses hidden in files.
    image:
      src: media/shared/protview/bar.svg
      alt: 'A Word window. Under the row of buttons, a yellow bar with a shield sign, lines of text and a white button on the right. 1: the yellow bar, outlined.'
  - title: What do you do?
    kind: read
    text: |
      A company you don't know sends an email, “Invoice to pay”, with a document attached. It opens with a yellow bar. What do you do?
    compare:
      - text: I click “Enable Editing” to see everything
        why: No. You see everything now; once you enable editing, a virus hidden in the file could start.
        good: false
      - text: I only read it, and if in doubt, I call the company
        why: Right. Reading is safe; find the company's number yourself, not in the email.
        good: true
  - title: Enable editing
    kind: do
    away: true
    text: Know the sender and expected this document? In the yellow bar, click **Enable Editing** (1). The bar goes away, and you can type.
    image:
      src: media/shared/protview/enable.svg
      alt: 'The same Word window. 1: the white button at the right of the yellow bar, outlined.'
      marked: [Enable Editing]
    tip: Then the bar offers to enable macros or content? Don't click it; a letter or an invoice doesn't need it.
  - title: A red bar?
    kind: do
    away: true
    text: A red bar means Word found a problem in the file. Don't click “Edit Anyway”; close the file (1) and ask the sender to send it again.
    image:
      src: media/shared/protview/red.svg
      alt: 'A Word window with a red bar holding a circle with a cross and lines of text. 1: the close cross at the top right of the window, outlined.'
---
How to open a file sent by email: see the lesson [“Open a file sent by email”](lesson:243-open-attachment).
