---
# Kompiuterio pamoka: prisegti programą prie apatinės juostos, kad ji visada būtų čia pat. Ne mokinio tekstas.
# Kodėl ši pamoka: uždarę programą, pradedantieji nebežino, kur ją vėl rasti. Prisegta piktograma lieka apatinėje
# juostoje ir uždarius programą. 180 pamoka (paslėpti langą ir jį susigrąžinti) – greta.
# Šaltiniai (skaityta 2026-12-26):
# - „Windows“: „Jei programa jau atidaryta, dešiniuoju pelės mygtuku spustelėkite piktogramą užduočių juostoje, tada
#   pasirinkite Prisegti prie užduočių juostos“; atsegti – „Atsegti nuo užduočių juostos“ (Microsoft, lietuviškas
#   „Customize the Taskbar in Windows“, https://support.microsoft.com/lt-lt/windows/0657a50f-0cc7-dbfd-ae6b-05020b195b07).
# - „Mac“: „Control-click the app's icon in the Dock, then choose Options > Keep in Dock“; išimti – nutempti iš
#   juostos, kol pasirodys „Remove“ (Apple, „Use the Dock on Mac“, https://support.apple.com/guide/mac-help/mh35859/mac).
#   „Mac“ sąsaja lietuviškai neverčiama, todėl jo žodžiai – angliški, kaip 105, 107 ir 111 pamokose.
#   Raudonas taškas uždaro tik langą, o programa lieka juostoje, todėl patikrinti – Command ir Q.
# - „Chromebook“: „Ekrano kampe pasirinkite Paleidimo priemonę“, „Raskite norimą pridėti programą“, „Dešiniuoju pelės
#   klavišu spustelėkite programos piktogramą“, „Pasirinkite Prisegti prie lentynos“; atsegti – „Atsegti“ (Google,
#   https://support.google.com/chromebook/answer/3113576?hl=lt). Tą patį atveria paieškos klavišas kairėje, virš Shift
#   (https://computerhope.com/issues/ch001861.htm: „Press the Search key“ › „Pin to shelf“). Atidarytos programos
#   piktogramos lentynoje meniu „Google“ neaprašo, todėl pamoka eina aprašytu keliu.
# - Skaičiuotuvas yra visuose trijuose kompiuteriuose ir randamas paieška.
# - Dešinysis mygtukas jutikliniu pultu – paspaudimas dviem pirštais (169 pamoka).
# Paveikslėliai – piešiniai be žodžių (media/shared/window/pin-*.svg): apatinė juosta su atidarytu skaičiuotuvu ir
# meniu, kuriame apibrėžta prisegimo eilutė; „Mac“ – meniu su pažymėta „Options“ ir šalia „Keep in Dock“.
id: 183-pin-program
status: published
order: 458
group: device
reviewed: 2026-12-26
unverified: "„Windows“ ir „Chromebook“ meniu žodžiai – iš lietuviškų pagalbos puslapių, „Mac“ – iš angliškų; meniu tikrame kompiuteryje niekas nematė"
title: Prisekite programą prie apatinės juostos
summary: Uždarėte programą ir nebežinote, kur ją rasti? Prisekite ją prie apatinės juostos – ji visada bus ten.
minutes: 3
recipe: how-to
level: start
teaches: [pin-program]
skills: {pin-program: Prisegti programą prie apatinės juostos}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje atidarykite programą. Apatinėje juostoje dešiniuoju pelės mygtuku spustelėkite jos piktogramą ir pasirinkite **Prisegti prie užduočių juostos**.
  - „Mac“ kompiuteryje atidarykite programą. Laikydami nuspaustą Control, spustelėkite jos piktogramą apatinėje juostoje ir pasirinkite Parinktys (**Options**) › Palikti juostoje (**Keep in Dock**).
  - „Chromebook“ kompiuteryje paspauskite klavišą kairėje, virš Shift, ir parašykite programos pavadinimą. Dešiniuoju pelės mygtuku spustelėkite jos piktogramą ir pasirinkite **Prisegti prie lentynos**.
  - Piktograma liks juostoje ir uždarius programą. Spustelėsite ją – programa atsidarys.
