---
# Pamoka: spausdintuvas nespausdina – patikrinti jį, paleisti iš naujo ir atšaukti užstrigusius darbus („Windows“).
#   Ne mokinio tekstas.
# Kodėl ši pamoka: paspaudus „Spausdinti“ nieko nevyksta, todėl žmonės spaudžia vėl ir vėl, o paskui spausdintuvas
#   išspausdina viską iš karto arba visai užstringa. Dažniausiai padeda jį paleisti iš naujo ir atšaukti laukiančius
#   darbus. Šalia – 57 (atsispausdinti dokumentą), 125 (paleisti kompiuterį iš naujo).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba lietuviškai apie spausdintuvo ryšio ir spausdinimo problemas „Windows“ sistemoje
#   (fix-printer-connection-and-printing-problems-in-windows, atnaujinta 2026-12-17): „Išjunkite spausdintuvą ir
#   atjunkite jį nuo maitinimo šaltinio, palaukite 30 sekundžių“; patikrinti USB laidą, belaidį ryšį, popierių,
#   rašalą, dangtį ir įstrigusį lapą.
# - „Microsoft“ pagalba lietuviškai apie neprisijungusį spausdintuvą (troubleshooting-offline-printer-problems-in-windows,
#   atnaujinta 2026-12-17): „Pasirinkite spausdintuvą ir atsidariusiame puslapyje pasirinkite Atidaryti spausdinimo
#   eilę.“ „Spustelėkite ... (daugtaškį) ir pasirinkite Atšaukti visus, jei yra laukiančių darbų.“ Belaidis
#   spausdintuvas turi būti tame pačiame tinkle kaip kompiuteris.
# - Spausdintuvų nustatymai atidaromi paieška meniu Pradžia. Jų pavadinimas „Microsoft“ puslapiuose rašomas nevienodai
#   („&“ ir „ir“), todėl pamoka sako „pirmą rezultatą“. Trijų taškų vietos lange niekas nematė – piešinys rodo idėją.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/printfix/. Šalies faktų nėra.
id: 446-printer-wont-print
status: published
unverified: "Spausdintuvų nustatymų ir spausdinimo eilės langų lietuviškai tikrame ekrane niekas nematė; žodžiai paimti iš „Microsoft“ pagalbos"
order: 715
group: device
reviewed: 2026-12-28
title: Spausdintuvas nespausdina? Paleiskite jį iš naujo ir išvalykite eilę
summary: Paspaudėte „Spausdinti“, o spausdintuvas tyli? Patikrinkite jį, paleiskite iš naujo ir kompiuteryje atšaukite užstrigusius darbus.
minutes: 3
recipe: how-to
level: everyday
teaches: [printer-fix]
skills: {printer-fix: Vėl priversti spausdintuvą spausdinti}
uses: [print]
platforms: [windows]
short:
  - Spausdintuvas tyli? Mygtuko „Spausdinti“ daugiau nespauskite – lapai tik kaupsis eilėje.
  - Patikrinkite, ar spausdintuvas įjungtas ir ar jame yra popieriaus.
  - Išjunkite jį, ištraukite laidą iš lizdo, palaukite 30 sekundžių ir vėl įjunkite.
  - Vis tiek tyli? Kompiuteryje atidarykite spausdinimo eilę ir atšaukite visus darbus.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Paspaudėte „Spausdinti“, bet spausdintuvas tyli. Ką darote?
    compare:
      - text: Spaudžiu „Spausdinti“ dar kelis kartus
        why: Ne. Tie lapai lauks eilėje ir vėliau gali išlįsti visi iš karto.
        good: false
      - text: Patikrinu spausdintuvą
        why: Tinka. Dažnai jis tiesiog išjungtas, be popieriaus ar užstrigęs.
        good: true
  - title: Patikrinkite spausdintuvą
    kind: do
    away: none
    text: Pažiūrėkite, ar dega spausdintuvo lemputė (1) ir ar dėkle yra popieriaus (2).
    image:
      src: media/shared/printfix/check.svg
      alt: 'Spausdintuvas. 1 – priekyje apibrėžta šviečianti žalia lemputė. 2 – apačioje apibrėžtas ištrauktas dėklas su popieriaus lapais.'
    tip: Mirksi raudona ar oranžinė lemputė? Gal įstrigo lapas ar baigėsi rašalas. Pažiūrėkite, ką rodo spausdintuvo ekranėlis.
  - title: Paleiskite spausdintuvą iš naujo
    kind: do
    away: none
    text: Išjunkite spausdintuvą ir ištraukite jo laidą iš lizdo (1). Palaukite 30 sekundžių, įkiškite laidą ir spausdintuvą įjunkite.
    image:
      src: media/shared/printfix/restart.svg
      alt: 'Spausdintuvas ir sieninis lizdas. 1 – apibrėžtas iš lizdo ištrauktas spausdintuvo laido kištukas. Šalia – laikrodis.'
  - title: Atidarykite spausdintuvų nustatymus
    kind: do
    away: true
    text: Kompiuteryje apačioje spustelėkite „Windows“ ženklą (1) ir įrašykite „spausdintuvai“. Viršuje spustelėkite pirmą rezultatą (2).
    image:
      src: media/shared/printfix/search.svg
      alt: 'Kompiuterio ekranas su atidarytu meniu. 1 – apačioje apibrėžtas „Windows“ ženklas iš keturių kvadratėlių. 2 – meniu viršuje, po paieškos laukeliu, apibrėžta pirmoji eilutė su spausdintuvo ženklu.'
    tip: Klaviatūroje yra „Windows“ klavišas su tuo pačiu ženklu. Paspauskite jį ir iškart rašykite.
  - title: Atidarykite spausdinimo eilę
    kind: do
    away: true
    text: Pasirinkite savo spausdintuvą (1), tada **Atidaryti spausdinimo eilę** (2).
    image:
      src: media/shared/printfix/queue-open.svg
      alt: 'Nustatymų langas. 1 – dešinėje apibrėžta eilutė su spausdintuvo ženklu. 2 – atsidariusiame puslapyje apibrėžta pirmoji eilutė.'
      marked: [Atidaryti spausdinimo eilę]
  - title: Atšaukite laukiančius darbus
    kind: do
    away: true
    text: Spustelėkite tris taškus (1), tada **Atšaukti visus** (2). Paskui atsispausdinkite dokumentą dar kartą.
    image:
      src: media/shared/printfix/cancel.svg
      alt: 'Spausdinimo eilės langas su trimis laukiančiais dokumentais. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – atsidariusiame meniu apibrėžta eilutė.'
      marked: [Atšaukti visus]
    tip: Eilė tuščia ar spausdintuvas vis tiek tyli? Paleiskite kompiuterį iš naujo ir atsispausdinkite dokumentą dar kartą.
---
Spausdintuvas prijungtas be laido, per „Wi-Fi“? Jis ir kompiuteris turi būti prisijungę prie to paties „Wi-Fi“. Niekas nepadėjo? Neškite spausdintuvą į taisyklą ir pasakykite, ką jau bandėte.

Kaip atsispausdinti dokumentą, rodo pamoka [„Atsispausdinkite dokumentą“](lesson:57-print).

Kaip tvarkingai paleisti kompiuterį iš naujo, rodo pamoka [„Tvarkingai paleiskite kompiuterį iš naujo“](lesson:125-restart-computer).
