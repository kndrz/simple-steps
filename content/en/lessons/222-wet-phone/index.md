---
# Lesson: the phone fell in water or got soaked. Not learner text.
# Why: in the first minutes people grab a phone that is still plugged in, put it in rice or try to charge it.
# Sources (pages opened and read 2026-12-26):
# - Apple, liquid-detection alert (https://support.apple.com/en-us/102643): unplug both ends of the cable, don't plug in until dry;
#   "Tap your iPhone gently against your hand with the connector facing down", "a dry area with some airflow"; no "external heat
#   source or compressed air", no "cotton swab or a paper towel", no rice ("small particles of rice to damage your iPhone");
#   charged wet, "the pins … can corrode"; "up to 24 hours to fully dry". iPhone XS, XR and later warn.
# - Apple, water resistance (https://support.apple.com/en-us/108039, 28 October 2026): "wipe it off with a soft, lint-free cloth";
#   "Allow at least 5 hours before charging". 102643 (2024) says 30 minutes; the lesson takes the newer, more careful number.
#   Open the SIM tray only when dry. A wireless charger is fine once the back is dry.
# - Apple, cleaning and handling (https://support.apple.com/en-is/guide/iphone/iphbbe12ba1/ios): after salt water, soap and the like,
#   disconnect cables, turn off, wipe with a "soft, slightly damp, lint-free cloth". For plain water Apple doesn't ask to turn it off.
# - Apple, safety (https://support.apple.com/en-euro/guide/iphone/iph301fc905/ios): "don't connect or disconnect the power adapter
#   with wet hands"; stop using an adapter exposed to moisture; "If you suspect damage to iPhone or the battery, discontinue use".
# - Samsung (https://www.samsung.com/lt/support/mobile-devices/i-dropped-my-device-in-water/, read in Lithuanian): turn it off at
#   once, volume down and the side button for 3-4 seconds; dry it; drinks, sea and pool water speed up corrosion; a hair dryer can
#   damage it; best checked at a service centre before it is turned on. This page uses cotton swabs for the sockets; the UK page
#   says "Do not insert any object into the charging port" and 1 to 2 hours for water to evaporate
#   (samsung.com/uk/support/mobile-devices/what-to-do-if-your-water-resistant-phone-or-tablet-detects-moisture-in-the-charging-port/).
# - Samsung US (https://www.samsung.com/us/support/answer/ANS10013257/): not water-resistant, do not turn on, take to a service
#   centre; water-resistant after dirty water, rinse 1 to 3 minutes in clean water; no compressed air; corrosion may occur "even if
#   the device appears to work normally". The water drop icon:
#   samsung.com/uk/support/mobile-devices/my-device-displays-a-water-drop-icon-and-will-not-charge/. To a service centre after
#   coffee, soda or seawater: samsung.com/levant/support/mobile-devices/i-dropped-my-device-in-water/.
# - Pixel (https://support.google.com/pixelphone/answer/9280079): "Liquid or debris in USB port"; "Turn off your phone", "Do not put
#   anything into them", dry at room temperature; too hot to touch, contact support. Turning off: power and volume up, then the
#   power icon (https://support.google.com/pixelphone/answer/7374159, read in Lithuanian).
# - Electricity: "If an appliance falls into water, unplug it before you retrieve it. Never pull an appliance out of water while it
#   is plugged in" (the utility Austin Energy, https://austinenergy.com/about/Electrical-Safety/Safety-at-home); "Never touch
#   anything electrical with wet hands" (Energy Safe Victoria, energysafe.vic.gov.au, "Using electricity safely"); the supply goes
#   off by unplugging or at the fusebox (https://www.electricalsafetyfirst.org.uk, "First aid").
#   ESFI and CPSC pages refused automated reading (403), so nothing rests on them.
# - Swollen battery: power off, disconnect from chargers, don't use it, authorised service (the maker Honor,
#   https://www.honor.com/uk/blog/phone-battery-swelling-up/).
# A phone that won't charge for other reasons is not taught here.
# Pictures: wordless drawings shared by every language, media/shared/wet/: wet-plug.svg (plug pulled out, phone in a basin),
#   wet-off-android.svg (side buttons, power sign), wet-wipe-iphone.svg (case, cloth), wet-dry.svg (patting against the palm, phone on a
#   cloth, three things not to use), wet-alert-*.svg (warning with a drop, cable pulled out), wet-repair.svg (four signs), wet-plugged-in.svg (for the question: the plug still in).
#   The warning window is simplified, not a copy of a real screen.
id: 222-wet-phone
status: published
unverified: "nobody tried this with a wet phone; the steps come from Apple, Samsung and Google help pages. Not seen: how the liquid warning and Samsung's power-off button look on a real screen"
translatedFrom: {lang: lt, source: "03eddb674769", practice: "f263569bce7a"}
order: 491
group: device
reviewed: 2026-12-26
title: Phone fell in water? What to do
summary: The first minutes matter most. Take the phone out safely, wipe it, let it dry, and don't rush to charge it.
minutes: 4
recipe: how-to
level: everyday
teaches: [wet-phone]
skills: {wet-phone: Take care of a phone that got wet}
platforms: [android, iphone]
short:
  - Read this beforehand. When you need it, open it on another phone or a computer.
  - If the phone is plugged in to charge, first pull the plug out of the socket with dry hands. Only then take the phone.
  - Turn an Android phone off at once. Take off the case, wipe the phone, and pat it against your palm with the connector facing down.
  - Leave it in a dry, airy place. Rice, a hair dryer and cotton swabs can do harm.
  - Don't charge it by cable until it's fully dry. If it gets hot or swells, take it to a repair shop.
