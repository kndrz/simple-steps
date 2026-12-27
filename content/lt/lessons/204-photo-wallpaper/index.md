---
# Pamoka: savo nuotrauka telefono ekrane. Ne mokinio tekstas.
# Kodėl ši pamoka: maža pirma sėkmė nustatymuose – telefonas tampa savas, o foną bet kada galima pakeisti.
# Faktai (puslapiai atidaryti 2026-12-26):
# - „Pixel“ (https://support.google.com/pixelphone/answer/7289143?hl=lt): „Pagrindiniame telefono ekrane palieskite ir
#   palaikykite tuščią vietą“, „Ekrano fonai ir stilius“ (toliau tame pačiame puslapyje – „Ekrano fonas ir stilius“),
#   „Pakeisti ekrano foną“, „Jei norite naudoti savo vaizdą, palieskite Pasirinkti nuotrauką“, „Jei norite naudoti iš
#   anksto nustatytą ekrano foną, palieskite kategoriją“, „Jei pasiekiama, pasirinkite, kuriame ekrane norite rodyti
#   ekrano foną“, „Peržiūrėti“ › „Taikyti“.
# - „Samsung“ lietuviškai (https://www.samsung.com/lt/support/mobile-devices/how-to-set-generative-wallpaper-on-galaxy-devices/,
#   2024-05-03): „Ilgai paspauskite tuščią vietą pradžios ekrane“, „Ekrano fonas ir stilius“, „Keisti ekrano fonus“,
#   „Pasirinkite, kur taikyti vaizdą“, „Kitas“, „Atlikta“. Puslapis – apie DI sukurtą foną, bet kelias tas pats.
# - „Samsung“ angliškai, apie savo nuotrauką (https://www.samsung.com/us/support/answer/ANS10001632/): „Touch and hold a
#   Home screen“, „Wallpaper and style“, „Change wallpapers“, „Tap Gallery“, nuotrauka, „Done“, „Lock screen or Home
#   screen… You can select both“, „Next“, „Done“; „Your picture will be cropped to fit the screen“. „Galerija“ –
#   „Samsung“ programėlės vardas lietuviškai (54 pamoka).
# - Abu gamintojai aprašo kelią nuo tuščios vietos pradžios ekrane, todėl „Android“ žingsniai eina juo.
# - „iPhone“ („iOS 27“ ir „iOS 26“ vadovai, https://support.apple.com/lt-lt/guide/iphone/iph3d267104/ios): „Nustatymai“,
#   „Fonas“, „Įtraukti naują foną“, viršuje „Nuotraukos“, „Įtraukti“, tada „Nustatyti kaip fono porą“ (abu ekranai)
#   arba „Pritaikyti pradžios ekraną“. Tą patį sako https://support.apple.com/102638 (2026-02-02).
# - „iPhone“ senas fonas lieka: „To select a wallpaper you already created, swipe left or right and tap the one you want“
#   (102638); „Laikykite palietę užrakinimo ekraną“, „Perbraukite iki užrakinimo ekrano, kurį norite naudoti, tada
#   bakstelėkite jį“, gali prašyti kodo (https://support.apple.com/lt-lt/guide/iphone/iph4d0e6c351/ios).
# Paveikslėliai – piešiniai be žodžių, padidintos ekranų dalys, bendri visoms kalboms (media/shared/wallpaper/);
#   „nuotrauka“ juose – nupieštas šuo pievoje. open-android.svg: pirštas tuščioje vietoje, tada meniu eilutė; pick-android.svg: fono keitimo eilutė,
#   tada nuotraukų eilutė virš paruoštų paveikslėlių; where-android.svg: du ekranai su varnelėmis ir mygtukas;
#   look-android.svg: užrakintas ekranas ir šoninis mygtukas, tada paruošti paveikslėliai; open-iphone.svg: nustatymų
#   eilutė, tada mygtukas su pliusu; pick-iphone.svg: nuotraukų ženklas, tada mygtukas virš nuotraukos; pair-iphone.svg:
#   du mygtukai; look-iphone.svg: užrakintas ekranas, tada fonų galerija; lock-only.svg (2 klausimui): šuo tik
#   užrakintame ekrane. „Android“ piešiniai – ne vieno gamintojo.
id: 204-photo-wallpaper
status: published
unverified: "tikrame telefone žingsnių niekas neperėjo, žodžiai – iš „Google“, „Samsung“ ir „Apple“ pagalbos puslapių; nematyta, kaip „Samsung“ fono lange lietuviškai vadinasi galerija, ar „Android“ paruoštų paveikslėlių sąraše yra gamyklinis fonas ir kur tiksliai „iPhone“ rodo mygtuką „Įtraukti“"
order: 474
group: device
reviewed: 2026-12-26
title: Šeimos nuotrauka telefono ekrane
summary: Vietoj gamyklinio paveikslėlio telefono ekrane matysite savo nuotrauką. Nepatiks – bet kada pakeisite kita.
minutes: 4
recipe: how-to
level: start
teaches: [photo-wallpaper]
skills: {photo-wallpaper: Pasirinkti savo nuotrauką telefono ekrano fonui}
platforms: [android, iphone]
short:
  - Nuotrauką užrakinto telefono ekrane mato kiekvienas, kas jį paima. Dokumentų ir kitų asmeninių dalykų ten nedėkite.
  - „Android“ telefone palaikykite pirštą ant tuščios vietos pradžios ekrane ir spauskite **Ekrano fonas ir stilius**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, spauskite **Fonas**, tada **Įtraukti naują foną**.
  - Pasirinkite nuotrauką ir kur ją rodyti – užrakintame ekrane, pradžios ekrane ar abiejuose.
  - Nepatiko? Foną bet kada pakeisite tuo pačiu keliu.
