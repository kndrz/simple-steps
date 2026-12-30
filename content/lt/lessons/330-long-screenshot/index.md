---
# Telefono pamoka: viena ilga ekrano kopija – visas puslapis viename paveikslėlyje. Ne mokinio tekstas.
# Kodėl ši pamoka: užsakymo patvirtinimas, receptas ar ilgas susirašinėjimas netelpa į vieną ekraną, todėl žmonės
#   daro dešimt kopijų. Telefonas moka padaryti vieną ilgą. Pagrindai – 31 pamoka (ten ir žodis „ekrano kopija“).
# Faktai (skaityta 2026-12-27):
# - „Android“ („Google“ pagalba 9075928): „These steps work on devices running Android 12 and up, on most screens that
#   allow you to scroll“; maitinimo ir garsumo mažinimo mygtukai kartu; apačioje „Capture more“ – lietuviškai
#   „Fiksuoti daugiau“ (AOSP SystemUI, values-lt/strings.xml, screenshot_scroll_label, android16-s2-release); rėmeliu
#   pasirinkti, ką palikti; išsaugoti. Išsaugojimo mygtuko lietuviško žodžio neradome, todėl tekstas rodo vietą.
# - „Samsung“ („Samsung“ pagalba, 2022-07-28): iškart po kopijos įrankių juostoje – slenkamos kopijos ženklas
#   (rodyklės žemyn); kiekvienas paspaudimas nuslenka žemyn; baigti – paspausti šalia juostos; kopija – galerijoje.
# - „iPhone“: šoninis ir garsumo didinimo mygtukai (31 pamoka); kopijos rodinyje viršuje „Full Page“ – „capture an
#   entire webpage in Safari“ („Apple“ vadovas); varnelė (31 pamoka) › „Save to Photos“ – nuo „iOS 17“ („Fox News“,
#   2024-05-27; „AppleInsider“, 2024-03-07: dar „Save PDF to Files“). Lietuviškai – „Išsaugoti programoje
#   „Nuotraukos““ (31 pamoka). „Full Page“ lietuviško žodžio neradome, todėl tekstas rodo vietą.
# Paveikslėliai – piešiniai be žodžių (media/shared/longshot/; mygtukai – 31 pamokos media/shared/basics/).
id: 330-long-screenshot
status: published
unverified: "„Android“ ilgos kopijos rėmelio ir „iPhone“ viso puslapio skirtuko lietuviškai tikrame telefone niekas nematė"
order: 599
group: device
reviewed: 2026-12-27
title: Visas ilgas puslapis – vienoje ekrano kopijoje
summary: Receptas ar užsakymo patvirtinimas netelpa į ekraną? Telefonas padarys vieną ilgą kopiją – nuo viršaus iki apačios.
minutes: 3
recipe: how-to
level: everyday
teaches: [long-screenshot]
uses: [screenshot]
skills: {long-screenshot: Padaryti ilgą viso puslapio ekrano kopiją}
platforms: [android, iphone]
short:
  - Padarykite ekrano kopiją, kaip įprastai.
  - „Android“ telefone apačioje paspauskite **Fiksuoti daugiau**, patempkite rėmelį iki galo ir išsaugokite.
  - „iPhone“ telefone paspauskite kopiją, viršuje pasirinkite visą puslapį, tada paspauskite varnelę ir išsaugokite programoje „Nuotraukos“.
  - Ilga kopija atsiras tarp nuotraukų, kaip ir paprasta.
