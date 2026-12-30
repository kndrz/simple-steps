---
# Pirmųjų žingsnių pamoka: išjungti vienos programėlės pranešimus. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Android“ („Google“ pagalba „Pranešimų valdymas“, https://support.google.com/android/answer/9079661?hl=lt):
#   Nustatymai › „Pranešimai“ › „Programų pranešimai“, paliesti programą ir išjungti jos pranešimus;
#   nustatymai skiriasi pagal įrenginį. „Samsung“ („One UI 8“, https://www.samsung.com/lt/support/mobile-devices/how-to-use-updated-notification-settings-in-samsung-one-ui-8/):
#   Nustatymai › „Pranešimai“ › „Programos pranešimai“. Abiejuose sąraše prie programėlės yra jungiklis.
# - „iPhone“ (lietuviškas vadovas „„iPhone“ pranešimų nustatymų keitimas“, https://support.apple.com/lt-lt/guide/iphone/iph7c3d96bab/ios,
#   skaityta 2026-12-25): „Nustatymai“ › „Pranešimai“, skiltyje „Pranešimų stilius“ bakstelėti programą,
#   išjungti „Leisti pranešimus“.
# - Praktika saugi: išjungiama tik pasirinktos programėlės pranešimai, jungiklį galima vėl įjungti.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/notifications/*.svg).
id: 55-app-notifications
status: published
order: 128
group: device
reviewed: 2026-12-25
title: Išjunkite įkyrius programėlės pranešimus
summary: Parduotuvė ar žaidimas vis zyzia? Išjunkite tik tos programėlės pranešimus, o skambučiai ir žinutės ateis kaip anksčiau.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-notifications]
skills: {app-notifications: Išjungti vienos programėlės pranešimus}
platforms: [android, iphone]
short:
  - Kiekviena programėlė turi savo pranešimų jungiklį. Išjungus vieną, kitos veikia kaip veikusios.
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Pranešimai**, tada **Programų pranešimai** ir išjunkite jungiklį prie trukdančios programėlės.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Pranešimai**, tada trukdančios programėlės pavadinimą ir išjunkite jungiklį **Leisti pranešimus**.
  - Persigalvojote? Vėl įjunkite tą patį jungiklį.
steps:
  - title: Kam to reikia
    kind: read
    text: Parduotuvės ir žaidimai siunčia pranešimus kelis kartus per dieną. Išjunkite tik trukdančios programėlės pranešimus. Pati programėlė lieka telefone, o skambučiai ir žinutės ateina kaip anksčiau.
    image:
      src: media/shared/notifications/notifications-idea.svg
      alt: 'Telefono ekranas, pilnas parduotuvės pranešimų su pirkinių krepšelio ženklu. Šalia – perbrauktas krepšelis.'
  - title: Atidarykite pranešimų sąrašą
    kind: do
    only: [android]
    away: true
    text: Atidarykite telefono nustatymus – pradžios ekrane paspauskite krumpliaratį. Paspauskite **Pranešimai** (1), tada **Programų pranešimai** (2).
    image:
      src: media/shared/notifications/notifications-open-android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su varpelio ženklu. 2 – kitame ekrane apibrėžta pirmoji eilutė.'
      marked: [Pranešimai, Programų pranešimai]
    tip: Krumpliaračio pradžios ekrane nėra? Perbraukite aukštyn – jis bus visų programėlių sąraše. „Samsung“ telefone ši eilutė vadinasi „Programos pranešimai“. Sąraše nematote reikiamos programėlės? Viršuje vietoj žodžio „Naujausios“ pasirinkite „Visos programos“.
  - title: Išjunkite vienos programėlės pranešimus
    kind: do
    only: [android]
    away: true
    sensitive: false
    text: Raskite programėlę, kuri jums trukdo. Neseniai pranešimų siuntusios programėlės būna viršuje. Paspauskite jungiklį šalia jos (1), kad jis pasislinktų į kairę ir taptų pilkas. Banko ir „Smart-ID“ jungiklių nelieskite.
    image:
      src: media/shared/notifications/notifications-off-android.svg
      alt: 'Programėlių sąrašas su jungikliais. 1 – apibrėžtas antros eilutės jungiklis, jis dar įjungtas, žalias.'
      marked: [jungiklį]
  - title: Atidarykite pranešimų sąrašą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite telefono nustatymus – pradžios ekrane paspauskite pilką krumpliaratį. Paspauskite **Pranešimai** (1). Žemiau, skiltyje „Pranešimų stilius“, paspauskite jums trukdančios programėlės pavadinimą (2).
    image:
      src: media/shared/notifications/notifications-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su varpelio ženklu. 2 – programėlių sąraše apibrėžta antroji eilutė.'
      marked: [Pranešimai]
  - title: Išjunkite pranešimus
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Viršuje išjunkite jungiklį **Leisti pranešimus** (1). Jis pasislinks į kairę ir taps pilkas, o žemiau esantys nustatymai dings. Banko ir „Smart-ID“ pranešimų neišjunkite.
    image:
      src: media/shared/notifications/notifications-off-iphone.svg
      alt: '„iPhone“ ekranas. 1 – viršuje apibrėžtas išjungtas, pilkas jungiklis, žemiau tuščia.'
      marked: [Leisti pranešimus]
---
Banko ir „Smart-ID“ pranešimais patvirtinate prisijungimą ir mokėjimus, todėl jų neišjunkite. Pasigedote išjungtų pranešimų? Vėl įjunkite tos programėlės jungiklį. Norite tylos visam telefonui, pavyzdžiui, per susirinkimą? Tam yra tylusis režimas.
