---
# Safety lesson: WhatsApp silences calls from numbers that aren't in your contacts. Not learner text.
# This is the general version every fork starts from: it names no country and no person.
# Why: scammers call on WhatsApp too, often from foreign numbers, and the phone's own spam-call filter (lesson 192)
# doesn't stop them. One switch: the phone stays quiet, the call stays in the list. Lessons 259 (PIN) and 192 are next door.
# Facts (read 2026-12-27):
# - WhatsApp Help (https://faq.whatsapp.com/1238612517047244/): ⋮ › Settings › Privacy › Calls › Silence unknown
#   callers; silenced calls don't ring but show in the Calls tab and in notifications; once you call or message such a
#   number, its calls can't be silenced any more, and blocking is suggested.
# - WhatsApp's blog (2023-06): “These calls will not ring on your phone, but will be visible in your Call list”.
# - The iPhone's Settings tab is gradually moving to your profile photo at the bottom right (as in lessons 166 and 259).
# - The lesson doesn't name the switch: it is the only one on that screen.
# Translating: take WhatsApp's words in your language from a phone set to it.
# Pictures: wordless drawings (media/shared/wacalls/): two calls, a stranger's silent and a contact's ringing; Android's menu and Settings, the iPhone's tab and Settings (as in
# lesson 259, with the padlock row marked), the Privacy list and the switch.
id: 292-whatsapp-silence
status: published
order: 561
group: safe
reviewed: 2026-12-27
translatedFrom: {lang: lt, source: "03be4cf941c4", practice: "a30b7384585d"}
unverified: "The steps come from WhatsApp's English help pages; nobody has checked the in-app words on a real phone"
title: Strangers call you on WhatsApp? Silence them
summary: Scammers call on WhatsApp too, often from foreign numbers. One switch silences them; people in your contacts ring as usual.
minutes: 2
recipe: how-to
level: everyday
teaches: [whatsapp-silence]
skills: {whatsapp-silence: Silence calls from strangers on WhatsApp}
platforms: [android, iphone]
short:
  - In WhatsApp's settings, press **Privacy**, then **Calls**.
  - Turn on the switch; unknown numbers won't ring any more.
  - Their calls stay in the Calls tab, so you can call back anyone who matters.
  - On an Android phone, Settings are under the three dots at the top; on an iPhone, at the bottom right.
steps:
  - title: What changes
    kind: read
    text: Calls from numbers that aren't in your contacts won't ring. The phone stays quiet, and the call stays in WhatsApp's Calls tab. People in your contacts ring as usual.
    image:
      src: media/shared/wacalls/idea.svg
      alt: 'Two phones, both with a WhatsApp call coming in. On the left, an unknown number and a crossed-out bell: the phone stays quiet. On the right, a contact and a ringing bell.'
  - title: Open the privacy settings
    kind: do
    only: [android]
    away: true
    text: Open WhatsApp. At the top right, press the three dots (1), then **Settings** (2) and **Privacy** (3).
    image:
      src: media/shared/wacalls/settings-android.svg
      alt: 'Two phones. 1: the three dots at the top right of the chat list, outlined. 2: the last line of the menu, outlined. 3: in Settings, the line with a padlock, outlined.'
      marked: [Settings, Privacy]
  - title: Open the privacy settings
    kind: do
    only: [iphone]
    away: true
    text: Open WhatsApp. At the bottom right, press your photo or the gear (1), then **Privacy** (2).
    image:
      src: media/shared/wacalls/settings-iphone.svg
      alt: 'Two phones. 1: the round photo on the right of the bottom bar, outlined. 2: in Settings, the line with a grey padlock, outlined.'
      marked: [Privacy]
  - title: Turn on the switch
    kind: do
    away: true
    text: Press **Calls** (1) and turn on the switch (2). From now on, unknown numbers won't ring.
    image:
      src: media/shared/wacalls/turn-on.svg
      alt: 'Two phones. 1: in the privacy list, the line with a phone handset, outlined. 2: on the next screen, under a crossed-out bell, a switch that is off, outlined.'
      marked: [Calls]
    tip: No **Calls** line? Update WhatsApp; lesson [Update your apps](lesson:227-update-apps) shows how.
---
A clinic or a courier called? You'll find the silenced call in the Calls tab and can call them back from there.

Replied to such a number or messaged it? Its calls will ring again, so block a pushy stranger instead. Another switch filters ordinary spam calls; lesson [Let the phone filter spam calls for you](lesson:192-filter-spam-calls) shows it.
