---
# AI lesson (create): a short ad for your own services, for a local group, a classifieds site or a notice. Not learner text.
# Why this lesson: the work topic has the fewest lessons, and many beginners work for themselves: repairs, gardens, sewing.
#   Neighbours: 12 (AI writes a complaint), 145 (a CV with AI), 244 (a job interview with AI).
# The key point: AI may add things you don't do (the gears in step 1's example). So the request says "Don't add anything I
#   didn't say", and step 3 teaches to read the ad and fix it. The AI doesn't need your phone number: you add it yourself.
# Pictures: the existing ChatGPT drawings (media/shared/chatgpt/), as in lessons 244 and 245.
id: 246-ai-ad
status: published
unverified: "Nobody has sent these requests to ChatGPT: it is not seen on a real screen whether the AI keeps to 60 words and adds nothing"
order: 515
group: work
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "1cb51bf473d3", practice: "6db0049cf363"}
title: AI writes an ad for your services
summary: Offering a service but not sure how to word the ad? Tell the AI what you do, where, when and for how much, and it puts together a short text.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-ad]
uses: [copy-paste, ask-ai]
skills: {ai-ad: Write an ad with AI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Press **Open chatgpt.com** below. Usually you don't need an account.
  - 'Write: “Write a short ad, plain and without exclamation marks. Don''t add anything I didn''t say.” Add what you do, where, when and for how much.'
  - Read the answer. Did the AI add something you don't do? Ask it to take that out.
  - Add your phone number yourself once you've copied the ad.
open: https://chatgpt.com
steps:
  - title: 'See it: an ad for bike repairs'
    kind: read
    text: We made up this chat; the AI may answer differently. Note that the AI added gear adjustment, though nobody mentioned it. Take things like that out.
    example:
      app: An example we made up
      turns:
        - me: Write a short ad. I repair bikes and replace tyres and chains. I work evenings and Saturdays, prices from 10.
        - ai: |
            Bike broken? I'll fix it.

            I replace tyres and chains and adjust gears. Evenings and Saturdays. Prices from 10.
  - title: Try it with our example
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will write an ad for someone who mows lawns and trims hedges.
    there: There, hold your finger on the box, press **Paste**, then press the arrow.
    prompt: Write a short ad for a local Facebook group. I mow lawns and trim hedges. I work weekdays after 5 pm and at weekends. Prices from 20 an hour. Keep it plain, no exclamation marks, under 60 words. Don't add anything I didn't say.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A finger held on the text box. Enlarged on the right: in the small dark menu above the finger, the first choice, paste, is ringed.'
      marked: [Paste]
    tip: No menu? Press the box once, then hold your finger on it again. Asked to sign in? A free account is enough.
  - title: Try it with our example
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      ChatGPT will write an ad for someone who mows lawns and trims hedges.
    there: There, click the box, hold down Ctrl (on a Mac, Cmd) and press V, then press Enter.
    prompt: Write a short ad for a local Facebook group. I mow lawns and trim hedges. I work weekdays after 5 pm and at weekends. Prices from 20 an hour. Keep it plain, no exclamation marks, under 60 words. Don't add anything I didn't say.
    image:
      src: media/shared/chatgpt/type.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. Several lines of text in the grown text box, which is ringed.'
    tip: Nothing appeared? First press **1. Copy**, then click the box again and paste. Asked to sign in? A free account is enough.
  - title: Check every fact
    kind: do
    only: [android, iphone]
    text: |
      Read the ad. Did the AI add something you don't offer? In the box (1), write what to change, for example “Remove the guarantee”. Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. A chat in short lines. Enlarged on the right: 1: a short answer typed in the box, 2: the round button with an arrow.'
    tip: Too long or too flowery? Write “Shorter and plainer”.
  - title: Check every fact
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Read the ad. Did the AI add something you don't offer? In the box (1), write what to change, for example “Remove the guarantee”. Press the arrow (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. A chat in short lines. 1: a short answer typed in the box, 2: the round button with an arrow.'
    tip: Too long or too flowery? Write “Shorter and plainer”.
  - title: Now your own service
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write what you do, where, when and for how much. Leave out your phone number and ID number.
    there: There, paste the request, write about your service under it and press the arrow.
    prompt: 'Write a short ad for my service. Keep it plain, no exclamation marks, under 60 words. Don''t add anything I didn''t say. My service:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: 'ChatGPT on a phone, chatgpt.com at the top. On the right, the box enlarged: grey lines of the request at the top, and below them the line you wrote, ringed.'
    tip: 'For example: “I sew and mend clothes in town. Shortening trousers: 8.” You''ll add your phone number yourself once you''ve copied the ad.'
  - title: Now your own service
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Write what you do, where, when and for how much. Leave out your phone number and ID number.
    there: There, paste the request, write about your service under it and press Enter.
    prompt: 'Write a short ad for my service. Keep it plain, no exclamation marks, under 60 words. Don''t add anything I didn''t say. My service:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: 'The ChatGPT page, chatgpt.com in the address bar. In the text box, grey lines of the request at the top, and below them the line you wrote, ringed.'
    tip: 'For example: “I sew and mend clothes in town. Shortening trousers: 8.” You''ll add your phone number yourself once you''ve copied the ad.'
---
Under the answer, press the two sheets: that copies the ad. Paste it where you'll post it: a local group or a classifieds site. Add your phone number under it. You can also print it for a noticeboard.

Write only what's true: if the ad promises more than you do, customers will be let down. [Copy and paste](lesson:25-copy-paste) shows how to copy text.
