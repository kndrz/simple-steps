---
# Įrenginio pamoka: telefonas atsirakina pirštu ar veidu, o kodas lieka atsargai. Ne mokinio tekstas.
# Kodėl ši pamoka: 49 pamokos tęsinys. Kodą rinkti kaskart nusibosta, todėl dalis žmonių užrakto atsisako.
# Faktai (2026-12-25):
# - „Pixel“: „Nustatymai“ › „Sauga ir privatumas“ › „Įrenginio atrakinimas“ › „Piršto atspaudas“. Be ekrano užrakto
#   pirma prašoma atsarginio PIN kodo; „Uždėkite pirštą ant piršto atspaudo piktogramos ir palaukite, kol piršto
#   atspaudo jutiklis pradės šviesti ir vibruoti“ (senesniuose jutiklis nugarėlėje); iki keturių pirštų; PIN reikia
#   paleidus iš naujo ir praėjus 72 val. (https://support.google.com/pixelphone/answer/6285273?hl=lt). „Google“
#   lietuviškai piršto atspaudą vadina ir „kontroliniu kodu“ („Pridėti kontrolinį kodą“,
#   https://help.motorola.com/hc/3516/15/global/lt-lt/CGT1602100803.html), todėl patarimas tai paaiškina.
# - „Samsung“: „Nustatymai“ › „Biometriniai duomenys ir sauga“ › „Pirštų atspaudai“ › „Tęsti“; pirštą kelti ir vėl
#   dėti, kol užregistruos; PIN reikia paleidus iš naujo („Galaxy S22“,
#   https://www.samsung.com/lt/support/mobile-devices/how-to-use-and-set-up-fingerprint-recognition-to-unlock-the-galaxy-s22-series/).
#   Naujesnių meniu žodžių niekas nepatikrino, todėl žingsnis moko ieškoti „piršt“: randa ir „Piršto atspaudas“,
#   ir „Pirštų atspaudai“. 2 žingsnio mygtukai kabutėse: „Sutinku“ („Pixel“, įprastas „Android“ vertimas) ir
#   „Tęsti“ („Samsung“ puslapis); tikrame ekrane jų niekas neperskaitė.
# - „iPhone“: „Nustatymai“ › „„Face ID“ ir prieigos kodas“ › „Nustatyti „Face ID““, mygtukas „Pradėti“; prieigos
#   kodas būtinas (https://support.apple.com/lt-lt/guide/iphone/iph6d162927a/ios). „Touch ID“: „„Touch ID“ ir
#   prieigos kodas“ › „Įtraukti piršto atspaudą“ (https://support.apple.com/lt-lt/guide/iphone/iph672384a0b/ios).
#   Kodo „iPhone“ prašo įjungus ar paleidus iš naujo, po 48 val. ir po 5 nesėkmingų bandymų
#   (https://support.apple.com/102381).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/lock/): „Android“ paieška su piršto
# atspaudo eilute; piršto atspaudo ženklas ekrano apačioje, tada su pilnu žaliu ratu; užgesęs telefonas su apibrėžtu
# šoniniu mygtuku ir užrakintas ekranas su ženklu; „iPhone“ nustatymai su veido eilute ir mėlyna eilute; mėlynas
# mygtukas ir veidas apskritime su brūkšneliais; užgesęs „iPhone“ ir užrakintas ekranas su brūkšniu apačioje.
id: 87-finger-face
status: published
order: 315
group: device
reviewed: 2026-12-25
unverified: "Žodžiai – iš „Google“, „Samsung“ ir „Apple“ lietuviškų pagalbos puslapių; tikrame telefone jų ir jutiklio vietos niekas nepatikrino"
title: Atrakinkite telefoną pirštu ar veidu
summary: Nusibodo kaskart rinkti kodą? Telefonas atsirakins, kai jį paliesite pirštu ar į jį pažiūrėsite, o kodas liks atsargai.
minutes: 4
recipe: how-to
level: everyday
teaches: [finger-face-unlock]
uses: [screen-lock]
skills: {finger-face-unlock: Atrakinti telefoną pirštu ar veidu}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paieškoje parašykite „piršt“ ir paspauskite piršto atspaudo eilutę.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **„Face ID“ ir prieigos kodas**, tada **Nustatyti „Face ID“**.
  - Įrašykite savo kodą, tada kelis kartus palieskite jutiklį pirštu arba lėtai pasukite galvą ratu.
  - Paleistas iš naujo telefonas vėl paprašys kodo. Kodą laikykite užsirašę namuose, ne prie telefono.
