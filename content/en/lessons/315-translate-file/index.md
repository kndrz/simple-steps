---
# Internet lesson: Google Translate on a computer translates a whole document (PDF, Word and more). Not learner text.
# Translated from the Lithuanian lesson. Why: a contract from an employer abroad, an appliance manual or an official
# letter comes as a file in another language; copying it in parts is slow, and Translate does the whole file at once.
# Facts (read 2026-12-27): Google Translate help (2534559, computer): Documents, choose the languages, Browse your
# computer, the file, Translate, Download translation; .docx, .pdf, .pptx, .xlsx up to 10 MB, PDFs up to 300 pages;
# text in images and scanned PDF pages isn't translated; not on small screens or phones.
# Next door: 152 (a page in your language), 40 (a photo and AI), 11 (before you sign), 53 (a downloaded file).
# Pictures: wordless drawings (media/shared/translatedoc/): the tabs and languages; choosing and translating the file;
# the download.
id: 315-translate-file
status: published
order: 584
group: internet
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "81ac2a267b9f", practice: "5f8eedda5feb"}
unverified: "The steps come from Google Translate's help; nobody has seen “Download translation” on a real screen"
title: A document in another language? Translate the whole file
summary: A contract, a manual or a letter came as a PDF or Word file in another language? Google Translate on a computer translates the whole file at once.
minutes: 3
recipe: how-to
level: confident
teaches: [translate-file]
uses: [find-download]
skills: {translate-file: Translate a whole document from another language}
platforms: [windows, mac, chromebook]
short:
  - Press **Open translate.google.com** below and click **Documents** at the top.
  - Choose the languages, click **Browse your computer** and choose the file.
  - Click **Translate**, then **Download translation**.
  - The translation may have mistakes. Show an important document to someone who knows the language.
open: {url: https://translate.google.com, label: translate.google.com, name: Google Translate}
steps:
  - title: Why the whole file
    kind: read
    text: An employer abroad has sent you a contract; a dozen pages in English, in a PDF file. How do you read it in your language?
    compare:
      - text: Copy the text into a translator bit by bit
        why: It works, but it's slow, and tables and sections get mixed up.
        good: false
      - text: Translate the whole file at once
        why: Right. You get the whole document in your language.
        good: true
  - title: Open the translator
    kind: do
    open: {url: https://translate.google.com, label: translate.google.com, name: Google Translate}
    text: Google Translate opens.
    there: At the top, click **Documents** (1).
    image:
      src: media/shared/translatedoc/tabs.svg
      alt: 'The translator page in a browser. 1, at the top, the third tab with a document sign is outlined.'
      marked: [Documents]
  - title: Choose the languages
    kind: do
    text: On the left, choose the document's language (1); on the right, your language (2).
    image:
      src: media/shared/translatedoc/langs.svg
      alt: 'The translator page. 1, on the left, a language list is outlined. 2, on the right, a second language list is outlined.'
    tip: Can't see the language? Click the arrow next to it and type the language's name.
  - title: Upload the file
    kind: do
    text: Click **Browse your computer** (1) and choose the file on your computer. Then click **Translate** (2).
    image:
      src: media/shared/translatedoc/upload.svg
      alt: 'The translator page. 1, on the left, in a box with a document sign, a blue key is outlined. An arrow to the right: a card with a red file sign, 2, a blue key is outlined.'
      marked: [Browse your computer, Translate]
    tip: Better not to upload documents with your ID number or bank details; the file is sent to Google.
  - title: Download the translation
    kind: do
    text: When the translation is ready, click **Download translation** (1). The file goes to your downloads folder.
    image:
      src: media/shared/translatedoc/download.svg
      alt: 'The translator page. A card with a red file sign and a green line. 1, on the right, a wide blue key is outlined.'
      marked: [Download translation]
---
It translates .docx, .pdf, .pptx and .xlsx files up to 10 MB, and PDFs up to 300 pages. Text in photos and scanned pages stays untranslated.

The translation may have mistakes. Before you sign an important contract, show it to someone who knows the language, or ask AI. [“Before you sign a contract, ask AI”](lesson:11-explain-document) shows how. To find the downloaded translation, see [“Find a downloaded file”](lesson:53-find-download).
