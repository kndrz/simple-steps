---
# Nauja tema (2026-12-24): telefonas prisijungia prie „Wi-Fi“ namuose ar svečiuose. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Atidarykite įrenginio Nustatymų programą. Palieskite Tinklas ir internetas … Internetas. Palieskite
#   sąraše esantį tinklą. Tinklai, kuriuose būtinas slaptažodis, yra pažymėti užrakto piktograma“; „palieskite
#   Prisijungti“ (https://support.google.com/android/answer/9075847, skaityta hl=lt ir hl=en: Network & internet,
#   Internet, Connect). Kelią iki šios eilutės gamintojai pavadina skirtingai, todėl žingsnis moko ieškoti, kaip
#   27 pamoka (nustatymų didinamasis stiklas).
# - „iPhone“: „Atidarykite programą „Nustatymai“. Bakstelėkite „Wi-Fi“, tada įjunkite „Wi-Fi“. … bakstelėkite tinklo
#   pavadinimą ir įveskite slaptažodį“; prisijungus – mėlyna varnelė prie pavadinimo ir „Wi-Fi“ piktograma
#   viršutiniame ekrano kampe (https://support.apple.com/lt-lt/guide/iphone/iphd1cf4268/ios ir
#   https://support.apple.com/lt-lt/111107). Slaptažodžio lango mygtuko žodžio lietuviškai niekur neperskaitėme,
#   todėl pamoka nurodo jo vietą (viršuje dešinėje), o ne žodį.
# - „iPhone“ prie žinomų tinklų prisijungia pats (tas pats „Apple“ puslapis); „Android“ – taip pat
#   (https://support.google.com/android/answer/9075847: „automatiškai prisijungia“).
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/wifi/).
id: 37-connect-wifi
status: published
order: 105
group: device
reviewed: 2026-12-24
title: Prisijunkite prie „Wi-Fi“
summary: Prijunkite telefoną prie „Wi-Fi“ namuose ar svečiuose – užtruksite minutę. Pasirinkite tinklą, įrašykite slaptažodį ir pamatysite ženklą ekrane.
minutes: 3
recipe: how-to
level: everyday
teaches: [connect-wifi]
platforms: [android, iphone]
short:
  - Namuose tinklo pavadinimas ir slaptažodis dažnai būna parašyti lipduke ant modemo (interneto dėžutės). Svečiuose paklauskite šeimininkų.
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite didinamąjį stiklą, parašykite „Wi-Fi“ ir paspauskite pirmąją eilutę **„Wi-Fi“**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai** ir paspauskite **„Wi-Fi“**.
  - Paspauskite tinklo pavadinimą ir įrašykite slaptažodį.
  - Ekrano viršuje atsirado „Wi-Fi“ ženklas – keli lankeliai? Vadinasi, prisijungėte. Kitą kartą telefonas prisijungs pats.
steps:
  - title: Raskite pavadinimą ir slaptažodį
    kind: read
    text: Tinklo pavadinimo ir slaptažodžio ieškokite lipduke ant modemo (interneto dėžutės). Pavadinimas (1) dažnai pažymėtas „SSID“ arba „WLAN“, slaptažodis (2) – „Password“ arba „Key“. Svečiuose paklauskite šeimininkų.
    image:
      src: media/shared/wifi/router-label.svg
      alt: 'Modemas su dviem antenomis ir jo lipdukas, padidintas. 1 – eilutė su „Wi-Fi“ ženklu, tinklo pavadinimas. 2 – eilutė su rakto ženklu, slaptažodis.'
    tip: Lipduke vietoj žodžių gali būti ženklai – „Wi-Fi“ lankeliai prie pavadinimo ir raktas prie slaptažodžio.
  - title: Atidarykite „Wi-Fi“ sąrašą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „Wi-Fi“ ir paspauskite pirmąją eilutę **„Wi-Fi“** (2).
    image:
      src: media/shared/wifi/android-open.svg
      alt: 'Du telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta eilutė su „Wi-Fi“ ženklu.'
      marked: [didinamąjį stiklą, „Wi-Fi“]
      unmarked: {Nustatymai: earlier}
    tip: '„Wi-Fi“ išjungtas? Įjunkite jungiklį sąrašo viršuje.'
  - title: Atidarykite „Wi-Fi“ sąrašą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **„Wi-Fi“** (1).
    image:
      src: media/shared/wifi/iphone-open.svg
      alt: '„iPhone“ nustatymai. 1 – apibrėžta eilutė su „Wi-Fi“ ženklu. Dešinėje ta pati eilutė padidinta.'
      marked: [„Wi-Fi“]
      unmarked: {Nustatymai: earlier}
    tip: '„Wi-Fi“ išjungtas? Įjunkite jungiklį sąrašo viršuje.'
  - title: Prisijunkite prie tinklo
    kind: do
    sensitive: true
    only: [android]
    away: true
    text: Paspauskite savo tinklo pavadinimą (1) – tokį patį kaip lipduke. Spynelė prie jo reiškia, kad reikės slaptažodžio. Įrašykite jį (2) ir paspauskite **Prisijungti** (3).
    image:
      src: media/shared/wifi/android-join.svg
      alt: 'Du telefonai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – atsidariusiame lange apibrėžtas slaptažodžio laukelis. 3 – apibrėžtas tamsus mygtukas po juo.'
      marked: [Prisijungti]
    tip: Neprisijungia? Įrašykite slaptažodį dar kartą. Didžiosios ir mažosios raidės skiriasi.
  - title: Prisijunkite prie tinklo
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: Paspauskite savo tinklo pavadinimą (1) – tokį patį kaip lipduke. Spynelė prie jo reiškia, kad reikės slaptažodžio. Įrašykite jį (2) ir paspauskite žodį viršuje dešinėje (3).
    image:
      src: media/shared/wifi/iphone-join.svg
      alt: 'Du „iPhone“ ekranai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – apibrėžtas slaptažodžio laukelis. 3 – apibrėžtas žodis viršuje dešinėje.'
    tip: Neprisijungia? Įrašykite slaptažodį dar kartą. Didžiosios ir mažosios raidės skiriasi.
  - title: Pažiūrėkite į ženklą
    kind: do
    away: true
    text: Ekrano viršuje atsirado „Wi-Fi“ ženklas – keli lankeliai? Vadinasi, prisijungėte. Kitą kartą telefonas prisijungs pats.
    image:
      src: media/shared/wifi/done.svg
      alt: Telefone tinklų sąrašas, prie pirmojo tinklo mėlyna varnelė. Ekrano viršuje apibrėžtas „Wi-Fi“ ženklas. Dešinėje jis padidintas.
    tip: Ženklo nėra, o tinklų sąraše prie pavadinimo varnelė? Vadinasi, prisijungėte. Kai kuriuose telefonuose ženklas mažas.
---
Pas draugus ar viešbutyje elkitės taip pat: paprašykite tinklo pavadinimo ir slaptažodžio.
