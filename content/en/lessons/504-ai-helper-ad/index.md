---
# Translated from the Lithuanian lesson. AI lesson: AI writes a short job ad for a helper; the person adds the pay and
#   contact details and asks for skills, not age or sex. Not learner text.
# Why: tradespeople and small businesses need a helper for a season or one job, and the ad is hard to word; an unclear
#   ad brings the wrong people, and "a young man" in an ad is forbidden in many countries. Next door: 246 (an ad for
#   your services) and 398 (a cover letter); 270 is the model.
# Facts: the Lithuanian lesson names its own country's equal treatment law; this template says only "in many countries".
# The example is made up: a helper for tiling work in the summer, 12 an hour (no names or phone numbers).
id: 504-ai-helper-ad
status: published
translatedFrom: {lang: lt, source: "0c10cc59d8aa", practice: "180f29aa3a99"}
unverified: "nobody has sent this request to ChatGPT: the ad AI writes has not been seen on a real screen"
order: 773
group: work
reviewed: 2026-12-28
title: Need a helper? AI writes the job ad
summary: Looking for someone for a season or one job? Write what the work is, when, where and for how much, and AI turns it into a short ad. Ask for skills, not age.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-helper-ad]
uses: [copy-paste, ask-ai]
skills: {ai-helper-ad: Write a job ad with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. You usually don't need an account.
  - 'Write: “Write a short job ad; add nothing.” Then add the work, hours, place, skills and pay.'
  - Ask for skills, not age or sex; in many countries the law forbids that in an ad.
  - Add your phone number yourself once you've copied the ad.
open: https://chatgpt.com
steps:
  - title: What goes in the ad?
    kind: read
    text: You need a helper for tiling work this summer. Which ad brings the right person?
    compare:
      - text: '“Helper wanted for tiling work, June to August, Mon to Fri, 8 am to 5 pm. You need to be able to use power tools. Pay: 12 an hour.”'
        why: This works. It's clear what the work is, when, which skills are needed and what it pays.
        good: true
      - text: '“Worker needed. Call.”'
        why: It's not clear what the work is or what it pays; anyone at all will call.
        good: false
      - text: '“Looking for a young lad under 30.”'
        why: Age and sex don't do the work. Besides, in many countries the law forbids that in an ad.
        good: false
  - title: Try our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes an ad for our made-up job.
    there: There, hold your finger on the box, press **Paste**, then the arrow.
    prompt: |
      Write a short job ad. Add nothing, and don't mention age or sex. Work: helper for tiling jobs. When: June to August, Mon to Fri, 8 am to 5 pm. Where: in and around town. Needed: able to use power tools. Pay: 12 an hour.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT writes an ad for our made-up job.
    there: Click the box. Hold down Ctrl (Cmd on a Mac) and press V, then Enter.
    prompt: |
      Write a short job ad. Add nothing, and don't mention age or sex. Work: helper for tiling jobs. When: June to August, Mon to Fri, 8 am to 5 pm. Where: in and around town. Needed: able to use power tools. Pay: 12 an hour.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. The text box has grown and holds a few lines of writing. The box is ringed.'
    tip: Nothing appeared? First click **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Check and correct
    kind: do
    only: [android, iphone]
    text: |
      Check the hours and the pay: June to August, 12 an hour. Did AI add something you don't offer? Write “Delete anything I didn't write” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: AI wrote “young” or “man”? Delete it; ask only for the skills the work needs.
  - title: Check and correct
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Check the hours and the pay: June to August, 12 an hour. Did AI add something you don't offer? Write “Delete anything I didn't write” in the box (1) and press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1 is a short answer typed in the box, 2 the round button with the arrow.'
    tip: AI wrote “young” or “man”? Delete it; ask only for the skills the work needs.
  - title: Now your own ad
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI your phone number; you'll add it once you've copied the ad.
    there: There, paste the request, write about the job under it and press the arrow.
    prompt: 'Write a short job ad. Add nothing, and don''t mention age or sex. The work, when, where, the skills needed and the pay:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. The box is enlarged on the right: grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Hold your finger on the ad and copy it. Paste it into a classified ads site or a message to people you know.
  - title: Now your own ad
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Don't give AI your phone number; you'll add it once you've copied the ad.
    there: There, paste the request, write about the job under it and press Enter.
    prompt: 'Write a short job ad. Add nothing, and don''t mention age or sex. The work, when, where, the skills needed and the pay:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and under them the line you wrote, ringed.'
    tip: Copy the ad and paste it into a classified ads site or an email to people you know.
---
Want an ad for your own services? See the lesson [“AI writes an ad for your services”](lesson:246-ai-ad).

Say in the ad how to reach you, but don't publish your home address; meet at the place of work.
