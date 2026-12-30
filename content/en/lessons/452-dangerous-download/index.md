---
# Safety lesson: Chrome blocked a file being downloaded as dangerous or suspicious: leave it that way and don't
#   download it anyway; check that Chrome's protection is on. Not learner text.
# Why: scam emails and pages "warn" in advance that the browser may block the file, and tell people to download it
#   anyway. Neighbours: 141 (fake virus page), 04 (scams), 300 (Windows protection).
# Facts (read 2026-12-28):
# - Chrome Help 6261569: when Chrome blocks a download, you're protected and need do nothing; "Delete from history"
#   removes the warning; with no action, it is removed from history after an hour; "Cancel download" is recommended,
#   not "Download suspicious file".
# - Words from Chromium's strings (Chrome uses the same): "Dangerous download blocked", "Suspicious download blocked",
#   "Delete from history", "Download anyway", "Download dangerous file"; settings "Privacy and security" ›
#   "Security" › "Safe Browsing": "Enhanced protection", "Standard protection", "No protection (not recommended)".
# Pictures: wordless drawings (media/shared/chromedl/).
id: 452-dangerous-download
status: published
unverified: "the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "20b79879acb4", practice: "9a7141191c74"}
order: 721
group: safe
reviewed: 2026-12-28
title: Chrome blocked a dangerous file? Leave it that way
summary: Chrome said a file you were downloading is dangerous and blocked it? The browser protected you, so there's nothing to do. Just don't get around the warning.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [download-warning]
skills: {download-warning: Understand the browser's warning about a dangerous file}
platforms: [windows, mac, chromebook]
short:
  - Chrome blocked a file and said it's dangerous? The file didn't download, so your computer is safe.
  - There's nothing to do. The warning goes by itself after an hour, and “Delete from history” removes it at once.
  - Don't click “Download anyway”, even if an email or a page tells you to.
  - Expecting this file? Download it from the website of the company or organisation, typing its address yourself.
steps:
  - title: What it looks like
    kind: read
    text: You wanted to download a file, but a red download sign lit up at the top right. The list shows a red triangle and “Dangerous download blocked” or “Suspicious download blocked” (1). Chrome didn't download the file.
    image:
      src: media/shared/chromedl/blocked.svg
      alt: 'A browser on a laptop. At the top right, a red download sign, with a list open below it. 1: a line with a red triangle and a red line is circled.'
  - title: What do you do?
    kind: read
    text: An email says the browser may warn you, but you still need to download the file.
    compare:
      - text: Download the file anyway
        why: Scammers often ask for this. Such a file can steal passwords or lock the computer.
        good: false
      - text: Leave the file blocked
        why: Good. The email may be a scam. Call the sender on a number you know yourself.
        good: true
  - title: Check the protection is on
    kind: do
    away: browser
    text: In Chrome, click the three dots at the top right, then “Settings”. On the left, click **Privacy and security** (1), then “Security”. **Standard protection** (2) or “Enhanced protection” should be chosen.
    image:
      src: media/shared/chromedl/protection.svg
      alt: 'Browser settings. 1: on the left, a line of the list with a shield sign is circled. 2: on the right, of three choices, the middle one, chosen, is circled.'
      marked: [Privacy and security, Standard protection]
    tip: “No protection” is chosen? Choose “Standard protection”, or Chrome won't warn you about dangerous files.
---
Expecting this file? Still, don't get around the warning. Type the address of the company or organisation yourself and download the file from their website. Still blocked? Call them on a number from your contract or their website.

On Windows, also [check your computer is protected against viruses](lesson:300-windows-security). To spot scam emails and calls, see the [lesson on scams](lesson:04-scams).