steps:
  - title: First the plug, then the phone
    kind: do
    away: none
    text: Is the phone plugged in? With dry hands, first pull the plug out of the socket (1). Then take the phone out of the water (2). With no cable, take it out at once.
    image:
      src: media/shared/wet/wet-plug.svg
      alt: 'On the left, a wall socket. 1: under it, the charger''s plug, pulled out, is ringed. 2: in a basin of water, a phone with a cable attached is ringed.'
    warning: While it's plugged in, don't touch the phone or cable. Socket wet too? Cut the power at the fuse box.
    tip: Did the charger get wet too? Stop using it. Reading this on the wet phone? Open the lesson on another device.
  - title: Turn it off and wipe it
    kind: do
    only: [android]
    away: true
    text: Hold the side button and volume down (Samsung) or volume up (Pixel) for a few seconds (1). Press the power sign (2). Take off the case and wipe the phone with a dry cloth.
    image:
      src: media/shared/wet/wet-off-android.svg
      alt: 'Two phones. 1: the buttons on the right side of a wet phone are ringed. 2: on the darkened screen, the upper round button with a power sign is ringed.'
    tip: Why turn it off? Samsung explains that moisture can damage the main board. Did the phone turn itself off already? Don't turn it on.
  - title: Take off the case and wipe it
    kind: do
    only: [iphone]
    away: none
    text: Unplug headphones or other cables and take off the case (1). Wipe the phone with a soft, dry cloth (2). If a drink or sea water got on it, turn the phone off too.
    image:
      src: media/shared/wet/wet-wipe-iphone.svg
      alt: 'Two iPhones with drops of water. 1: the case is ringed, and the phone is being pulled up out of it. 2: a cloth on the phone is ringed.'
    tip: To turn it off, hold the side button and either volume button, then drag the top slider. With a round button at the bottom, hold only the side button. Apple then says to wipe it with a slightly damp cloth.
  - title: Get the water out, let it dry
    kind: do
    away: none
    text: Hold the charging connector down and pat the phone gently against your palm (1). Leave it in a dry, airy place (2). Put nothing into the connector. No rice, hair dryer, heater or compressed air.
    image:
      src: media/shared/wet/wet-dry.svg
      alt: '1: the bottom edge of a phone above a palm is ringed; water drips from it. 2: a phone lying on a cloth on a table is ringed. On the right, rice, a hair dryer and a cotton swab have red crosses.'
    tip: Why? Bits of rice and heat can damage the phone, and an object can damage the connector. One Samsung page allows cotton swabs, Apple doesn't. It's safer to leave them out. A cool fan is fine.
  - title: Charge it only when dry
    kind: do
    only: [android]
    away: true
    text: Turn it on and charge it only when fully dry. A drop or liquid warning on the screen (1)? Unplug the cable (2) and keep drying. If it may not be water-resistant, leave it off and visit a repair shop.
    image:
      src: media/shared/wet/wet-alert-android.svg
      alt: 'A phone with a message at the top. 1: the same message with a drop, enlarged, is ringed. 2: the end of a cable pulled out of the phone''s connector is ringed.'
    tip: A connector charged while damp can corrode. Samsung says water leaves the connector in 1 to 2 hours. Does a Pixel show the warning for more than 2 hours? Contact support.
  - title: Charge it only when dry
    kind: do
    only: [iphone]
    away: true
    text: Charge it by cable only when it's fully dry, after at least 5 hours. A liquid warning on the screen (1)? Unplug the cable (2) and keep drying. It can take a whole day.
    image:
      src: media/shared/wet/wet-alert-iphone.svg
      alt: 'An iPhone with a message in the middle of the screen. 1: the same message with a drop, enlarged, is ringed. 2: the end of a cable pulled out of the phone''s connector is ringed.'
    tip: A connector charged while damp can corrode. Have a wireless charger? You can use it once the back of the phone is dry. An iPhone older than the XS gives no liquid warning, so just wait.
  - title: When to visit a repair shop
    kind: spot
    text: 'Go after sea water or a sweet drink (1). Go if the dry phone won''t charge (2), gets hot (3) or has swollen (4). Don''t charge, press or use a hot or swollen phone.'
    image:
      src: media/shared/wet/wet-repair.svg
      alt: 'Four pictures. 1: a phone in waves and a glass of drink. 2: a phone with a charger and a cross. 3: a phone, heat waves and a thermometer. 4: a phone seen from the side, its back swollen.'
    tip: Salt and dirt speed up corrosion, so have the phone checked even if it works. A water-resistant Samsung may be rinsed in clean water for 1 to 3 minutes, says its maker. Don't rinse other phones like that.
---
Does the phone work again? Corrosion inside can still come later. Check today that your photos have a backup: [Keep your photos if the phone breaks](lesson:36-photo-backup).
