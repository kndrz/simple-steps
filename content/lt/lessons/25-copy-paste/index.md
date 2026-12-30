---
# Pirmųjų žingsnių pamoka: kopijuoti ir įklijuoti, prieš DI pamokas (05, 07, 12). Ne mokinio tekstas.
# Facts checked (Lietuva):
# - „Kopijuoti“ ir „Įklijuoti“ – žodžiai, kuriuos lietuviškai rodo ir „iOS“ 26 (UIKitCore.framework,
#   applelocalization.com), ir „Android“ (frameworks/base, values-lt: copy, paste), kai palaikote pirštą ant
#   teksto. Kai kurios programėlės vietoj žodžio rodo du lapelius.
# - Kompiuteryje: pažymėti pele, Ctrl+C, Ctrl+V; „Mac“ – Cmd.
# - 2026-12-23, perrašyta („See, Do, Your own, Test“): 2 žingsnio žinutė kopijuojama pačiame puslapyje (example
#   › got), 4 ir 5 žingsniuose įklijuojama į puslapio laukelį (field:). Ant tikro telefono dar NEBANDYTA: ar vienas
#   palaikymas paima visą žinutę („Android“ / „Chrome“, „iPhone“ / „Safari“), priklauso nuo bendro darbo S2
#   (user-select: all ant .example-got). Kol jo nėra, paimamas vienas žodis – tai sako 2 žingsnio tip.
# - 2026-12-24: 2 žingsnis – atskirai telefonams ir kompiuteriams (3), kiekvienas su savo paveikslėliu ir ta
#   pačia žinute (žingsnis su only: gali turėti ir example:, ir paveikslėlį). Abu – read: tik pasiruošimas.
#   Įklijavimo žingsnių away: none reiškia „lieka pamokos puslapyje“ (be kortelės „grįžkite“): piešinys
#   rodo kitą programėlę, bet įklijuojama čia.
# Visi paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/phone/, media/shared/basics/), be žodžių.
id: 25-copy-paste
status: published
order: 25
group: device
title: Nukopijuokite ir įklijuokite
summary: Persiųskite adresą ar numerį neperrašę nė žodžio. Nukopijuokite žinutę, o kitoje vietoje ją įklijuokite – telefone ar kompiuteryje.
minutes: 4
recipe: how-to
level: start
teaches: [copy-paste]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Telefone palaikykite pirštą ant žinutės, kol atsiras meniu. Spauskite **Kopijuoti**.
  - Tada palaikykite pirštą ant laukelio, kuriame tekstas turi atsirasti. Spauskite **Įklijuoti**.
  - Kompiuteryje pažymėkite tekstą pele. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite C. Ten, kur reikia, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.
explain:
  diagram: flow
  parts: [message-square, {show: files, look: amber}, sticky-note]
  alt: 'Iš kairės į dešinę: žinutė, geltona kopijų krūvelė ir užrašų lapelis.'
  lines:
    - Kopijuoti – tarsi padaryti kopiją kopijavimo aparatu.
    - Žinutė lieka savo vietoje, o telefonas ar kompiuteris pasilieka jos kopiją.
    - Įklijuoti – padėti tą kopiją ten, kur reikia.
    - Laikoma tik viena kopija. Nukopijavus ką nors naujo, senoji dingsta.
