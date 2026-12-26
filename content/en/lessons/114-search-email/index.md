---
# Everyday lesson: finding an old email with search (Gmail). Not learner text.
# Facts checked 2026-12-26 (Gmail Help, "Search in Gmail", https://support.google.com/mail/answer/6593):
# - Android and iPhone: "At the top, in the search box, tap Search in mail", "Enter your search criteria", then on
#   the keyboard "tap Search". The key looks different on different keyboards (a magnifying glass or a word), so
#   the text does not name it: "the search key at the bottom right of the keyboard".
# - Computer: "At the top, in the search bar, enter your search criteria", "Press Enter". Help gives no placeholder
#   for the box, so the text says where it is ("below the address bar"), not what it says.
# - "By default, emails in Spam and Trash aren't included in a standard search." (same page): hence the last tip.
# - The practice word "Google": nearly every Gmail account has emails from Google (a welcome, security alerts).
# - Translators: take the search box's name from Gmail Help in your language
#   (https://support.google.com/mail/answer/6593?hl=xx).
# Pictures: wordless drawings shared by every language (media/shared/email/email-search-*.svg).
id: 114-search-email
status: published
translatedFrom: {lang: lt, source: "01cb2e68d326", practice: "810f8129bf80"}
order: 354
group: internet
reviewed: 2026-12-26
title: Find an old email
summary: A ticket, a bill or a letter from an office buried under newer mail? Search finds it in seconds.
minutes: 3
recipe: how-to
level: everyday
teaches: [search-email]
skills: {search-email: Find an old email}
uses: [email-address, type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Open Gmail and press the search box at the top.
  - 'Type who sent the email: the name of the company, office or person.'
  - On a phone, press the keyboard's search key; on a computer, Enter.
  - Only emails with that word stay in the list.
steps:
  - title: The quickest way to find an email
    kind: read
    text: You need last month's electricity bill. What's the quickest way to find it?
    compare:
      - text: Scroll through your emails until you find it
        why: You can, but among hundreds of emails it takes a while.
        good: false
      - text: Search for your own email address
        why: Won't help. Your address is in every email you get.
        good: false
      - text: Search for the supplier's name
        why: That works. Only that supplier's emails stay in the list.
        good: true
  - title: Try the search
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Open the Gmail app and press **Search in mail** (1) at the top. Type “Google”: nearly everyone has emails like that. Then press the keyboard's search key (2).

      Only emails with “Google” left in the list? It worked.
    image:
      src: media/shared/email/email-search-phone.svg
      alt: 'Two phones. On the left, a list of emails; 1: the search box at the top, outlined. On the right, the keyboard that opened; 2: a blue key with a magnifying glass at the bottom right, outlined.'
      marked: [Search in mail, search key]
    tip: Nothing found? Type a word from any email you can see in the list.
  - title: Try the search
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: "You'll try Gmail's search with the word “Google”: nearly everyone has emails like that."
    there: There, click the search box (1) below the address bar. Type “Google” and press Enter. Only emails with “Google” left? It worked.
    image:
      src: media/shared/email/email-search-computer.svg
      alt: 'Email in a browser on a computer. 1: a long search box with a magnifying glass below the address bar, outlined.'
    tip: Nothing found? Type a word from any email you can see in the list.
  - title: Now a real email
    kind: do
    only: [android, iphone]
    away: true
    sensitive: true
    text: 'Which email are you looking for? In the search box (1), type who sent it instead of “Google”: a company, an office or a person. Then press the search key (2).'
    image:
      src: media/shared/email/email-search-phone.svg
      alt: 'Two phones. On the left, a list of emails; 1: the search box at the top, outlined. On the right, the keyboard that opened; 2: a blue key with a magnifying glass at the bottom right, outlined.'
    tip: 'Not found? Try a word from the subject. Still nothing? A normal search leaves out the spam folder and deleted emails: look there too.'
  - title: Now a real email
    kind: do
    only: [windows, mac, chromebook]
    sensitive: true
    text: 'Go back to the Gmail tab at the top of the window. Which email are you looking for? In the search box (1), type who sent it instead of “Google”: a company, an office or a person. Press Enter.'
    image:
      src: media/shared/email/email-search-computer.svg
      alt: 'Email in a browser on a computer. 1: a long search box with a magnifying glass below the address bar, outlined.'
    tip: 'Not found? Try a word from the subject. Still nothing? A normal search leaves out the spam folder and deleted emails: look there too.'
---
Not found? A normal search leaves out the spam folder and deleted emails: look there too. Another email app? The search box is nearly always at the top: look for a magnifying glass.
