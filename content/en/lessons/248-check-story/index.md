---
# Safety lesson: a frightening or outrageous story in a chat; check it with a search in a minute before passing it on. Not learner text.
# Why this lesson: rumours and lies spread in chats because they rush you ("Forward this to everyone!"). A few words in a
#   search are enough: do news sites the learner knows report it, and with what date? Neighbours: 22 (searching; its
#   drawings media/shared/search/), 165 (where a link goes), 175 (is a picture real).
# Tone: calm, no politics, no named news sites: "news sites you know".
# The example story is made up ("banks will block cards"); rumours like it come round all the time.
id: 248-check-story
status: published
order: 517
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "753d158eac6f", practice: "23c858a159fd"}
title: A frightening story in a chat? Check it before you pass it on
summary: Got a story that makes you scared or angry? Check it with a search in a minute, and only then decide whether to forward it.
minutes: 4
recipe: stay-safe
level: everyday
teaches: [check-story]
uses: [web-search, copy-paste]
skills: {check-story: Check a story before passing it on}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Copy three or four key words from the story.
  - Press **Open google.com** below and paste them into the search box.
  - Look for the same story on two news sites you know. Check the date.
  - Found nothing? Don't pass it on.
open: https://www.google.com
steps:
  - title: Which message can you pass on without checking?
    kind: read
    text: Here are three messages from chats. Check the ones that frighten you or promise miracles first.
    compare:
      - text: URGENT! From Monday the banks will block all cards. Forward this to everyone!
        why: It rushes you, frightens you and doesn't say who announced it. Check it first.
        good: false
      - text: Saturday at three at your aunt's, bring a salad.
        why: This one is fine. A simple message from your own people; nothing to check.
        good: true
      - text: Doctors are hiding that this tea cures diabetes!
        why: A miracle promise is a common sign of a lie. Check it first.
        good: false
  - title: Search for a few words
    kind: do
    only: [android, iphone]
    open: {url: https://www.google.com, name: Google}
    text: |
      Try it with the first message. Copy the words and open Google.
    prompt: banks will block cards from Monday
    there: There, paste the words (1) and press the search key (2).
    image:
      src: media/shared/search/search-phone.svg
      alt: 'A phone with a search page. 1: the field in the middle of the page, circled, with the pasted words. Enlarged on the right, the bottom of the keyboard: 2, the key with a magnifying glass, circled.'
    tip: To paste, hold your finger on the field and press **Paste**.
  - title: Search for a few words
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com, name: Google}
    text: |
      Try it with the first message. Copy the words and open Google.
    prompt: banks will block cards from Monday
    there: There, paste the words (1) and press Enter (2).
    image:
      src: media/shared/search/search-computer.svg
      alt: 'A computer browser and keyboard. 1: the field in the middle of the page, circled, with the pasted words; 2: the Enter key, circled.'
    tip: To paste, click the field, hold down Ctrl (on a Mac, ⌘ Cmd) and press V.
  - title: What does the search show?
    kind: read
    text: See who reports it, and when. Here's what you might find.
    compare:
      - text: Two news sites you know report it today
        why: Then the story is probably true. Still, read the whole article.
        good: true
      - text: You find only the same text in other people's posts
        why: That's how rumours spread. The others only passed it on without checking.
        good: false
      - text: You find an article, but it's five years old
        why: Old news, not about today. Don't pass it on.
        good: false
---
Found nothing anywhere? Don't pass it on. If someone close sent it, calmly tell them what you found. They may stop forwarding it too.

There may be an AI answer at the top of the results. It's handy, but it can be wrong too, so look at the sites themselves as well.

Is there a link in the story? [See where a link goes before you press it](lesson:165-check-link) shows how to see where it goes. A picture in it? [Is this picture real? See where else it appears](lesson:175-real-picture) helps you check it.