steps:
  - title: Kam to reikia
    kind: read
    text: Tokią žinutę galėsite persiųsti artimam žmogui, neperrašę nė žodžio.
    example:
      got:
        from: Ana
        text: Naujas poliklinikos adresas – Liepų g. 12, antras aukštas.
  - title: Nukopijuokite šią žinutę
    kind: read
    only: [android, iphone]
    text: Palaikykite pirštą ant žinutės, kol atsiras meniu. Spauskite **Kopijuoti**.
    example:
      got:
        from: Ana
        text: Naujas poliklinikos adresas – Liepų g. 12, antras aukštas.
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'Žinučių programėlė telefone. Pirštas laikomas ant žinutės, po ja atsidarė meniu. Dešinėje padidinta: apibrėžta eilutė su dviem lapeliais – kopijuoti.'
    tip: Pažymėtas tik vienas žodis? Patempkite abu mėlynus žymeklius iki žinutės pradžios ir galo, tada spauskite **Kopijuoti**.
  - title: Nukopijuokite šią žinutę
    kind: read
    only: [windows, mac, chromebook]
    text: Spustelėkite prieš pirmą žodį ir, laikydami nuspaustą pelės mygtuką, patempkite iki galo (1). Tada, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite C.
    example:
      got:
        from: Ana
        text: Naujas poliklinikos adresas – Liepų g. 12, antras aukštas.
    image:
      src: media/shared/basics/computer-copy.svg
      alt: 'El. laiškas kompiuteryje. 1 – apibrėžtos trys mėlynai pažymėtos jo teksto eilutės, jų gale – pelės žymeklis.'
    tip: Pažymėjote ne viską? Spustelėkite tuščioje vietoje ir patempkite dar kartą. Nešiojamajame kompiuteryje nėra pelės? Paspauskite jutiklinį pultą ir, nepakeldami piršto, veskite jį iki teksto galo.
  - title: Įklijuokite žinutę
    kind: do
    only: [android, iphone]
    away: none
    field: Įklijuokite čia
    text: Palaikykite pirštą ant laukelio ir spauskite **Įklijuoti**. Žinutė atsirado? Pavyko.
    image:
      src: media/shared/phone/paste.svg
      alt: 'Telefone pirštas laikomas ant tuščio teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Įklijuokite žinutę
    kind: do
    only: [windows, mac, chromebook]
    away: none
    field: Įklijuokite čia
    text: Spustelėkite baltą laukelį „Įklijuokite čia“ (1). Tada, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Atsirado Anos žinutė? Pavyko.
    image:
      src: media/shared/basics/computer-paste-field.svg
      alt: 'Baltas laukelis su užrašu virš jo. Jame trys įklijuotos eilutės, mirksintis brūkšnelis ir pelės žymeklis. Laukelis apibrėžtas ir pažymėtas 1.'
    tip: Nieko neatsirado? Grįžkite į ankstesnį žingsnį ir nukopijuokite žinutę dar kartą.
  - title: Dabar – tikra žinutė
    kind: do
    only: [android, iphone]
    away: true
    text: Raskite žinutę su adresu ar telefono numeriu. Nukopijuokite ją, įklijuokite pokalbyje su artimu žmogumi ir išsiųskite.
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'Žinučių programėlė telefone. Pirštas laikomas ant žinutės, po ja atsidarė meniu. Dešinėje padidinta: apibrėžta eilutė su dviem lapeliais – kopijuoti.'
    tip: Programėlė vietoj žodžio **Kopijuoti** rodo du lapelius? Spauskite juos. Jie gali būti ir ekrano viršuje.
  - title: Dabar – tikras laiškas
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Raskite laišką su adresu ar telefono numeriu. Spustelėkite prieš pirmą žodį ir, laikydami nuspaustą pelės mygtuką, patempkite iki galo – tekstas pasidarys mėlynas (1). Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite C. Įklijuokite jį į laišką artimam žmogui ir išsiųskite.
    image:
      src: media/shared/basics/computer-copy.svg
      alt: 'El. laiškas kompiuteryje. 1 – apibrėžtos trys mėlynai pažymėtos jo teksto eilutės, jų gale – pelės žymeklis.'
    tip: 'Norėdami įklijuoti, spustelėkite laiško laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Nešiojamajame kompiuteryje nėra pelės? Paspauskite jutiklinį pultą ir, nepakeldami piršto, veskite jį iki teksto galo.'
---
Šito prireiks DI pamokose: ten kopijuosite tekstą į DI programėlę, o jos atsakymą – atgal.
