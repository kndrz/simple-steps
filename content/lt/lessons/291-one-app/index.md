---
# Įrenginio pamoka: telefone palikti atidarytą tik vieną programėlę („Android“ – programos prisegimas, „iPhone“ –
# ribotoji prieiga). Ne mokinio tekstas.
# Kodėl ši pamoka: vaikui duotas telefonas po minutės atsiduria žinutėse, nuotraukose ar banko programėlėje; prisegta
# programėlė lieka viena, o išeiti galima tik su savininko kodu. 271 (paslėptos nuotraukos) ir 49 (ekrano užraktas) – šalia.
# Faktai (skaityta 2026-12-27):
# - „Android“ (https://support.google.com/android/answer/9455138?hl=lt): „Palieskite Sauga arba Sauga ir vietovė“ ›
#   „Išplėstiniai“ › „Programos prisegimas“, „Įjunkite funkciją Programos prisegimas“; prisegti – „Perbraukite į viršų
#   iki ekrano vidurio ir palaikykite“ („Naršymas 3 mygtukais: palieskite „Apžvalga““), „Vaizdo viršuje palieskite
#   programos piktogramą“, „Palieskite „Prisegti““; atsegti – „perbraukite aukštyn ir palaikykite“ (3 mygtukai –
#   „Atgal“ ir „Apžvalga“ kartu); „norint atsegti programą reikia pateikti PIN kodą, atrakinimo piešinį arba
#   slaptažodį“. Kelias meniu skiriasi pagal gamintoją („Samsung“ – „Sauga ir privatumas“ › „Daugiau saugos
#   nustatymų“, angl. „Allow apps to be pinned“, samsung.com/us ANS10004865), todėl pamoka naudoja nustatymų paiešką (134).
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph7fad0d10/ios ir „iOS 26.7.1“ lietuviški vertimai,
#   applelocalization.com): „Ribotoji prieiga“ (Prieinamumas › Ribotoji prieiga), „Prieigos kodo nustatymai“,
#   „Ribotosios prieigos kodo nustatymas“, mygtukas „Pradėti“ (GAXSessionManager.start); baigti – tris kartus
#   spustelėti šoninį mygtuką (SE – pradžios mygtuką) ir įvesti kodą. Lietuviškame vadove mygtukas „End“ neįvardytas,
#   o „Baigti“ – ir šios svetainės mygtuko žodis (tests/unit/nav-words.test.ts), todėl pamoka sako tik, kur jis yra.
# - Pamoka neriboja, ką vaikas daro pačioje programėlėje: tai sakoma tekste po žingsnių.
# Paveikslėliai – piešiniai be žodžių (media/shared/oneapp/): prisegta programėlė ir perbrauktos kitos; „Android“
# paieška ir jungiklis, braukimas ir apžvalgos meniu, užrakinimo ekranas; „iPhone“ paieška ir jungiklis, šoninis
# mygtukas ir ribotosios prieigos ekranas.
id: 291-one-app
status: published
order: 560
group: device
reviewed: 2026-12-27
unverified: "„Android“ žodžiai – iš lietuviško „Google“ pagalbos puslapio, „iPhone“ – iš „iOS 26“ vertimų; ekranų tikrame telefone niekas nematė"
title: Duodate telefoną vaikui? Palikite jam tik vieną programėlę
summary: Vaikas žiūri filmukus, o po minutės jau naršo jūsų žinutes ar nuotraukas? Telefonas gali laikyti atidarytą vieną programėlę, kol įrašysite savo kodą.
minutes: 4
recipe: how-to
level: everyday
teaches: [one-app]
skills: {one-app: Palikti telefone atidarytą tik vieną programėlę}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - „Android“ telefone nustatymuose įjunkite funkciją **Programos prisegimas**.
  - Atidarykite programėlę, perbraukite nuo apačios aukštyn ir palaikykite pirštą. Paspauskite jos piktogramą, tada **Prisegti**. Atsegsite lygiai taip perbraukę ir įrašę savo PIN kodą.
  - „iPhone“ telefone nustatymuose įjunkite funkciją **Ribotoji prieiga**. Programėlėje tris kartus spustelėkite šoninį mygtuką ir paspauskite **Pradėti**.
  - Baigsite lygiai taip – tris kartus spustelėję mygtuką ir įrašę kodą.
