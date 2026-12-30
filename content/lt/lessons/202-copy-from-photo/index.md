---
# Kasdienė pamoka: numerį ar žodžius nuo popieriaus nukopijuoti telefono kamera. Ne mokinio tekstas.
# Kodėl ši pamoka: ilgas sutarties, serijos ar sąskaitos numeris, kurį perrašant ranka lengva suklysti.
# Kaimynės: 25 (kopijuoti ir įklijuoti), 40 (svetima kalba, DI), 97 (kas tai per daiktas), 129 (lapas į PDF).
# Faktai (puslapiai atidaryti ir perskaityti 2026-12-26, jei nenurodyta kitaip):
# - „Android“: https://support.google.com/websearch/answer/14516623?hl=en (lietuviško puslapio nėra): „open the Google app. In the
#   search bar, tap Google Lens. Under “Search with your camera,” tap Search“, „tap Shutter“, „To find the “Select text” button, tap
#   the text“, „Tap Select text, you’ll find a menu around the text“ – „Copy“. Tas pats „iPhone“ telefone, „Google“ programėlėje
#   (tas pats adresas su &co=GENIE.Platform%3DiOS).
# - https://support.google.com/websearch/answer/7539151?hl=lt : „Jei norite nukopijuoti tekstą, palieskite ir pasirinkite norimus
#   nukopijuoti žodžius.“ Ten pat „Lens“ – ir „Google“ nuotraukose.
# - „iPhone“: https://support.apple.com/lt-lt/guide/iphone/iphcf0b71b0e/ios („Tiesioginis tekstas“): atidaryti „Kamera“, „Kai aplink
#   aptiktą tekstą pasirodo geltonas rėmelis“, paspausti ženklą (eilutės kampuotame rėmelyje), palaikyti pirštą ant teksto,
#   suėmimo taškai, „Kopijuoti“; išjungiama „Nustatymai“ › „Kamera“ › „Rodyti aptiktą tekstą“.
# - Kalbos: https://www.apple.com/ios/feature-availability/ , skyrius „Live Text“: lietuvių kalbos sąraše NĖRA (yra lenkų, rusų,
#   ukrainiečių ir kt.). Todėl „iPhone“ kelias – apie numerį. Kad skaitmenys nuskaitomi nepriklausomai nuo kalbos,
#   „Apple“ tiesiai nesako.
# - Modeliai ir nuotraukos: https://support.apple.com/en-us/120004 – „iPhone XS, iPhone XR, or later with iOS 15 or later“; programėlėje
#   „Photos“ palaikyti pirštą ant žodžio ir „Copy“.
# - Kas supainiojama: teksto atpažinimo programos „Dynamsoft“ dokumentai laiko 0, O, o ir 1, I, l panašių ženklų grupėmis
#   (https://www.dynamsoft.com/capture-vision/docs/core/parameters/reference/text-line-specification/confusable-characters-correction.html).
# „Kopijuoti“ ir „Įklijuoti“ „Android“ telefone – kaip 25 pamokoje.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/lens/copy-*.svg), numeriai išgalvoti: copy-open-android
# (paieškos laukelis su „Lens“ ženklu, „Lens“ langas), copy-shoot-android ir copy-point-iphone (lapas ir telefonas virš jo),
# copy-select-* (numeris ir kopijavimo meniu), copy-check (įklijuoti ir palyginti), copy-differ (testui: numeriai skiriasi).
id: 202-copy-from-photo
status: published
order: 472
group: life
reviewed: 2026-12-26
unverified: "„Google Lens“ ir „iPhone“ kameros teksto kopijavimo tikrame lietuviškame telefone niekas nebandė; žodžiai ir ženklai – iš „Google“ ir „Apple“ pagalbos puslapių"
title: Nukopijuokite numerį nuo popieriaus telefono kamera
summary: Ilgas sutarties ar gaminio numeris? Telefonas jį nuskaitys, o jums liks tik įklijuoti ir patikrinti.
minutes: 4
recipe: how-to
level: everyday
teaches: [copy-from-paper]
uses: [take-photo, copy-paste]
skills: {copy-from-paper: Nukopijuoti numerį ar žodžius nuo popieriaus}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite „Google“ programėlę, paspauskite spalvotą fotoaparato ženklą ir nufotografuokite numerį.
  - „iPhone“ telefone nukreipkite kamerą į numerį ir paspauskite ženklą su eilutėmis.
  - Pažymėkite numerį, paspauskite **Kopijuoti** ir įklijuokite jį ten, kur reikia.
  - Įklijuotą numerį po vieną ženklą palyginkite su popieriumi. Telefonas gali supainioti 0 ir O, 1 ir l.
