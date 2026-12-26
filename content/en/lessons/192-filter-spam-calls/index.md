---
# Lesson: the phone filters spam and unknown callers by itself. Not learner text.
# Why: lesson 43 blocks one number at a time, but scam call centres change numbers daily. One switch filters known
# spam (Android) or silences unknown numbers (iPhone).
# Facts checked 2026-12-26:
# - Android (Phone app by Google): "More options › Settings › Caller ID and spam", then "Filter spam calls";
#   filtered calls show in the call history, with no missed-call notice
#   (https://support.google.com/phoneapp/answer/3459196, read 2026-12-26). On phones with automatic Call Screen
#   the switch is missing and spam blocking is a Call Screen option (same page), hence the tip.
#   Numbers not in your contacts are sent to Google to check (same page): one line at the end.
# - Samsung: "Phone › ⋮ › Settings › Caller ID and spam protection › Block spam and scam calls"
#   (https://www.samsung.com/us/support/answer/ANS00088083/, read 2026-12-26; a US page, not on every model).
# - iPhone (iOS 26): "Settings › Apps › Phone › Screen Unknown Callers": "Never", "Ask Reason for Calling",
#   "Silence" (https://support.apple.com/111106, read 2026-12-26). Same page: saved contacts always get through;
#   no screening while roaming; screening turns off for 24 hours after an emergency call.
#   "Ask Reason for Calling" may speak to callers in another language than theirs: unchecked, so the lesson teaches
#   "Silence" and leaves the middle option to a tip.
# Translating: take the words in your language from the same help pages (?hl=<code> for Google,
# support.apple.com/<lang>-<country>/ for Apple).
# All pictures are wordless drawings shared by every language (media/shared/spamcalls/*.svg).
id: 192-filter-spam-calls
status: published
order: 443
group: safe
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "b823c75e0655", practice: "8b3de27a6204"}
title: Let the phone filter spam calls for you
summary: Scammers call from a new number every day? One switch lets the phone filter them out for you.
minutes: 4
recipe: how-to
level: everyday
teaches: [filter-calls]
uses: [save-contact]
skills: {filter-calls: Turn on the spam call filter}
platforms: [android, iphone]
short:
  - "First save the numbers that matter: the clinic, the courier, your employer. The filter leaves them alone."
  - On Android, open **Phone** › ⋮ › **Settings** › **Caller ID and spam** and turn on **Filter spam calls**.
  - On an iPhone, open **Settings** › **Apps** › **Phone** › **Screen Unknown Callers** and choose **Silence**.
  - Filtered calls may not ring or notify you. Look at your calls list now and then.
steps:
  - title: When it helps
    kind: read
    text: Scammers call from new numbers every day, so blocking them one by one doesn't help. The phone can filter them itself. An iPhone silences every unknown number, even the clinic or courier. So first [save the numbers that matter](lesson:42-save-contact).
    image:
      src: media/shared/spamcalls/filter-idea.svg
      alt: 'A phone calls list. Saved people are black, with a phone sign. Two calls with a shield are grey, with a crossed-out bell.'
  - title: Open the settings
    kind: do
    only: [android]
    away: true
    text: |
      Open the **Phone** app. At the top right, press ⋮, then **Settings** (1). Press **Caller ID and spam** (2).

      On a Samsung phone this line is called “Caller ID and spam protection”.
    image:
      src: media/shared/spamcalls/filter-open-android.svg
      alt: 'Two Android phones. 1: in the menu that opened over the calls list, the second line is outlined. 2: in the settings list, the line with a shield is outlined.'
      marked: [Settings, Caller ID and spam]
      unmarked: {Phone: earlier}
    tip: No such line? On some phones an automatic call screener checks calls, and spam blocking is in its settings.
  - title: Turn on the filter
    kind: do
    only: [android]
    away: true
    text: |
      Turn on **Filter spam calls** (1). Suspected spam stays only in your call history.

      On a Samsung: turn on the switch at the top and agree. Then turn on “Block spam and scam calls” and choose the gentler option, high-risk scams only.
    image:
      src: media/shared/spamcalls/filter-on-android.svg
      alt: 'One Android phone. On a page with a shield, two lines with switches. 1: the second line is outlined; its switch is on and blue.'
      marked: [Filter spam calls]
  - title: Open the settings
    kind: do
    only: [iphone]
    away: true
    text: Open **Settings**, scroll down, press **Apps**, then **Phone** (1). Scroll down and press **Screen Unknown Callers** (2).
    image:
      src: media/shared/spamcalls/filter-open-iphone.svg
      alt: 'Two iPhones. 1: in the list of apps, the line with a green phone sign is outlined. 2: on the next page, a separate line in the middle is outlined.'
      marked: [Phone, Screen Unknown Callers]
      unmarked: {Settings: earlier, Apps: earlier}
    tip: Can't find the line? Type “unknown” in the search at the top of Settings.
  - title: Choose “Silence”
    kind: do
    only: [iphone]
    away: true
    text: Choose **Silence** (1). Unknown numbers no longer ring and go to voicemail instead. Waiting for an important call (clinic, courier) or changed your mind? For now, choose the top line, “Never”.
    image:
      src: media/shared/spamcalls/filter-on-iphone.svg
      alt: 'One iPhone. Three choices, one under the other. 1: the third is outlined, with a blue tick beside it.'
      marked: [Silence]
    tip: The middle choice, “Ask Reason for Calling”, asks the caller why they are calling before the phone rings. It may not speak your callers' language, so try it first.
---
Filtered calls may not ring or notify you. Look at your calls list and voicemail often. On an iPhone, not in the list? At the top right, press the filter sign › Unknown Callers. See the clinic's number? Save it. To spot spam, Google and Samsung check numbers that aren't in your contacts. Your contacts stay on the phone. A scammer still got through? Hang up and block that number.
