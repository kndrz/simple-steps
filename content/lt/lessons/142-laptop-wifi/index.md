---
# Kompiuterio pamoka: prijungti nešiojamąjį kompiuterį prie „Wi-Fi“. Ne mokinio tekstas.
# Kodėl ši pamoka: 37 pamoka – tik telefonams; naujam kompiuteriui, viešbučiui ar bibliotekai reikia to paties.
# 140 pamoka (sužinoti slaptažodį) – kaimynė.
# Faktai (skaityta 2026-12-26):
# - „Windows 11“: „Užduočių juostoje pasirinkite tinklo, garso arba akumuliatoriaus piktogramas“; „Sparčiajame parametre
#   Wi-Fi pasirinkite Valdyti Wi-Fi ryšius“ (rodyklė); „Pasirinkite reikiamą „Wi-Fi“ tinklą, tada pasirinkite Prisijungti“;
#   „Įveskite tinklo slaptažodį, tada pasirinkite Toliau“ („Microsoft“ lt „Prisijungimas prie „Wi-Fi“ tinklo „Windows““).
# - „Chromebook“: „apačioje dešinėje pasirinkite laiką“; „Wi-Fi“ tinklas; „Įveskite tinklo slaptažodį“; „Prisijungti“
#   („Google“ lt pagalba 1047420).
# - „Mac“: „Wi-Fi“ būsenos meniu juostoje, tinklas, slaptažodis, „Join“ („Apple“ mchlp1180, en; lietuviško užrašo
#   nematėme).
# Lietuviškų ekranų niekas nematė, todėl unverified. Piešiniai be žodžių (media/shared/laptop-wifi/).
id: 142-laptop-wifi
status: published
order: 382
group: device
reviewed: 2026-12-26
unverified: "Žodžiai – iš „Microsoft“, „Google“ ir „Apple“ pagalbos puslapių; lietuviškų ekranų niekas nematė"
title: Prijunkite kompiuterį prie „Wi-Fi“
summary: Naujas kompiuteris, viešbutis ar biblioteka? „Wi-Fi“ ženklas – prie laikrodžio, slaptažodis – ant lipduko ar pas šeimininkus.
minutes: 3
recipe: how-to
level: everyday
teaches: [connect-wifi-computer]
skills: {connect-wifi-computer: Prijungti kompiuterį prie „Wi-Fi“}
platforms: [windows, mac, chromebook]
short:
  - Spustelėkite „Wi-Fi“ ženklą prie laikrodžio („Chromebook“ – patį laiką, „Mac“ – viršuje dešinėje).
  - Sąraše spustelėkite savo tinklo pavadinimą.
  - Įrašykite slaptažodį ir spustelėkite „Prisijungti“ („Windows“ – „Toliau“, „Mac“ – „Join“).
  - Prie laikrodžio atsirado lankeliai? Prisijungėte. Kitą kartą kompiuteris prisijungs pats.
steps:
  - title: Raskite tinklą ir slaptažodį
    kind: read
    text: |
      Namuose ieškokite modemo (interneto dėžutės) lipduko. Pavadinimas (1) dažnai pažymėtas žodžiu „SSID“ ar „WLAN“, slaptažodis (2) – „Password“ ar „Key“. Viešbutyje paklauskite darbuotojų. Kompiuteris be interneto? Pamoką skaitykite telefone.
    image:
      src: media/shared/wifi/router-label.svg
      alt: 'Modemas su dviem antenomis ir jo lipdukas, padidintas. 1 – eilutė su „Wi-Fi“ ženklu, tinklo pavadinimas. 2 – eilutė su rakto ženklu, slaptažodis.'
    tip: Lipduko slaptažodis netinka? Kaip jį sužinoti telefone, kuris jau prisijungęs, rodo 140 pamoka.
  - title: Atidarykite tinklų sąrašą
    kind: do
    only: [windows]
    away: true
    text: Apačioje dešinėje spustelėkite tinklo ženklą (1) – neprisijungus jis atrodo kaip gaublys. „Wi-Fi“ langelyje spustelėkite rodyklę (2), tada savo tinklo pavadinimą (3) ir **Prisijungti** (4).
    image:
      src: media/shared/laptop-wifi/wifi-windows.svg
      alt: 'Ekranas. 1 – ženklai prie laikrodžio. 2 – rodyklė mėlyname „Wi-Fi“ langelyje. 3 – pirmoji tinklo eilutė. 4 – po ja mėlynas mygtukas.'
      marked: [Prisijungti]
    tip: Rodyklė vadinasi „Valdyti Wi-Fi ryšius“. „Wi-Fi“ langelis pilkas? Pirma spustelėkite jį – „Wi-Fi“ įsijungs.
  - title: Atidarykite tinklų sąrašą
    kind: do
    only: [mac]
    away: true
    text: Viršuje dešinėje spustelėkite „Wi-Fi“ ženklą (1), tada savo tinklo pavadinimą (2).
    image:
      src: media/shared/laptop-wifi/wifi-mac.svg
      alt: 'Ekranas. 1 – viršutinėje juostoje dešinėje apibrėžtas „Wi-Fi“ ženklas. 2 – atsidariusiame sąraše apibrėžta pirmoji tinklo eilutė.'
    tip: Savo tinklo nematote? Sąrašo apačioje spustelėkite „Other Networks“ (kiti tinklai).
  - title: Atidarykite tinklų sąrašą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką (1). Spustelėkite rodyklę „Wi-Fi“ langelyje (2), tada savo tinklo pavadinimą (3).
    image:
      src: media/shared/laptop-wifi/wifi-chromebook.svg
      alt: 'Ekranas. 1 – apačioje dešinėje apibrėžtas laikas. 2 – atsidariusiame lange apibrėžta rodyklė mėlyname „Wi-Fi“ langelyje. 3 – sąraše apibrėžta pirmoji tinklo eilutė.'
    tip: „Wi-Fi“ langelis pilkas? Pirma spustelėkite jį – „Wi-Fi“ įsijungs.
  - title: Įrašykite slaptažodį
    kind: do
    away: true
    sensitive: true
    text: Įrašykite slaptažodį (1) tiksliai kaip lipduke („Windows“ jį vadina tinklo saugos raktu) ir spustelėkite mėlyną mygtuką (2). Prie laikrodžio atsiras „Wi-Fi“ lankeliai – prisijungėte.
    image:
      src: media/shared/laptop-wifi/wifi-password-computer.svg
      alt: 'Ekranas. Lange 1 – apibrėžtas slaptažodžio laukelis su taškeliais. 2 – apačioje apibrėžtas mėlynas mygtukas. Laukelis gali būti ir tame pačiame tinklų sąraše.'
    tip: „Windows“ mygtukas – „Toliau“, „Chromebook“ – „Prisijungti“, „Mac“ – „Join“. Didžiosios ir mažosios raidės skiriasi. Viešbutyje dar gali atsidaryti puslapis, kuriame reikia sutikti su taisyklėmis.
---
Viešajame „Wi-Fi“ (kavinėje, stotyje) neprisijunkite prie banko, jei nebūtina – geriau tai daryti namuose arba per telefono internetą.
