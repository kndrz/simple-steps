---
# Įrenginio pamoka: telefonas nebeprisijungia prie namų „Wi-Fi“, nes pakeistas slaptažodis ar modemas; tinklą pamiršti
#   ir prisijungti iš naujo. Ne mokinio tekstas.
# Kodėl ši pamoka: tiekėjas pakeičia modemą ar kas nors namuose pakeičia slaptažodį, o telefonas vis bando senąjį.
#   Žmonės kelis kartus paleidžia modemą iš naujo, skambina tiekėjui ar mano, kad telefonas sugedo.
# Faktai (skaityta 2026-12-28): „Android“ pagalba „Prisijungimas prie „Wi-Fi“ tinklų „Android“ įrenginyje“
#   (https://support.google.com/android/answer/9075847?hl=lt), skyrius „Išsaugoto tinklo pašalinimas“: Nustatymai,
#   **Tinklas ir internetas**, **Internetas**, „Palieskite ir palaikykite išsaugotą tinklą“, „Palieskite **Pamiršti**“.
#   Sąrašą atidarome kaip 37 pamokoje (paieška „Wi-Fi“), nes taip veikia ir „Samsung“, ir „Pixel“.
#   „Apple“ pagalba „Forget a Wi-Fi network…“ (https://support.apple.com/en-gb/HT208941): Settings, Wi-Fi, mygtukas
#   „More Info“ (mėlyna „i“) prie tinklo, „Forget This Network“, patvirtinti „Forget“. Lietuviško puslapio nėra, todėl
#   „Pamiršti šį tinklą“ – mūsų spėjimas (unverified); prisijungimo mygtuko, kaip ir 37 pamokoje, nevadiname.
# Prisijungimo žingsniai mini slaptažodį, todėl jie sensitive.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/forgetwifi/ (ilgas paspaudimas ir langas; „i“ ir tinklo
#   langas), kiti – iš 37 pamokos su tais pačiais alt tekstais.
# Šalia: 37 (prisijungti prie „Wi-Fi“), 140 (sužinoti slaptažodį), 210 (neveikia internetas).
id: 364-forget-wifi
status: published
unverified: "Lietuviško „iPhone“ mygtuko „Pamiršti šį tinklą“ niekas nematė, o „Android“ langas po ilgo paspaudimo nupieštas bendrai"
order: 633
group: device
reviewed: 2026-12-28
title: Pasikeitė „Wi-Fi“ slaptažodis? Prijunkite telefoną iš naujo
summary: Naujas modemas ar naujas slaptažodis, o telefonas vis bando senąjį ir neprisijungia? Liepkite jam pamiršti tinklą ir prisijunkite įrašę naująjį slaptažodį.
minutes: 3
recipe: how-to
level: everyday
teaches: [forget-wifi]
uses: [connect-wifi]
skills: {forget-wifi: Pamiršti „Wi-Fi“ tinklą ir prisijungti iš naujo}
platforms: [android, iphone]
short:
  - Atidarykite „Wi-Fi“ sąrašą, kaip jungdamiesi pirmą kartą.
  - „Android“ telefone palaikykite pirštą ant savo tinklo ir paspauskite **Pamiršti**.
  - „iPhone“ telefone paspauskite mėlyną „i“ prie tinklo, tada **Pamiršti šį tinklą**.
  - Paspauskite tinklo pavadinimą dar kartą ir įrašykite naująjį slaptažodį.
steps:
  - title: Kodėl telefonas neprisijungia?
    kind: read
    text: Telefonas atsimena senąjį slaptažodį ir vis jį bando. Kai slaptažodis pakeistas, prisijungti nepavyksta. Ką daryti?
    compare:
      - text: Kelis kartus paleisti modemą iš naujo
        why: Nepadės – telefonas vis tiek bandys senąjį slaptažodį.
        good: false
      - text: Liepti telefonui pamiršti tinklą ir prisijungti iš naujo
        why: Tinka. Telefonas paprašys naujojo slaptažodžio, ir viskas veiks.
        good: true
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
  - title: Pamirškite tinklą
    kind: do
    only: [android]
    away: true
    text: Palaikykite pirštą ant savo tinklo pavadinimo (1). Atsidariusiame lange paspauskite **Pamiršti** (2).
    image:
      src: media/shared/forgetwifi/android-forget.svg
      alt: 'Du telefonai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – atsidariusiame lange apibrėžta eilutė po tinklo pavadinimu.'
      marked: [Pamiršti]
  - title: Prisijunkite iš naujo
    kind: do
    sensitive: true
    only: [android]
    away: true
    text: Paspauskite tą patį tinklą (1). Įrašykite naująjį slaptažodį (2) ir paspauskite **Prisijungti** (3).
    image:
      src: media/shared/wifi/android-join.svg
      alt: 'Du telefonai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – atsidariusiame lange apibrėžtas slaptažodžio laukelis. 3 – apibrėžtas tamsus mygtukas po juo.'
      marked: [Prisijungti]
    tip: Vėl nepavyksta? Patikrinkite slaptažodį lipduke ant modemo arba paklauskite to, kas jį keitė. Didžiosios ir mažosios raidės skiriasi.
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
  - title: Pamirškite tinklą
    kind: do
    only: [iphone]
    away: true
    text: Savo tinklo eilutėje paspauskite mėlyną „i“ (1). Tada paspauskite **Pamiršti šį tinklą** (2) ir patvirtinkite.
    image:
      src: media/shared/forgetwifi/iphone-forget.svg
      alt: 'Du „iPhone“ ekranai. 1 – tinklų sąraše, pirmojo tinklo eilutės gale, apibrėžta mėlyna raidė „i“ apskritime. 2 – tinklo lange apibrėžta viršutinė mėlyna eilutė.'
      marked: [Pamiršti šį tinklą]
  - title: Prisijunkite iš naujo
    kind: do
    sensitive: true
    only: [iphone]
    away: true
    text: Paspauskite tą patį tinklą (1). Įrašykite naująjį slaptažodį (2) ir paspauskite žodį viršuje dešinėje (3).
    image:
      src: media/shared/wifi/iphone-join.svg
      alt: 'Du „iPhone“ ekranai. 1 – tinklų sąraše apibrėžtas pirmasis tinklas su spynos ženklu. 2 – apibrėžtas slaptažodžio laukelis. 3 – apibrėžtas žodis viršuje dešinėje.'
    tip: Vėl nepavyksta? Patikrinkite slaptažodį lipduke ant modemo arba paklauskite to, kas jį keitė. Didžiosios ir mažosios raidės skiriasi.
---
Naujojo slaptažodžio nežinote? Perskaitykite pamoką [„Sužinokite savo „Wi-Fi“ slaptažodį“](lesson:140-wifi-password). Neprisijungia nė vienas įrenginys? Tada bėda greičiausiai modeme. Kaip ją rasti, rodo pamoka [„Neveikia internetas? Raskite, kur bėda“](lesson:210-internet-down).