steps:
  - title: Netelpa į vieną ekraną
    kind: read
    text: Užsakymo patvirtinimas ar receptas ilgesnis už ekraną. Kaip išsaugoti visą?
    compare:
      - text: Daryti kelias kopijas, slenkant žemyn
        why: Galima, bet jos išsimėto tarp nuotraukų, o vieną dalį lengva praleisti.
        good: false
      - text: Išsaugoti tik nuorodą
        why: Puslapis gali pasikeisti ar dingti.
        good: false
      - text: Padaryti vieną ilgą kopiją
        why: Tinka. Visas puslapis – viename paveikslėlyje.
        good: true
  - title: Padarykite ekrano kopiją
    kind: do
    only: [android]
    away: browser
    text: Atidarykite ilgą puslapį, pavyzdžiui, receptą. Vienu metu paspauskite garsumo mažinimo (1) ir maitinimo (2) mygtukus ir atleiskite.
    image:
      src: media/shared/basics/screenshot-android.svg
      alt: '„Android“ telefono viršus iš priekio. Dešiniajame krašte apibrėžti du mygtukai: 1 – ilgo garsumo mygtuko apatinis galas, 2 – po juo trumpas maitinimo mygtukas.'
  - title: Fiksuokite daugiau
    kind: do
    only: [android]
    away: browser
    text: Ekrano apačioje pasirodys maža kopija ir mygtukai po ja. Paspauskite **Fiksuoti daugiau** (1).
    image:
      src: media/shared/longshot/capture-android.svg
      alt: 'Puslapis telefone, apačioje kairėje – maža jo kopija. 1 – po ja, mygtukų juostos dešinėje, apibrėžtas mygtukas su dviem rodyklėmis žemyn.'
      marked: [Fiksuoti daugiau]
    tip: Tokio mygtuko nėra? „Samsung“ telefone spauskite ženklą su rodyklėmis žemyn – kiekvienas paspaudimas prideda dar vieną ekrano dalį. Kai pakaks, paspauskite šalia juostos.
  - title: Pasirinkite, kiek pasilikti
    kind: do
    only: [android]
    away: browser
    text: Ekrane pasirodys visas puslapis, sumažintas. Patempkite rėmelio apatinį kraštą žemyn iki reikiamos vietos (1). Tada viršuje kairėje paspauskite išsaugojimo mygtuką (2).
    image:
      src: media/shared/longshot/crop-android.svg
      alt: 'Telefone – visas puslapis, sumažintas į siaurą juostą. 1 – apibrėžtas šviesaus rėmelio apatinis kraštas, nuo jo žemyn – rodyklė. 2 – viršuje kairėje apibrėžtas mėlynas mygtukas.'
  - title: Padarykite ekrano kopiją
    kind: do
    only: [iphone]
    away: browser
    text: „Safari“ naršyklėje atidarykite ilgą puslapį, pavyzdžiui, receptą. Vienu metu paspauskite šoninį ir garsumo didinimo mygtukus ir iškart atleiskite. Maža kopija liko kampe? Paspauskite ją.
    image:
      src: media/shared/basics/screenshot-iphone.svg
      alt: „iPhone“ viršus iš priekio. Apibrėžti du mygtukai – garsumo didinimo mygtukas kairiajame krašte ir šoninis mygtukas dešiniajame.
      marked: [šoninį, garsumo didinimo]
  - title: Pasirinkite visą puslapį
    kind: do
    only: [iphone]
    away: browser
    text: Viršuje paspauskite antrąjį skirtuką – visą puslapį (1). Tada paspauskite varnelę (2) ir **Išsaugoti programoje „Nuotraukos“**.
    image:
      src: media/shared/longshot/full-iphone.svg
      alt: 'Ekrano kopijos rodinys telefone. Viršuje – du skirtukai, 1 – apibrėžtas antrasis. 2 – viršuje dešinėje apibrėžta varnelė. Dešinėje – siaura viso puslapio juosta.'
      marked: [visą puslapį, varnelę]
      unmarked: {Išsaugoti programoje „Nuotraukos“: later}
    tip: Skirtukų nėra? Visą puslapį galima išsaugoti „Safari“ naršyklėje, bet ne kiekvienoje programėlėje.
---
Ilga kopija atsiras tarp nuotraukų, kaip ir paprasta. Prieš siųsdami ją kitiems, peržiūrėkite – joje matyti viskas, kas buvo puslapyje: ir adresas, ir užsakymo numeris. Ilgos kopijos mygtukas atsiranda tik ten, kur puslapį galima slinkti. Kaip padaryti paprastą kopiją, rodo [31 pamoka](lesson:31-take-screenshot). Reikia dokumento, o ne paveikslėlio? [Išsaugokite puslapį PDF failu](lesson:214-save-as-pdf).
