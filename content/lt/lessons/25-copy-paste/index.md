---
# Pirmųjų žingsnių pamoka (review 2026-12-20, finding 10): kopijuoti ir įklijuoti, kol dar nereikia DI
# (7, 9, 10 ir 12 pamokos). Ne mokinio tekstas. „Kopijuoti“ ir „Įklijuoti“ – žodžiai, kuriuos lietuviškai rodo
# ir „iOS“ 26 (UIKitCore.framework, applelocalization.com), ir „Android“ (frameworks/base, values-lt: copy, paste),
# kai palaikote pirštą ant teksto. Kai kurios programėlės vietoj žodžio rodo du lapelius.
# Kompiuteryje: pažymėti pele, „Ctrl“ ir „C“, „Ctrl“ ir „V“; „Mac“ – „Cmd“. „Mac“ programa „Notes“ – angliškai (žr. 23 pamoką).
# Visi paveikslėliai – piešiniai, bendri visoms kalboms (media/shared/phone/, media/shared/basics/), be žodžių.
id: 25-copy-paste
status: published
order: 25
group: device
title: Nukopijuokite ir įklijuokite
summary: Palaikykite pirštą ant teksto, pasirinkite „Kopijuoti“, tada „Įklijuoti“ kitur. Pirmiausia pasipraktikuokite žinučių programėlės kopijoje.
minutes: 5
recipe: how-to
practiceFirst: true
level: start
teaches: [copy-paste]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Palaikykite pirštą ant žinutės, kol atsiras meniu. Pasirinkite **Kopijuoti**.
  - Palaikykite pirštą laukelyje, kur tekstas turi atsirasti. Pasirinkite **Įklijuoti**.
  - Kompiuteryje pažymėkite tekstą pele. Laikykite „Ctrl“ ir paspauskite „C“, tada laikykite „Ctrl“ ir paspauskite „V“. „Mac“ kompiuteryje vietoj „Ctrl“ – „Cmd“.
explain:
  diagram: flow
  parts: [message-square, {show: files, look: amber}, sticky-note]
  alt: 'Iš kairės į dešinę: žinutė, geltona lapų kopija ir užrašų lapelis.'
  lines:
    - Kopijuoti – tarsi padaryti kopiją kopijavimo aparatu.
    - Žinutė lieka savo vietoje, o telefonas pasilieka jos kopiją.
    - Įklijuoti – padėti tą kopiją ten, kur palaikėte pirštą.
    - Telefonas laiko vieną kopiją. Nukopijavus ką nors nauja, senoji dingsta.
steps:
  - title: Pasipraktikuokite žinučių programėlės kopijoje
    kind: do
    text: |
      Išbandykite iš karto, žinučių programėlės kopijoje.

      Kiti žingsniai – tas pats tikrai. Kompiuteryje spustelėkite pele ten, kur liepiama palaikyti pirštą.
  - title: Nukopijuokite žinutę
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Dabar tikrai, viską viename įrenginyje. Atidarykite žinutę, kurią jums kas nors atsiuntė. Palaikykite ant jos pirštą, kol atsiras meniu, ir pasirinkite **Kopijuoti** arba du lapelius (jie gali būti ekrano viršuje).
    image:
      src: media/shared/phone/copy-message.svg
      alt: 'Žinučių programėlė telefone. Pirštas laikomas ant žinutės, po ja atsivėrė meniu. Dešinėje padidinta: apibrėžta eilutė su dviem lapeliais – kopijuoti.'
      marked: [Kopijuoti]
  - title: Nukopijuokite žinutę
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Dabar tikrai, viską viename kompiuteryje. Atidarykite el. laišką, kurį jums kas nors atsiuntė. Paspauskite ties pirmuoju jo teksto žodžiu, laikykite pelės mygtuką ir veskite iki paskutinio (1).

      Tada laikykite „Ctrl“ ir paspauskite „C“ („Mac“ – „Cmd“ ir „C“).
    image:
      src: media/shared/basics/computer-copy.svg
      alt: 'El. laiškas kompiuteryje. 1 – apibrėžtos trys mėlynai pažymėtos jo teksto eilutės, jų gale – pelės rodyklė.'
  - title: Įklijuokite į užrašą
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Atverkite užrašų programėlę ir pradėkite naują užrašą. Jos nėra? Tinka pokalbio laukelis, tik nesiųskite. Palaikykite jame pirštą ir atleiskite: atsiras burbulas. Pasirinkite **Įklijuoti**.
    image:
      src: media/shared/basics/note-paste.svg
      alt: 'Naujas tuščias užrašas telefone. Pirštas laikomas užraše, virš jo – tamsus burbulas. Dešinėje padidinta: apibrėžta pirmoji burbulo dalis – įklijuoti.'
      marked: [Įklijuoti]
    tip: Užrašų programėlė „iPhone“ vadinasi „Užrašai“, „Android“ telefone – „Keep“ arba „Samsung Notes“.
  - title: Įklijuokite į užrašą
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Atverkite „Užrašinę“: paspauskite pradžios mygtuką, įrašykite „Užrašinė“ arba „Notepad“, tada „Enter“. „Mac“ – „Cmd“ ir tarpas, įrašykite „Notes“, „Enter“, tada „Cmd“ ir „N“. „Chromebook“ – el. pašte naujas laiškas. Spustelėkite baltą lapą.

      Laikykite „Ctrl“ ir paspauskite „V“ („Mac“ – „Cmd“ ir „V“): tekstas atsiras (1).
    image:
      src: media/shared/basics/computer-paste.svg
      alt: '„Užrašinės“ langas kompiuteryje. 1 – apibrėžtos trys įklijuotos eilutės balto lapo viršuje.'
  - title: Nukopijuokite tik dalį
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Ten, kur įklijavote, dukart bakstelėkite žodį. Patempkite du žymeklius (1) per žodžius, kurių reikia. Pasirinkite **Kopijuoti** (2).
    image:
      src: media/shared/basics/select-markers.svg
      alt: 'Užrašas telefone, pažymėti du žodžiai. 1 – apibrėžti du mėlyni žymekliai jų galuose. 2 – tamsus meniu virš jų, apibrėžta antroji jo dalis – kopijuoti.'
      marked: [Kopijuoti]
    tip: Nukopijuotą tekstą įklijuokite ten, kur reikia, kaip ir 3 žingsnyje. Telefonas laiko vieną kopiją, kol nukopijuosite ką nors kita.
  - title: Nukopijuokite tik dalį
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: |
      Ten, kur įklijavote, taip pat pele pažymėkite kelis žodžius (1). Tada laikykite „Ctrl“ ir paspauskite „C“ („Mac“ – „Cmd“ ir „C“).
    image:
      src: media/shared/basics/computer-select.svg
      alt: 'Parašytos eilutės kompiuteryje. 1 – apibrėžti du mėlynai pažymėti antrosios eilutės žodžiai, jų gale – pelės rodyklė.'
    tip: Nukopijuotą tekstą įklijuokite ten, kur reikia, kaip ir 3 žingsnyje. Kompiuteris laiko vieną kopiją, kol nukopijuosite ką nors kita.
---
Šito prireiks DI pamokose: ten tekstą kopijuosite į DI programėlę ir atgal.