steps:
  - title: Telefonas nuskaito, jūs patikrinate
    kind: read
    text: Sutartyje parašyta S20805-1172. Telefonas gali nuskaityti teisingai, bet gali ir suklysti. Pasiruoškite popierių su ilgu numeriu, tik ne banko kortelę ir ne slaptažodį.
    compare:
      - text: S20805-1172
        why: Visi ženklai tokie patys kaip popieriuje.
        good: true
      - text: S2O805-1172
        why: Vietoj nulio – raidė O.
        good: false
      - text: S20805-ll72
        why: Vietoj dviejų vienetų – mažosios raidės l.
        good: false
  - title: Atidarykite „Google Lens“
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Google“ programėlę. Paieškos laukelyje paspauskite spalvotą fotoaparato ženklą (1), tada – paiešką fotoaparatu (2).
    image:
      src: media/shared/lens/copy-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – paieškos laukelio dešinėje apibrėžtas spalvotas fotoaparato ženklas. 2 – kitame lange apibrėžtas didelis tamsus mygtukas su fotoaparatu.'
    tip: Telefonas klausia, ar leisti naudoti fotoaparatą? Leiskite, kitaip jis popieriaus nematys.
  - title: Nufotografuokite numerį
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Laikykite telefoną virš popieriaus, kad numeris būtų ryškus ir tilptų visas. Paspauskite didelį apvalų mygtuką (1).
    image:
      src: media/shared/lens/copy-shoot-android.svg
      alt: 'Popieriaus lapas su numeriu 20805 1172 ir „Android“ telefonas, kurio ekrane matyti tas lapas. 1 – ekrano apačioje apibrėžtas didelis apvalus mygtukas.'
    tip: Neryšku? Padėkite popierių šviesesnėje vietoje ir laikykite telefoną tiesiai virš jo.
  - title: Nukopijuokite numerį
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Paspauskite numerį nuotraukoje (1), tada – teksto pažymėjimo mygtuką (2). Kai numeris bus pažymėtas, paspauskite **Kopijuoti** (3).
    image:
      src: media/shared/lens/copy-select-android.svg
      alt: 'Du „Android“ telefonai su lapo nuotrauka. 1 – apibrėžtas numeris. 2 – apačioje apibrėžtas mygtukas su teksto ženklu. 3 – prie mėlynai pažymėto numerio apibrėžtas meniu pasirinkimas su dviem lapeliais.'
      marked: [Kopijuoti]
    tip: Pažymėta per daug ar per mažai? Patempkite žymeklius prie numerio pradžios ir galo. Tokiu pačiu būdu nukopijuosite ir žodžius.
  - title: Nukreipkite kamerą į numerį
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Atidarykite programėlę „Kamera“ ir nukreipkite telefoną į numerį. Atsiradus geltonam rėmeliui, paspauskite ženklą su eilutėmis (1). „Apple“ kalbų sąraše lietuvių kalbos nėra, todėl taip kopijuokite numerius, ne lietuviškus žodžius.
    image:
      src: media/shared/lens/copy-point-iphone.svg
      alt: 'Popieriaus lapas su numeriu 20805 1172 ir „iPhone“ telefonas, kurio ekrane numeris apvestas geltonu rėmeliu. 1 – dešinėje apačioje apibrėžtas apvalus ženklas su trimis eilutėmis.'
    tip: Rėmelio nėra? Nustatymuose, skiltyje „Kamera“, įjunkite jungiklį „Rodyti aptiktą tekstą“. Reikia „iPhone“ XS, XR ar naujesnio. Lietuviškus žodžius kopijuokite „Google“ programėlės įrankiu „Google Lens“.
  - title: Nukopijuokite numerį
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Palaikykite pirštą ant numerio (1). Pažymėta tik dalis? Patempkite žymeklius iki numerio pradžios ir galo. Paspauskite **Kopijuoti** (2).
    image:
      src: media/shared/lens/copy-select-iphone.svg
      alt: 'Du „iPhone“ telefonai su lapo vaizdu. 1 – apibrėžtas numeris. 2 – virš mėlynai pažymėto numerio apibrėžtas pirmasis tamsaus meniu pasirinkimas.'
      marked: [Kopijuoti]
    tip: Žymekliai – maži apskritimai pažymėto teksto pradžioje ir gale.
  - title: Įklijuokite ir palyginkite
    kind: do
    away: true
    sensitive: true
    text: Atidarykite žinutę ar formą, kurioje numerio reikia. Palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti** (1). Po vieną ženklą palyginkite su popieriumi (2). Telefonas gali supainioti 0 ir O, 1 ir l. Sąskaitos numerį ar mokėjimą tikrinkite du kartus.
    image:
      src: media/shared/lens/copy-check.svg
      alt: '1 – virš tuščio laukelio apibrėžtas pirmasis tamsaus meniu pasirinkimas. 2 – numeris popieriuje ir toks pat numeris laukelyje apibrėžti ir sujungti rodykle.'
      marked: [Įklijuoti]
    tip: Radote klaidą? Paspauskite laukelyje už klaidingo ženklo, ištrinkite jį ir įrašykite teisingą. Tik išbandote? Įklijuokite numerį į žinutę artimam žmogui ir jos nesiųskite.
---
Numeris jau yra nuotraukoje? „iPhone“ telefone atidarykite ją programėlėje „Nuotraukos“ ir palaikykite pirštą ant numerio. „Android“ telefone nuotrauką galite pasirinkti „Google Lens“ lange, užuot fotografavę.