steps:
  - title: Kas pasikeis
    kind: read
    text: Ekrane liks tik prisegta programėlė. Vaikas negalės grįžti į pradžios ekraną ar atidaryti kitų programėlių. Išeiti galėsite tik jūs, įrašę savo kodą.
    image:
      src: media/shared/oneapp/idea.svg
      alt: 'Telefone atidaryta vaizdo įrašų programėlė, ant jo – smeigtuko ženklas. Aplink – perbrauktos kitų programėlių piktogramos: žinutės, nuotraukos, paštas.'
  - title: Įjunkite prisegimą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paieškoje parašykite „prisegimas“. Paspauskite **Programos prisegimas** (1) ir įjunkite jungiklį (2).
    image:
      src: media/shared/oneapp/android-on.svg
      alt: 'Du telefonai. 1 – nustatymų paieškos rezultatuose apibrėžta pirma eilutė. 2 – kitame ekrane, po smeigtuko ženklu, apibrėžtas išjungtas jungiklis.'
      marked: [Nustatymai, Programos prisegimas]
    tip: Paieška nieko nerado? Parašykite „prisegti“ – kai kurių gamintojų telefonuose funkcija vadinasi kitaip.
  - title: Prisekite programėlę
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę, kurią duosite vaikui. Perbraukite nuo apačios aukštyn ir palaikykite pirštą (1). Paspauskite programėlės piktogramą (2), tada **Prisegti** (3).
    image:
      src: media/shared/oneapp/android-pin.svg
      alt: 'Du telefonai. 1 – vaizdo įrašų programėlė, rodyklė nuo apačios aukštyn. 2 – kitame ekrane virš programėlės lango apibrėžta apvali piktograma. 3 – po ja esančiame meniu apibrėžta pirma eilutė.'
      marked: [Prisegti]
    tip: Apačioje trys mygtukai? Vietoj braukimo paspauskite kvadratą.
  - title: Kaip atsegti
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Kai vaikas baigs, perbraukite nuo apačios aukštyn ir palaikykite pirštą (1). Atsiras užrakinimo ekranas – įrašykite savo PIN kodą (2).
    image:
      src: media/shared/oneapp/android-unpin.svg
      alt: 'Du telefonai. 1 – prisegta programėlė, rodyklė nuo apačios aukštyn. 2 – užrakinimo ekranas, virš skaičių apibrėžti keturi PIN kodo taškai.'
    tip: Apačioje trys mygtukai? Vienu metu palaikykite pirštus ant mygtuko „Atgal“ ir ant kvadrato.
  - title: Įjunkite ribotąją prieigą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paieškoje parašykite „ribotoji“. Paspauskite **Ribotoji prieiga** (1) ir įjunkite jungiklį (2).
    image:
      src: media/shared/oneapp/iphone-on.svg
      alt: 'Du telefonai. 1 – nustatymų paieškos rezultatuose apibrėžta eilutė su mėlynu žmogaus ženklu. 2 – kitame ekrane apibrėžtas išjungtas jungiklis.'
      marked: [Nustatymai, Ribotoji prieiga]
    tip: Paieška nieko nerado? Paspauskite „Prieinamumas“ – ribotoji prieiga yra sąrašo apačioje.
  - title: Pradėkite
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Atidarykite programėlę, kurią duosite vaikui. Tris kartus greitai spustelėkite šoninį mygtuką (1). Viršuje dešinėje paspauskite **Pradėti** (2).
    image:
      src: media/shared/oneapp/iphone-start.svg
      alt: 'Du telefonai. 1 – prie šoninio mygtuko trys brūkšneliai. 2 – kitame ekrane, virš sumažintos programėlės, apibrėžtas mėlynas žodis viršuje dešinėje.'
      marked: [Pradėti]
    tip: Pirmą kartą reikės sugalvoti kodą – įrašykite jį du kartus. Telefono apačioje yra apvalus mygtukas? Tris kartus spustelėkite jį.
  - title: Kaip baigti
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Tris kartus spustelėkite šoninį mygtuką ir įrašykite kodą (1). Tada paspauskite mygtuką viršuje kairėje (2).
    image:
      src: media/shared/oneapp/iphone-end.svg
      alt: 'Du telefonai. 1 – prie šoninio mygtuko trys brūkšneliai, ekrane – skaičių klavišai kodui. 2 – kitame ekrane apibrėžtas mėlynas žodis viršuje kairėje.'
---
Prisegimas apsaugo tik tada, kai telefonas užrakintas kodu. Užrakto dar neturite? [Užrakinkite telefoną PIN kodu](lesson:49-screen-lock).

Pačioje programėlėje vaikas gali daryti viską, ką ji leidžia: filmukų programėlėje – paspausti ir kitą įrašą.