steps:
  - title: Kokią nuotrauką pasirinkti?
    kind: read
    text: Užrakinto telefono ekraną mato kiekvienas, kas paima telefoną į rankas. Todėl nedėkite ten nei dokumentų, nei kitko, ko nerodytumėte nepažįstamam.
    compare:
      - text: Šuo pievoje, nufotografuotas telefoną laikant stačią
        why: Tinka. Nuotrauka stačia, kaip ir ekranas, ir nieko asmeninio neatskleidžia.
        good: true
      - text: Plati nuotrauka, kurioje visa giminė sustojusi į eilę
        why: Ekranas siauras, todėl nuotraukos šonai nebetilps. Dalies žmonių nebus matyti.
        good: false
      - text: Vaiko pažymėjimas su vardu ir gimimo data
        why: Tai dokumentas. Jį perskaitytų bet kas, net neatrakinęs telefono.
        good: false
  - title: Atidarykite ekrano fono meniu
    kind: do
    only: [android]
    away: true
    text: Pradžios ekrane palaikykite pirštą ant tuščios vietos (1), kol atsiras meniu. Jame spauskite **Ekrano fonas ir stilius** (2).
    image:
      src: media/shared/wallpaper/open-android.svg
      alt: 'Du „Android“ telefonai. 1 – pirštas laikomas ant tuščios vietos po programėlių piktogramomis. 2 – atsiradusiame meniu apibrėžta eilutė su paveikslėlio ženklu.'
      marked: [Ekrano fonas ir stilius]
    tip: Meniu neatsirado? Pirštas buvo ant programėlės piktogramos. Perbraukite ekraną į šoną ir raskite tuštesnę vietą. Tą patį rasite ir nustatymuose – ieškokite „Ekrano fonas“.
  - title: Pasirinkite nuotrauką
    kind: do
    only: [android]
    away: true
    text: Spauskite **Keisti ekrano fonus** arba „Pakeisti ekrano foną“ (1). Tada spauskite **Galerija**, o „Pixel“ telefone – „Pasirinkti nuotrauką“ (2). Palieskite savo nuotrauką. Matote mygtuką „Atlikta“? Paspauskite jį.
    image:
      src: media/shared/wallpaper/pick-android.svg
      alt: 'Du „Android“ telefonai. 1 – po dviem ekranų vaizdais apibrėžta eilutė su paveikslėlio ženklu. 2 – kitame lange, virš paruoštų paveikslėlių, apibrėžta eilutė su paveikslėlio ženklu.'
      marked: [Keisti ekrano fonus, Galerija]
    tip: Nuotraukos nerandate? Slinkite žemyn arba pasirinkite kitą albumą.
  - title: Pasirinkite, kur ją rodyti
    kind: do
    only: [android]
    away: true
    text: Pažymėkite užrakinimo ekraną, pradžios ekraną arba abu (1). Tada patvirtinkite (2). „Samsung“ telefone spauskite „Kitas“ ir „Atlikta“, „Pixel“ – „Peržiūrėti“ ir „Taikyti“.
    image:
      src: media/shared/wallpaper/where-android.svg
      alt: '„Android“ telefonas su dviem ekranų vaizdais, abiejuose – nupieštas šuo pievoje. 1 – po jais apibrėžti du langeliai su varnelėmis. 2 – apačioje apibrėžtas mygtukas.'
    tip: Užrakinimo ekranas – tas, kurį matote neatrakinę telefono. Pradžios ekranas – tas, kuriame programėlės. Prieš patvirtindami galite nuotrauką pastumti pirštu arba padidinti dviem.
  - title: Pažiūrėkite, kaip atrodo
    kind: do
    only: [android]
    away: true
    text: Užrakinkite telefoną šoniniu mygtuku ir vėl jį paspauskite (1). Norite senojo fono? Eikite tuo pačiu keliu ir vietoj savo nuotraukos pasirinkite paruoštą paveikslėlį (2).
    image:
      src: media/shared/wallpaper/look-android.svg
      alt: 'Du „Android“ telefonai. 1 – užrakintas ekranas su nupieštu šunimi, dešinėje apibrėžtas šoninis mygtukas. 2 – fonų lange apibrėžti keturi paruošti paveikslėliai.'
    tip: Nuotraukos nematote? Gal pasirinkote tik pradžios ekraną – atrakinkite telefoną ir pažiūrėkite ten.
  - title: Atidarykite fono nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir spauskite **Fonas** (1). Tada spauskite **Įtraukti naują foną** (2).
    image:
      src: media/shared/wallpaper/open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su paveikslėlio ženklu. 2 – po dviem ekranų vaizdais apibrėžtas mygtukas su pliusu.'
      marked: [Fonas, Įtraukti naują foną]
      unmarked: {Nustatymai: earlier}
    tip: Eilutės „Fonas“ nematote? Nustatymuose paslinkite žemyn.
  - title: Pasirinkite nuotrauką
    kind: do
    only: [iphone]
    away: true
    text: Viršuje spauskite **Nuotraukos** (1) ir palieskite savo nuotrauką. Ji pasirodys visame ekrane. Spauskite **Įtraukti** (2).
    image:
      src: media/shared/wallpaper/pick-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – fonų lango viršuje apibrėžtas pirmasis apskritimas su paveikslėlio ženklu. 2 – virš nupiešto šuns nuotraukos apibrėžtas mygtukas dešinėje.'
      marked: [Nuotraukos, Įtraukti]
    tip: Nuotrauka rodoma ne taip, kaip norėtumėte? Prieš spausdami „Įtraukti“, pastumkite ją arba padidinkite dviem pirštais.
  - title: Pasirinkite, kur ją rodyti
    kind: do
    only: [iphone]
    away: true
    text: Nuotrauką norite matyti ir užrakintame, ir pradžios ekrane? Spauskite **Nustatyti kaip fono porą** (1). Jei pradžios ekrane norite kitokio fono, spauskite **Pritaikyti pradžios ekraną** (2).
    image:
      src: media/shared/wallpaper/pair-iphone.svg
      alt: '„iPhone“ telefonas su dviem ekranų vaizdais, abiejuose – nupieštas šuo pievoje. Po jais apibrėžti du mygtukai: 1 – viršutinis, mėlynas, 2 – apatinis, pilkas.'
      marked: [Nustatyti kaip fono porą, Pritaikyti pradžios ekraną]
    tip: Pradžios ekranas – tas, kuriame programėlės. Jei dėl nuotraukos sunku įžiūrėti jų piktogramas, pradžios ekrane rinkitės spalvą arba „Suliejimas“.
  - title: Pažiūrėkite, kaip atrodo
    kind: do
    only: [iphone]
    away: true
    text: Užrakinkite telefoną šoniniu mygtuku ir vėl jį paspauskite (1). Norite senojo fono? Palaikykite pirštą ant užrakinto ekrano, perbraukite iki senojo fono ir palieskite jį (2).
    image:
      src: media/shared/wallpaper/look-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – užrakintas ekranas su nupieštu šunimi, dešinėje apibrėžtas šoninis mygtukas. 2 – fonų galerijoje viduryje apibrėžtas senasis fonas, po juo – rodyklė į šoną.'
    tip: Fonų galerija neatsidaro? Dar kartą palaikykite pirštą ant užrakinto ekrano ir įrašykite telefono kodą.
---
Foną galite keisti kada panorėję: vasarą – sodas, žiemą – sniego senis. Pačios nuotraukos lieka ten, kur buvo.
