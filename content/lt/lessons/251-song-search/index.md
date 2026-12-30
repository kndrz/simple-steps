---
# Įrenginio pamoka: sužinoti, kokia daina groja. Ne mokinio tekstas.
# Kodėl ši pamoka: daina per radiją, parduotuvėje ar šventėje patinka, bet pavadinimo niekas nežino; telefonas jį pasako
# per kelias sekundes, nemokamai. Linksma, greita pergalė.
# Faktai (skaityta 2026-12-27):
# - „Android“ („Google“ pagalba https://support.google.com/websearch/answer/7554088?hl=lt): „Paieškos juostoje
#   palieskite „Mikrofonas“ ir tada „Ieškoti dainos““; „Leiskite dainą arba niūniuokite, švilpaukite ar dainuokite
#   dainos melodiją“. Paieškos juosta yra programoje „Google“ ir daugelio telefonų pradžios ekrane.
# - „iPhone“: „Shazam“ – „Apple“ programėlė (https://support.apple.com/118570; ten pat – Valdymo centro „Recognize
#   Music“ mygtukas, kurį pirmiausia reikia pridėti). „Siri“ lietuviškai nekalba, todėl pamoka moko programėlės.
#   „Gauti“ – kaip pamokoje 34. „Shazam“ ekrano lietuviškai niekas nematė, todėl žingsnis rodo didelį mygtuką.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/song/).
id: 251-song-search
status: published
order: 520
group: life
reviewed: 2026-12-27
unverified: "„Shazam“ ekranas nupieštas pagal „Apple“ pagalbą anglų kalba, ne pagal tikrą lietuvišką ekraną"
title: Kokia čia daina? Tegul telefonas pasako
summary: Groja daina, kuri patinka, bet nežinote, kaip ji vadinasi? Telefonas pasakys per kelias sekundes.
minutes: 2
recipe: how-to
level: everyday
teaches: [song-search]
uses: [install-app]
skills: {song-search: 'Sužinoti, kokia daina groja'}
platforms: [android, iphone]
short:
  - „Android“ telefone paieškos juostoje paspauskite mikrofoną, tada „Ieškoti dainos“.
  - „iPhone“ telefone įsidiekite nemokamą programėlę „Shazam“ ir paspauskite didelį mygtuką.
  - Laikykite telefoną arčiau garso. Po kelių sekundžių pamatysite dainos pavadinimą.
steps:
  - title: Kada telefonas atpažins dainą?
    kind: read
    text: Telefonas klausosi kelias sekundes ir palygina dainą su milijonais kitų. Jam reikia aiškiai girdėti muziką.
    compare:
      - text: Muzika skamba aiškiai, telefonas rankoje
        why: Tinka. Pavadinimą pamatysite po kelių sekundžių.
        good: true
      - text: Aplink garsiai kalba daug žmonių
        why: Telefonas gali dainos neatpažinti. Priartinkite jį prie garsiakalbio.
        good: false
      - text: Telefonas kišenėje
        why: Kišenėje telefonas blogai girdi. Išimkite jį ir laikykite arčiau garso.
        good: false
  - title: Paspauskite mikrofoną
    kind: do
    away: true
    only: [android]
    text: Pradžios ekrane paieškos juostoje paspauskite mikrofoną (1), tada **Ieškoti dainos** (2).
    image:
      src: media/shared/song/song-google.svg
      alt: 'Du telefono ekranai. Pirmame – pradžios ekranas, apačioje paieškos juosta, 1 – apibrėžtas mikrofonas. Antrame – klausymosi ekranas, 2 – apačioje apibrėžtas mygtukas su natos ženklu.'
      marked: [Ieškoti dainos]
    tip: Paieškos juostos nėra? Atidarykite programėlę „Google“ – juosta bus jos viršuje.
  - title: Įsidiekite „Shazam“
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite „App Store“ ir paieškos laukelyje įrašykite „Shazam“. Patikrinkite, ar kūrėjas – „Apple“ (1), ir paspauskite **Gauti** (2).
    image:
      src: media/shared/song/song-store-iphone.svg
      alt: 'Programėlės puslapis parduotuvėje. Dešinėje padidinta: 2 – mėlynas mygtukas po pavadinimu, 1 – žemiau, eilutėje, apibrėžtas kūrėjas su žmogaus ženklu.'
      marked: [Gauti]
    tip: Programėlę jau turite? Šį žingsnį praleiskite.
  - title: Leiskite telefonui paklausyti
    kind: do
    away: true
    only: [android]
    text: Priartinkite telefoną prie garso (1). Po kelių sekundžių pamatysite dainos pavadinimą ir atlikėją (2).
    image:
      src: media/shared/song/song-listen.svg
      alt: '1 – apibrėžtas radijas, iš jo sklinda garsas į telefoną su natos ženklu. Kitame telefone – dainos paveikslėlis, po juo 2 – apibrėžtas pavadinimas ir atlikėjas.'
    tip: Daina jau baigėsi? Paniūniuokite melodiją – „Google“ atpažins ir ją.
  - title: Paspauskite didelį mygtuką
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite „Shazam“ ir paspauskite didelį mygtuką (1). Pirmą kartą leiskite naudoti mikrofoną. Po kelių sekundžių pamatysite dainos pavadinimą (2).
    image:
      src: media/shared/song/song-shazam.svg
      alt: 'Du telefono ekranai. Pirmame – mėlynas fonas, 1 – viduryje apibrėžtas didelis apvalus mygtukas. Antrame – dainos paveikslėlis, po juo 2 – apibrėžtas pavadinimas ir atlikėjas.'
    tip: Neatpažino? Priartinkite telefoną prie garsiakalbio ir paspauskite dar kartą.
---
Paspaudę pavadinimą, dainą rasite internete ir galėsite jos pasiklausyti dar kartą.

„Shazam“ įsidiegti reikia tik kartą. Vėliau užteks atidaryti programėlę ir paspausti mygtuką.