steps:
  - title: Kaip programą rasti greičiausiai?
    kind: read
    text: Programą naudojate kasdien. Kaip ją greičiausiai atidaryti vėl, kai uždarysite?
    compare:
      - text: Prisegti jos piktogramą prie apatinės juostos
        why: Tinka. Piktograma ten liks ir uždarius programą – užteks vieno spustelėjimo.
        good: true
      - text: Kaskart ieškoti jos paieškoje
        why: Veikia, bet kaskart reikia rašyti pavadinimą.
        good: false
      - text: Niekada neuždaryti jos lango
        why: Langų daugės, o išjungus kompiuterį programa vis tiek užsidarys.
        good: false
  - title: Prisekite skaičiuotuvą
    kind: do
    only: [windows]
    away: true
    text: Paspauskite „Windows“ klavišą, parašykite „skaičiuotuvas“ ir paspauskite Enter. Apatinėje juostoje dešiniuoju pelės mygtuku spustelėkite skaičiuotuvo piktogramą (1). Pasirinkite **Prisegti prie užduočių juostos** (2).
    image:
      src: media/shared/window/pin-windows.svg
      alt: 'Ekranas su atidarytu skaičiuotuvu ir meniu. 1 – apatinėje juostoje apibrėžta skaičiuotuvo piktograma. 2 – meniu apibrėžta vidurinė eilutė su smeigtuko ženklu.'
      marked: [Prisegti prie užduočių juostos]
    tip: Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais. Meniu yra eilutė **Atsegti nuo užduočių juostos**? Programa jau prisegta.
  - title: Prisekite skaičiuotuvą
    kind: do
    only: [mac]
    away: true
    text: Laikydami nuspaustą Cmd, paspauskite tarpą, parašykite „calculator“ ir paspauskite Enter. Laikydami nuspaustą Control, spustelėkite skaičiuotuvo piktogramą apatinėje juostoje (1). Pasirinkite Parinktys (**Options**) (2) › Palikti juostoje (**Keep in Dock**) (3).
    image:
      src: media/shared/window/pin-mac.svg
      alt: 'Ekranas su skaičiuotuvu ir dviem meniu. 1 – juostoje apibrėžta skaičiuotuvo piktograma. 2 – meniu apibrėžta antroji eilutė su rodykle. 3 – šalia atsidariusiame meniu apibrėžta pirmoji eilutė.'
      marked: [Options, Keep in Dock]
    tip: Prie eilutės Palikti juostoje (**Keep in Dock**) jau yra varnelė? Programa jau prisegta.
  - title: Prisekite skaičiuotuvą
    kind: do
    only: [chromebook]
    away: true
    text: Paspauskite klavišą kairėje, virš Shift, ir parašykite „skaičiuotuvas“. Dešiniuoju pelės mygtuku spustelėkite skaičiuotuvo piktogramą (1) ir pasirinkite **Prisegti prie lentynos** (2).
    image:
      src: media/shared/window/pin-chromebook.svg
      alt: 'Ekranas su paieškos laukeliu ir meniu. 1 – paieškos rezultatuose apibrėžta pirmoji eilutė su skaičiuotuvo piktograma. 2 – meniu apibrėžta antroji eilutė su smeigtuko ženklu.'
      marked: [Prisegti prie lentynos]
    tip: Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais. Paieška skaičiuotuvo neranda? Parašykite „calculator“. Tokio pasirinkimo nėra? Ištrinkite, ką parašėte, ir dešiniuoju pelės mygtuku spustelėkite skaičiuotuvą tarp visų programų.
  - title: Patikrinkite
    kind: do
    only: [windows, chromebook]
    away: true
    text: Jei skaičiuotuvas atidarytas, uždarykite jį kryželiu viršuje dešinėje. Jo piktograma liko apatinėje juostoje (1)? Spustelėkite ją – skaičiuotuvas atsidarys.
    image:
      src: media/shared/window/pin-check.svg
      alt: 'Ekranas be langų. 1 – apatinėje juostoje apibrėžta skaičiuotuvo piktograma.'
    tip: Piktogramos nebereikia? Dešiniuoju pelės mygtuku spustelėkite ją ir pasirinkite **Atsegti nuo užduočių juostos** („Chromebook“ – **Atsegti**).
  - title: Patikrinkite
    kind: do
    only: [mac]
    away: true
    text: Laikydami nuspaustą Cmd, paspauskite Q – skaičiuotuvas užsidarys. Jo piktograma liko apatinėje juostoje (1)? Spustelėkite ją – skaičiuotuvas vėl atsidarys.
    image:
      src: media/shared/window/pin-check-mac.svg
      alt: 'Ekranas be langų. 1 – apatinėje juostoje apibrėžta skaičiuotuvo piktograma.'
    tip: Raudonas taškas uždaro tik langą, programa lieka veikti. Piktogramos nebereikia? Nutempkite ją iš juostos aukštyn, kol pasirodys užrašas Pašalinti (**Remove**), ir atleiskite pelės mygtuką.
---
Programa atidaryta, bet jos langas dingo? [Susigrąžinkite jį](lesson:180-hide-window).
