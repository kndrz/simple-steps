---
# Įrenginio pamoka: rasti savo telefono modelį nustatymuose. Ne mokinio tekstas.
# Kodėl ši pamoka: modelio klausia pardavėjas (dėklas, kroviklis) ir taisykla, jo reikia ieškant internete. Jis
# įrašytas telefono nustatymuose, prisijungti nereikia.
# Faktai (skaityta 2026-12-26):
# - „Android“ („Pixel“): „Atidarykite telefono Nustatymų programą“, „Palieskite Apie telefoną“ („Pixel“ žinynas
#   lietuviškai, https://support.google.com/pixelphone/answer/10402530?hl=lt). „Samsung“: „Nustatymai“ › „Apie
#   telefoną“ arba „Apie įrenginį“, ten rodomas „telefono numeris, IMEI, modelio ir serijos numeris“
#   (https://www.samsung.com/lt/support/mobile-devices/kur-galima-rasti-modelio-koda-serijini-numeri-ir-imei-samsung-mobiliuosiuose-telefonuose/,
#   atnaujinta 2023-09-25; tas pats angliškai, 2026-12-07:
#   https://www.samsung.com/au/support/mobile-devices/how-to-find-phone-model-number-serial-number-or-imei-number/).
#   „Pixel“ eilutė „Model“ – žemiau („Tap About phone. Scroll down until you find "IMEI" or "Model."“,
#   https://support.google.com/store/answer/3333000). Šios eilutės lietuviško vardo nė vieno gamintojo šaltinis
#   nenurodo, todėl tekstas jo nevadina: rodo vietą – viršuje, kur telefono vardas (nepakeistas jis sutampa su
#   modeliu), o patarimas siunčia žemyn.
# - „iPhone“: „Nustatymai“ › „Bendrieji“ › „Apie“, ten eilutės „Modelio pavadinimas“ ir „Modelio numeris“ (Apple
#   „iPhone“ naudotojo vadovas lietuviškai, „Gaukite informacijos apie „iPhone““,
#   https://support.apple.com/lt-lt/guide/iphone/iph3dd5fc7e/ios). „iOS 26.7.1“ eilutės (applelocalization.com):
#   GeneralSettingsUI · ProductModelName „Modelio pavadinimas“; nustatymų paieškos PreferencesManifests ·
#   MODEL_NAME – tas pats; GeneralSettingsIntents aprašas vadina kelią „Nustatymai“, „Bendrieji“, „Apie“. Angliškai:
#   „Open the Settings app, then tap General. Tap About.“ (https://support.apple.com/106343).
# - Ekrano kopija: tie patys žodžiai kaip 31 pamokoje (jos faktai – ten): „Android“ – garsumo mažinimo ir maitinimo
#   mygtukai, „Ekrano kopija“; „iPhone“ – šoninis ir garsumo didinimo, viso ekrano kopijoje varnelė ir „Išsaugoti
#   programoje „Nuotraukos““.
# - Testo 2 klausimas: „iPhone 13 Pro“ gale – trys kameros, „iPhone 13“ – dvi, ekranai vienodi
#   (https://support.apple.com/108044).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/phonemodel/): „Android“ nustatymų sąrašo
# apačia su eilute „i“ apskritime ir telefono informacija su apibrėžtu vardu po telefono ženklu; trys „iPhone“
# ekranai (pilkas krumpliaratis, pirmoji eilutė, trečioji eilutė); telefonas iš priekio su telefono informacija ir
# apibrėžtais mygtukais, kiekvienam telefonui savas; paieška su adresu google.com, dviem parašytais žodžiais ir
# klaviatūros paieškos mygtuku; testui – telefono nugarėlė su trimis kameromis ir dėklas su siaura anga.
id: 189-phone-model
status: published
order: 429
group: device
reviewed: 2026-12-26
unverified: "„Android“ telefone modelio eilutės vardo lietuviškai niekas neperskaitė: žingsnis rodo vietą – viršuje, kur telefono vardas"
title: Sužinokite savo telefono modelį
summary: Perkate dėklą ar kroviklį, nešate telefoną taisyti? Pirmiausia paklaus, koks jūsų telefono modelis. Jis įrašytas nustatymuose.
minutes: 3
recipe: how-to
level: everyday
teaches: [phone-model]
uses: [screenshot]
skills: {phone-model: Sužinoti savo telefono modelį}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai** ir sąrašo apačioje paspauskite **Apie telefoną**. Modelis parašytas viršuje.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji**, tada **Apie**. Modelis – eilutėje „Modelio pavadinimas“.
  - Padarykite to puslapio ekrano kopiją – parduotuvėje ar taisykloje tereikės ją parodyti.
  - Internete ieškokite pagal visą pavadinimą, pavyzdžiui, „Galaxy A16 dėklas“.