steps:
  - title: Raskite piršto atspaudo nustatymą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „piršt“ – tiek užtenka – ir paspauskite eilutę su piršto atspaudo ženklu (2).
    image:
      src: media/shared/lock/finger-find-android.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su piršto atspaudo ženklu.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: „Samsung“ telefone eilutė vadinasi „Pirštų atspaudai“, kituose – „Piršto atspaudas“. Telefono kalba – anglų? Parašykite „fingerprint“.
  - title: Pridėkite piršto atspaudą
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Įrašykite PIN kodą ir spauskite „Sutinku“ arba „Tęsti“, kol pasirodys piršto atspaudo ženklas. Uždėkite ant jo pirštą (1). Kai telefonas suvibruos, pirštą patraukite ir vėl uždėkite. Kartokite, kol ratas užsipildys (2).
    image:
      src: media/shared/lock/finger-add-android.svg
      alt: 'Du telefonai. 1 – ekrano apačioje apibrėžtas pilkas piršto atspaudo ženklas. 2 – kitame ekrane apibrėžtas tas pats ženklas, aplink jį – pilnas žalias ratas.'
    tip: Ženklo ekrane nėra? Jutiklis yra šoniniame mygtuke arba nugarėlėje – lieskite ten. Piršto atspaudas telefone gali vadintis „kontrolinis kodas“ – tai tas pats. PIN kodo dar nėra? Telefonas pirma paprašys jį sukurti. Atspaudas jau pridėtas? Pereikite prie kito žingsnio.
  - title: Užrakinkite ir atrakinkite
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Paspauskite šoninį mygtuką – ekranas užges (1). Paspauskite jį dar kartą ir uždėkite pirštą ant ženklo (2). Telefonas atsirakins be kodo.
    image:
      src: media/shared/lock/finger-try-android.svg
      alt: 'Du telefonai. 1 – užgesusio telefono šone apibrėžtas mygtukas. 2 – užrakintame ekrane apačioje apibrėžtas piršto atspaudo ženklas.'
    tip: Telefonas piršto neatpažįsta? Nusišluostykite pirštą ir bandykite dar kartą arba įrašykite kodą. Kitos rankos piršto atspaudą galite pridėti tame pačiame puslapyje.
  - title: Atidarykite „Face ID“
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **„Face ID“ ir prieigos kodas** (1). Įrašykite savo kodą, tada paspauskite **Nustatyti „Face ID“** (2).
    image:
      src: media/shared/lock/faceid-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su veido ženklu. 2 – kitame ekrane po pilkais jungikliais apibrėžta mėlyna eilutė.'
      marked: ["„Face ID“ ir prieigos kodas", "Nustatyti „Face ID“"]
      unmarked: {Nustatymai: earlier}
    tip: Turite telefoną su apvaliu mygtuku apačioje? Paspauskite **„Touch ID“ ir prieigos kodas**, tada **Įtraukti piršto atspaudą** ir kelis kartus palieskite mygtuką pirštu. Matote „Nustatyti alternatyvią išvaizdą“? „Face ID“ jau įjungtas – pereikite prie paskutinio žingsnio.
  - title: Parodykite veidą
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Paspauskite **Pradėti** (1). Laikykite telefoną priešais veidą. Lėtai sukite galvą ratu, kol aplink veidą užsipildys visas apskritimas (2). Telefonas paprašys dar kartą – pakartokite.
    image:
      src: media/shared/lock/faceid-scan-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – apačioje apibrėžtas mėlynas mygtukas. 2 – kitame ekrane apibrėžtas veidas apskritime, aplink jį – brūkšneliai, dauguma žali.'
      marked: [Pradėti]
    tip: Telefonas klausia apie kaukę? Tinka bet kuris atsakymas. Pabaigoje paspauskite mygtuką ekrano apačioje. Pridėjote piršto atspaudą („Touch ID“)? Šį žingsnį praleiskite.
  - title: Užrakinkite ir atrakinkite
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Paspauskite šoninį mygtuką – ekranas užges (1). Paspauskite jį dar kartą ir pažiūrėkite į ekraną. Kai spynelė atsidarys, braukite aukštyn nuo ekrano apačios (2).
    image:
      src: media/shared/lock/faceid-try-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – užgesusio telefono šone apibrėžtas mygtukas. 2 – užrakintame ekrane viršuje atvira spynelė, apačioje apibrėžtas brūkšnys.'
    tip: Telefonas jūsų neatpažino? Braukite aukštyn ir įrašykite kodą – taip irgi galima. Telefone su „Touch ID“ paspauskite apvalų mygtuką ir palaikykite ant jo pirštą.
---
Paleistas iš naujo telefonas pirma paprašys kodo, paskui pirštas ar veidas vėl veiks. Kodą laikykite užsirašę namuose, ne prie telefono.
