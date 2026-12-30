---
# Kompiuterio pamoka: nukopijuoti failą į USB atmintinę ir saugiai ją ištraukti. Ne mokinio tekstas.
# Kodėl ši pamoka: spaustuvės, įstaigos ir artimieji vis dar ima failus atmintine, o ištraukus kopijuojant failas
# gali sugesti. 122 pamoka (aplankai), 53 (atsisiuntimai) ir 118 (nuotraukos laidu) – kaimynės.
# Faktai (skaityta 2026-12-26):
# - „Windows“: „Saugiai šalinti aparatūrą ir išstumti laikmeną“ piktograma, meniu „Išstumti <įrenginį>“, pranešimas
#   „Saugu šalinti“ („Microsoft“ lt „Saugus aparatūros šalinimas „Windows““, 4051300). Failų naršyklėje dešiniuoju pelės
#   mygtuku spustelėjus diską – tas pats „Išstumti“.
# - „Mac“: „Finder“ šoninėje juostoje prie atmintinės – išstūmimo ženklas; „Chromebook“: programa „Failai“, prie
#   atmintinės – išstūmimo ženklas.
# Lietuviškų ekranų niekas nematė, todėl unverified. Piešiniai be žodžių (media/shared/usb/).
id: 143-usb-stick
status: published
order: 383
group: device
reviewed: 2026-12-26
unverified: "„Išstumti“, „Kopijuoti“, „Įklijuoti“ ir „Failai“ – tik iš „Microsoft“ ir „Google“ lietuviškos pagalbos; „Mac“ žodžiai angliški, „Formatuoti“ ir „Paste Item“ niekur nerasti; tikrų ekranų niekas nematė"
title: Nukopijuokite failą į USB atmintinę
summary: Spaustuvė ar įstaiga prašo failo atmintinėje? Nutempkite jį ant atmintinės, o prieš ištraukdami ją išstumkite.
minutes: 4
recipe: how-to
level: everyday
teaches: [usb-stick]
skills: {usb-stick: Nukopijuoti failą į USB atmintinę ir saugiai ją ištraukti}
platforms: [windows, mac, chromebook]
short:
  - Įkiškite atmintinę ir atidarykite failų programą – atmintinė bus kairėje.
  - Nutempkite failą ant atmintinės.
  - Prieš ištraukdami spustelėkite išstūmimo ženklą prie atmintinės („Windows“ kompiuteryje spustelėkite ją dešiniuoju pelės mygtuku ir pasirinkite „Išstumti“).
  - Radote svetimą atmintinę? Nekiškite jos į savo kompiuterį.