steps:
  - title: Pardavėjas klausia modelio
    kind: read
    text: 'Perkate dėklą. Pardavėjas klausia: „Kokiam telefonui?“ Ką atsakote?'
    compare:
      - text: Juodam „Samsung“ telefonui
        why: „Samsung“ turi dešimtis modelių, o jų dėklai skiriasi.
        good: false
      - text: Dideliam, su trimis kameromis
        why: Tokių telefonų daug, o dėklas turi tikti iki milimetro.
        good: false
      - text: „Galaxy A16“ – modelis iš nustatymų
        why: Tinka. Pagal tikslų modelį pardavėjas ras tinkamą dėklą ir kroviklį.
        good: true
  - title: Raskite modelį
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Atidarykite programėlę **Nustatymai**. Nuslinkite į sąrašo apačią ir paspauskite **Apie telefoną** (1). Modelis parašytas viršuje (2), pavyzdžiui, „Galaxy A16“.
    image:
      src: media/shared/phonemodel/model-android.svg
      alt: 'Du „Android“ telefonai. Kairėje nustatymų sąrašas; 1 – apačioje apibrėžta eilutė su raide „i“ apskritime. Dešinėje telefono informacija; 2 – apibrėžtas pavadinimas po telefono ženklu.'
      marked: [Apie telefoną]
      unmarked: {Nustatymai: earlier}
    tip: Viršuje – jūsų pačių sugalvotas vardas? Nuslinkite žemiau – modelis parašytas ir vienoje iš eilučių.
  - title: Raskite modelį
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite **Bendrieji** (1), tada **Apie** (2). Modelis – eilutėje „Modelio pavadinimas“ (3).
    image:
      src: media/shared/phonemodel/model-iphone.svg
      alt: 'Trys „iPhone“ ekranai. 1 – nustatymuose apibrėžta eilutė su pilku krumpliaračiu. 2 – kitame apibrėžta pirmoji eilutė su raide „i“. 3 – trečiame apibrėžta trečioji eilutė su pavadinimu dešinėje.'
      marked: [Bendrieji, Apie]
      unmarked: {Nustatymai: earlier}
    tip: Nerandate? „Nustatymuose“ paspauskite paiešką (ekrano apačioje, senesniame „iPhone“ – viršuje) ir parašykite „modelio“. Paspauskite eilutę, kuri atsiras.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Kol matote modelį, vienu metu paspauskite garsumo mažinimo (1) ir maitinimo (2) mygtukus. Kopija išsisaugos nuotraukose – parduotuvėje tereikės ją parodyti.
    image:
      src: media/shared/phonemodel/shot-android.svg
      alt: '„Android“ telefonas iš priekio, ekrane – telefono informacija. Dešiniajame krašte apibrėžti du mygtukai: 1 – ilgo garsumo mygtuko apatinis galas, 2 – po juo trumpas maitinimo mygtukas.'
    warning: 'Kopiją rodykite pardavėjui, bet nekelkite į internetą: joje gali matytis telefono numeris ir IMEI.'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Nieko neįvyko? Palaikykite maitinimo mygtuką kelias sekundes ir paspauskite **Ekrano kopija**.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Kol matote modelį, vienu metu paspauskite šoninį (1) ir garsumo didinimo (2) mygtukus ir iškart atleiskite. Kopija užėmė visą ekraną? Viršuje paspauskite varnelę, tada **Išsaugoti programoje „Nuotraukos“**.
    image:
      src: media/shared/phonemodel/shot-iphone.svg
      alt: '„iPhone“ iš priekio, ekrane – skiltis „Apie“. 1 – dešiniajame krašte apibrėžtas šoninis mygtukas. 2 – kairiajame krašte apibrėžtas garsumo didinimo mygtukas.'
      marked: [šoninį, garsumo didinimo]
      unmarked: {Išsaugoti programoje „Nuotraukos“: later}
    warning: 'Kopiją rodykite pardavėjui, bet nekelkite į internetą: joje matyti serijos numeris.'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: „iPhone“ su apvaliu pradžios mygtuku – vienu metu paspauskite pradžios ir šoninį mygtukus.
  - title: Ieškokite pagal modelį
    kind: do
    open: {url: https://www.google.com, name: Google}
    text: Dabar „Google“ paieškoje raskite dėklą ar kroviklį savo modeliui.
    there: Ten parašykite modelį ir žodį „dėklas“ (1), tada paspauskite paieškos mygtuką (2).
    image:
      src: media/shared/phonemodel/search.svg
      alt: 'Telefonas su paieška, viršuje adresas google.com. 1 – apibrėžtas paieškos laukelis su dviem parašytais žodžiais. 2 – klaviatūros apačioje dešinėje apibrėžtas mėlynas mygtukas su didinamuoju stiklu.'
    tip: Reikia kroviklio? Vietoj „dėklas“ parašykite „kroviklis“. Prekės aprašyme turi būti parašytas jūsų modelis.
---
Modelis – ne paslaptis: jį galite drąsiai sakyti pardavėjui ar meistrui. Sakykite visą pavadinimą, su „Pro“, „Plus“ ar „Ultra“, jei jie parašyti: kitam modeliui skirtas dėklas netiks.
