---
# Device lesson: the phone won't charge, or charges very slowly. Not learner text. Lessons 56 (restart) and 46
# (battery saver) are next door.
# Order: the way a repair person works, from the wall to the phone, cheapest things first (another socket, another
# cable and charger, the charging port, a restart, then a repair shop). All three makers check the cable before the
# port; Samsung puts the restart last, Apple and Google suggest it earlier.
# Facts (read 2026-12-26):
# - Apple, "If your iPhone or iPod touch won't charge" (https://support.apple.com/en-us/108805): "Check your charging
#   cable and USB adapter for signs of damage", don't use a damaged accessory, "try a different outlet", "Remove any
#   debris from the charging port on the bottom of your device", restart, charge for half an hour, "If your device
#   still won't turn on or charge, you might need service." An iPhone may get slightly warmer while it charges; if it
#   gets too warm, charging is limited (https://support.apple.com/en-nz/108805).
# - Apple, liquid detected in the connector (https://support.apple.com/102643): unplug, "Tap iPhone gently against
#   your hand with the ... connector facing down", leave it in a dry area, "After at least 30 minutes, try charging";
#   don't insert a cotton swab or paper towel, no heat source or compressed air.
# - Apple, safety (https://support.apple.com/guide/iphone/iph301fc905/ios): "Using damaged cables or chargers, or
#   charging when moisture is present, can cause fire, electric shock, injury"; "If you suspect damage to iPhone or
#   the battery, discontinue use of iPhone" (a swollen or very hot phone goes to a repair shop).
# - Google, Pixel phone won't charge or turn on (https://support.google.com/pixelphone/answer/7167687): check the
#   port for dust or lint, try another cable or power adapter, plug the charger into a wall outlet; a fully drained
#   phone may show no charging sign for up to 25 minutes.
# - Google, "Liquid or debris" (https://support.google.com/pixelphone/answer/9280079): don't insert anything, "With
#   the USB-C port facing down, gently tap it against your hand", a damaged cable: stop using it; a wet phone: let it
#   dry at room temperature. A phone that gets too warm pauses charging until it cools
#   (https://support.google.com/pixelphone/answer/7106961).
# - Samsung, phone won't charge
#   (https://www.samsung.com/lt/support/mobile-devices/a-daryti-jeigu-kyla-mobiliojo-irenginio-ikrovimo-ijungimo-arba-paleidimo-problemu/):
#   use Samsung-approved chargers and cables, check the port and the cable (dust or debris can block charging),
#   restart last. Samsung cleans with a soft brush, Google and Apple say insert nothing: the text keeps only what they
#   all say (shine a light, knock it against your hand, insert nothing); lint that stays in is for a repair shop.
# - The model: Pixel, Settings, "About phone" (https://support.google.com/pixelphone/answer/10402530); Samsung,
#   Settings > About phone (https://www.samsung.com/lt/support/mobile-devices/kur-galima-rasti-modelio-koda-serijini-numeri-ir-imei-samsung-mobiliuosiuose-telefonuose/);
#   iPhone: "Open the Settings app, then tap General." "Tap About." (https://support.apple.com/en-nz/106343).
# - The restart words and drawings come from lesson 56 (its sources are there).
# Translating: take the restart words from lesson 56 in your language and the model words from the same Google,
# Samsung and Apple pages in your language.
# All pictures are wordless drawings shared by every language: media/shared/charging/*.svg (socket, cable, port,
# lint, repair shop) and media/shared/restart/restart-hold-*.svg (lesson 56).
id: 215-phone-charging
status: published
order: 485
group: device
reviewed: 2026-12-26
translatedFrom: {lang: lt, source: "e57a1e983524", practice: "df268be214e9"}
title: Phone won't charge? What to check first
summary: Your phone won't charge, or charges very slowly? Check the simple things in order, the way a repair person would.
minutes: 5
recipe: how-to
level: everyday
teaches: [phone-charging]
uses: [restart-phone]
skills: {phone-charging: Find out why your phone won't charge}
platforms: [android, iphone]
short:
  - Plug the charger into another socket. No change? Try another cable and charger.
  - Shine a light into the charging port. With the port facing down, knock the phone gently against your hand. Don't put anything into the port.
  - Restart the phone. Still not charging? Take it to a repair shop and tell them the model.
  - Don't charge with a damaged cable. Let a wet phone dry first, and take a swollen or very hot one to a repair shop.
steps:
  - title: Another socket
    kind: do
    away: none
    text: Plug the charger into another socket (1). A charging phone shows a lightning bolt (2). Don't use a damaged cable or charge a wet phone.
    image:
      src: media/shared/charging/socket.svg
      alt: 'Two sockets, an arrow from the empty one to the other. 1: the other socket, with the charger in it, is ringed. 2: on the plugged-in phone, a battery with a lightning bolt is ringed.'
    tip: The screen stays dark? A fully drained phone may not show at once that it is charging. Leave it plugged in for half an hour.
  - title: Another cable and charger
    kind: do
    away: none
    text: Try another cable and charger (1) that fit your phone, for example a family member's. If the phone charges with them, replace your own cable or charger.
    image:
      src: media/shared/charging/cable.svg
      alt: 'On the left, a grey old charger with a coiled cable, then an arrow. 1: another, dark charger in a socket is ringed; its cable goes to a phone showing a battery with a lightning bolt.'
    tip: Charging very slowly? Use a charger and cable made or approved by your phone's maker.
  - title: The charging port
    kind: do
    away: none
    text: 'Shine a light into the charging port (1): pocket lint packs in there. With the port facing down, knock the phone gently against your hand (2). Don''t put anything into the port.'
    image:
      src: media/shared/charging/port.svg
      alt: 'On the left, the bottom of a phone up close, a light shining into the port. 1: the port with lint is ringed. 2: a phone, port down, knocked against a palm, is ringed; lint falls out.'
    tip: Lint still inside? A repair shop can clean the port. A message about liquid in the port? Unplug the cable and let the phone dry for at least half an hour.
  - title: Restart
    kind: do
    only: [android]
    away: true
    text: 'Hold the side button and a volume button (1): volume down on a Samsung, up on a Pixel. Press **Restart** (2), twice if it asks. Then type your code and open the browser.'
    image:
      src: media/shared/restart/restart-hold-android.svg
      alt: 'Two phones. 1: the buttons on the right side are ringed. 2: on the darkened screen, two round buttons; the lower one, with a round arrow, is ringed.'
      marked: [Restart]
    tip: Another phone? Try one volume button, then the other. Nothing shows up? Hold the side button alone.
  - title: Restart
    kind: do
    only: [iphone]
    away: true
    text: Hold the side button and a volume button (1). When the slider appears, let go and drag it right (2). Half a minute later, hold the side button until the screen lights up. Type your code and open the browser.
    image:
      src: media/shared/restart/restart-hold-iphone.svg
      alt: 'Two iPhone screens. 1: the side button on the right and a volume button on the left are ringed. 2: at the top, a slider with a red circle and an arrow to the right is ringed.'
      marked: [slider]
    tip: Heard a signal? Let go of the buttons, and no call is made. Your phone has a round button at the bottom? Hold the side button alone.
  - title: Take it to a repair shop
    kind: read
    text: 'If nothing helped, or the phone is swollen or very hot, take it to a repair shop. Tell them the model and what you tried: another socket, another cable, cleaning the port, a restart.'
    image:
      src: media/shared/charging/repair.svg
      alt: 'A repair shop counter with a phone on it. Beside it, a speech bubble: a phone and four things already tried, each ticked: a socket, a cable, the port and a round arrow.'
    tip: Don't know the model? On an Android phone, open the **Settings** app and press **About phone**. On an iPhone, open the **Settings** app, press **General**, then **About**.
---
A phone may get a little warm while it charges; that is normal. If it gets too warm, charging may slow down or pause until it cools.