steps:
  - title: Atmintinė – ne kaip laidas
    kind: read
    text: |
      Failas į atmintinę rašomas kelias sekundes. Ištraukus atmintinę per anksti, failas gali sugesti.
    compare:
      - text: Nukopijavus iškart ištraukti
        why: Rizikinga. Failas gali likti neįrašytas iki galo.
        good: false
      - text: Pirma išstumti, tada ištraukti
        why: Tinka. Kompiuteris baigia rašyti ir praneša, kad galima ištraukti.
        good: true
  - title: Nutempkite failą
    kind: do
    only: [windows]
    away: true
    text: Įkiškite atmintinę. Laikydami nuspaustą „Windows“ klavišą, paspauskite E – kairėje atsiras atmintinė (1). Atidarykite aplanką su failu (dažnai „Atsisiuntimai“) ir nutempkite failą (2) ant atmintinės.
    image:
      src: media/shared/usb/usb-copy-windows.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su atmintinės ženklu. 2 – dešinėje apibrėžtas failas, nuo jo linija iki atmintinės.'
    tip: Atmintinė netinka? Kištukai būna platūs (USB-A) arba maži ovalūs (USB-C) – gali reikėti adapterio. Sunku tempti? Spustelėkite failą ir, laikydami nuspaustą Ctrl, paspauskite C. Atidarykite atmintinę ir, laikydami nuspaustą Ctrl, paspauskite V.
  - title: Nutempkite failą
    kind: do
    only: [mac]
    away: true
    text: Įkiškite atmintinę ir atidarykite „Finder“ (pirmoji piktograma apačioje, „Dock“ juostoje) – kairėje atsiras atmintinė (1). Atidarykite aplanką su failu (dažnai „Downloads“) ir nutempkite failą (2) ant atmintinės.
    image:
      src: media/shared/usb/usb-copy-mac.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su atmintinės ženklu. 2 – dešinėje apibrėžtas failas, nuo jo linija iki atmintinės.'
    tip: Atmintinė netinka? Kištukai būna platūs (USB-A) arba maži ovalūs (USB-C) – gali reikėti adapterio. Sunku tempti? Dviem pirštais spustelėkite failą ir pasirinkite „Copy“. Atidarykite atmintinę, dviem pirštais spustelėkite tuščią vietą ir pasirinkite „Paste Item“.
  - title: Nutempkite failą
    kind: do
    only: [chromebook]
    away: true
    text: Įkiškite atmintinę ir atidarykite programą „Failai“ – kairėje atsiras atmintinė (1). Atidarykite aplanką su failu (dažnai „Atsisiuntimai“) ir nutempkite failą (2) ant atmintinės.
    image:
      src: media/shared/usb/usb-copy-chromebook.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su atmintinės ženklu. 2 – dešinėje apibrėžtas failas, nuo jo linija iki atmintinės.'
    tip: Atmintinė netinka? Kištukai būna platūs (USB-A) arba maži ovalūs (USB-C) – gali reikėti adapterio. Sunku tempti? Dešiniuoju pelės mygtuku ar dviem pirštais spustelėkite failą ir pasirinkite „Kopijuoti“. Atidarykite atmintinę, lygiai taip spustelėkite tuščią vietą ir pasirinkite „Įklijuoti“.
  - title: Išstumkite ir ištraukite
    kind: do
    only: [windows]
    away: true
    text: Dešiniuoju pelės mygtuku spustelėkite atmintinę kairėje (1) ir pasirinkite **Išstumti** (2). Kai atmintinė dings iš sąrašo, ištraukite ją.
    image:
      src: media/shared/usb/usb-eject-windows.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta atmintinės eilutė. 2 – iššokusiame meniu apibrėžta eilutė „Išstumti“.'
      marked: [Išstumti]
    tip: Eilutės „Formatuoti“ nespauskite – taip ištrintumėte viską, kas yra atmintinėje. Kompiuteris praneša, kad įrenginys naudojamas? Uždarykite iš atmintinės atidarytą failą ir bandykite dar kartą.
  - title: Išstumkite ir ištraukite
    kind: do
    only: [mac]
    away: true
    text: Kairėje prie atmintinės spustelėkite išstūmimo ženklą (1). Kai atmintinė dings iš sąrašo, ištraukite ją.
    image:
      src: media/shared/usb/usb-eject-mac.svg
      alt: 'Failų langas. 1 – kairėje prie atmintinės eilutės apibrėžtas ženklas – trikampis virš brūkšnio.'
    tip: Kompiuteris praneša, kad įrenginys naudojamas? Uždarykite failą, kuris atidarytas iš atmintinės, ir bandykite dar kartą.
  - title: Išstumkite ir ištraukite
    kind: do
    only: [chromebook]
    away: true
    text: Kairėje prie atmintinės spustelėkite išstūmimo ženklą (1). Kai atmintinė dings iš sąrašo, ištraukite ją.
    image:
      src: media/shared/usb/usb-eject-chromebook.svg
      alt: 'Failų langas. 1 – kairėje prie atmintinės eilutės apibrėžtas ženklas – trikampis virš brūkšnio.'
    tip: Kompiuteris praneša, kad įrenginys naudojamas? Uždarykite failą, kuris atidarytas iš atmintinės, ir bandykite dar kartą.
---
Gatvėje ar darbe rastos atmintinės į kompiuterį nekiškite – taip kartais platinami virusai.
