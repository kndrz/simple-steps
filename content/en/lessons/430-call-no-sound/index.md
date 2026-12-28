---
# Phone lesson: a call is on, but you hear nothing; the sound went over Bluetooth to earbuds, a car or a speaker; bring
#   it back to the phone. Not learner text.
# Why: the phone connects on its own to earbuds or a car it was paired with, even when nobody uses them; the call
#   starts, and the ear hears silence. Neighbours: 59 (make a call louder), 177 (the car).
# Facts (read 2026-12-28):
# - Google Phone app Help 2811745: the "Speaker" button switches between the earpiece, the phone's speaker and
#   Bluetooth headsets (the names of the menu lines weren't checked, so the text names signs).
# - Apple iPhone User Guide iph3c9951d7: tap the audio button, then choose an audio destination.
# - With Bluetooth off, the sound comes back to the phone (on both systems, the link to the device drops).
# Pictures: wordless drawings (media/shared/callaudio/).
id: 430-call-no-sound
status: published
unverified: "the names and order of the lines in the Android sound list weren't checked; the screens are drawn from the help pages"
translatedFrom: {lang: lt, source: "2cdc1d643d53", practice: "433b4d148fd0"}
order: 699
group: device
reviewed: 2026-12-28
title: You're on a call but hear nothing? Bring the sound back to the phone
summary: The call is on, but your ear hears silence? The sound most likely went to wireless earbuds or a car. One press brings it back to the phone.
minutes: 2
recipe: how-to
level: everyday
teaches: [call-audio-phone]
uses: [call-sound]
skills: {call-audio-phone: Bring the call sound back to the phone}
platforms: [android, iphone]
short:
  - The sound went over Bluetooth to earbuds, a car or a speaker.
  - During the call, press the speaker sign, and a list appears.
  - In the list, choose the line with the phone handset sign (on an iPhone, the “iPhone” line).
  - The quickest way is to turn off Bluetooth. The sound comes back to the phone at once.
steps:
  - title: What it looks like
    kind: read
    text: The call is on and the timer is running, but your ear hears silence. Most often, the sound went over Bluetooth to wireless earbuds, a car or a speaker. The phone connected to them on its own. The caller's voice plays there, not on the phone.
    image:
      src: media/shared/callaudio/lost.svg
      alt: 'A phone with a call screen. Dotted lines with a Bluetooth sign lead from it to an earbuds case and a car, with sound waves next to them.'
  - title: Bring the sound back to the phone
    kind: do
    away: true
    only: [android]
    text: During the call, press the speaker sign (1). In the list that appears, choose the line with the phone handset sign (2). You hear the caller at your ear again.
    image:
      src: media/shared/callaudio/android.svg
      alt: 'Two phones with a call screen. 1: the speaker button is ringed. 2: on the next screen, in the list that appeared, the first line with a handset sign is ringed.'
    tip: No list appeared? Swipe down from the top of the screen and turn off Bluetooth.
  - title: Bring the sound back to the phone
    kind: do
    away: true
    only: [iphone]
    text: During the call, press the audio button (1). In the list, choose **iPhone** (2). You hear the caller at your ear again.
    image:
      src: media/shared/callaudio/iphone.svg
      alt: 'Two phones with a dark call screen. 1: the speaker button is ringed. 2: on the next screen, in the list that appeared, the first line with a handset sign is ringed.'
      marked: [iPhone]
    tip: The quickest way is to turn off Bluetooth in Control Center. The sound comes back to the phone at once.
---
You hear the caller, but too quietly? [Make the call louder](lesson:59-call-sound). Want to talk through your car? [Connect your phone to it](lesson:177-car-bluetooth).
