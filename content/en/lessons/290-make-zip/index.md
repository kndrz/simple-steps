---
# Computer lesson: put several files into one ZIP and send it. Not learner text.
# Why: 15 photos for the insurer, several invoices for the accountant. Attaching them one by one takes time and one is
#   easy to miss; one ZIP is one attachment. Lesson 131 (open a ZIP) is the reverse; 51 (attach a file) and 53 (find a
#   download) are next door.
# Facts (read 2026-12-27):
# - Windows (Microsoft support, help 14200): "Show more options" > "Send to" > "Compressed (zipped) folder"; on Windows 10
#   the menu shows "Send to" straight away. Newer Windows 11 menus also have "Compress to" (Windows Central), but the
#   "Send to" route works on both.
# - Mac (Apple, "Compress and uncompress files", mchlp2528): "Control-click it, then choose Compress"; compressing
#   several items makes a file called Archive.zip.
# - Chromebook (https://support.google.com/chromebook/answer/1700055): press Ctrl and select each file, right-click the
#   selected files, choose "Zip".
# - The Windows words were not seen on a real screen - see unverified.
# Pictures: wordless drawings, like lesson 131's (media/shared/makezip/).
id: 290-make-zip
status: published
unverified: "the Windows menu lines Show more options, Send to and Compressed (zipped) folder come from Microsoft's help, not seen on a real screen"
translatedFrom: {lang: lt, source: "da73dddf8e39", practice: "dbc868e587ef"}
order: 559
group: device
reviewed: 2026-12-27
title: Many files in one – put them in a ZIP
summary: Need to send 20 photos or several documents? Put them in one ZIP file – one attachment is all the email needs.
minutes: 3
recipe: how-to
level: everyday
teaches: [make-zip]
uses: [send-attachment]
skills: {make-zip: Put several files in one ZIP}
platforms: [windows, mac, chromebook]
short:
  - Select the files – hold down Ctrl (Cmd on a Mac) and click each one.
  - On Windows, right-click one of them, then choose **Show more options**, **Send to** and **Compressed (zipped) folder**.
  - On a Mac, Control-click and choose **Compress**. On a Chromebook, right-click, then **Zip**.
  - A single ZIP file appears next to them. Attach it to an email like any other file.
steps:
  - title: Select the files
    kind: do
    away: true
    text: Open the folder with the files. Hold down Ctrl (Cmd on a Mac) and click each file you need (1).
    image:
      src: media/shared/makezip/select.svg
      alt: 'A file window with a list of files. 1 – three selected files at the top of the list are ringed, with the pointer on the third.'
    tip: Need every file in the folder? Press Ctrl + A (Cmd + A on a Mac).
  - title: Open the full menu
    kind: do
    only: [windows]
    away: true
    text: Right-click one of the selected files. At the bottom of the menu, choose **Show more options** (1).
    image:
      src: media/shared/makezip/win-more.svg
      alt: 'A file window, three files selected. The pointer is on the first, with a menu next to it and a row of icons at its top. 1 – the last line of the menu is ringed.'
      marked: [Show more options]
    tip: If a long menu with **Send to** appeared straight away, skip this step – that's how Windows 10 does it.
  - title: Put them in a ZIP
    kind: do
    only: [windows]
    away: true
    text: Choose **Send to** (1), then **Compressed (zipped) folder** (2). A ZIP file appears next to the files.
    image:
      src: media/shared/makezip/win-send.svg
      alt: 'A file window with a long menu. 1 – the line with an arrow pointing right is ringed. A smaller menu has opened next to it: 2 – the line with a yellow folder is ringed.'
      marked: [Send to, Compressed (zipped) folder]
    tip: You can type a name for it straight away, such as “Photos for the insurer”, and press Enter.
  - title: Put them in a ZIP
    kind: do
    only: [mac]
    away: true
    text: Hold down Control and click one of the selected files. Choose **Compress** (1). A ZIP file appears next to the files.
    image:
      src: media/shared/makezip/mac.svg
      alt: 'A file window, three files selected. The pointer is on the first, with a menu next to it. 1 – the seventh line of the menu is ringed.'
      marked: [Compress]
    tip: On a trackpad you can click with two fingers instead – it does the same.
  - title: Put them in a ZIP
    kind: do
    only: [chromebook]
    away: true
    text: In the Files app, right-click one of the selected files. Choose **Zip** (1). A ZIP file appears next to the files.
    image:
      src: media/shared/makezip/chromebook.svg
      alt: 'A file window, three files selected. The pointer is on the first, with a menu next to it. 1 – the eighth line of the menu is ringed.'
      marked: [Zip]
    tip: On the touchpad, click with two fingers instead of the right button.
  - title: Attach the ZIP to an email
    kind: do
    away: true
    text: The new ZIP file (1) is next to the others. Attach it to an email like any other file (2).
    image:
      src: media/shared/makezip/attach.svg
      alt: 'On the left, a list of files: 1 – the new file with a yellow folder and a zip, at the bottom, is ringed. On the right, a new email: 2 – the same file, attached, is ringed.'
    tip: '[Lesson 51](lesson:51-send-attachment) shows how to attach a file to an email.'
---
The person who gets it opens the ZIP and sees all the files – [lesson 131](lesson:131-open-zip) shows how. Photos hardly get any smaller in a ZIP. Email still too big? Send the files in several emails.
