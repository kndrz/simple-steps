---
# Gyvenimo pamoka: popierinį dokumentą nuskenuoti telefonu į PDF. Ne mokinio tekstas.
# Kodėl ši pamoka: įstaigos, bankai, draudikai prašo dokumento „PDF formatu“; nuotrauka dažnai kreiva, su šešėliu,
# o pradedantieji nežino, kad telefone yra skeneris. 06 pamoka (laiško nuotrauka DI) – greta; siuntimas – 51 pamoka.
# Faktai (skaityta 2026-12-26):
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph653f28965/ios): „Pastaboje bakstelėkite mygtuką
#   „Priedai“, tada bakstelėkite „Nuskaityti dokumentą“.“ … „Nuskaitykite daugiau puslapių, tada bakstelėkite
#   „Atlikta“.“ „Dokumentas įrašomas į užrašą kaip PDF failas.“
# - „Android“ – „Google Drive“ (https://support.google.com/drive/answer/3145835, lietuviško puslapio nėra): apačioje
#   dešinėje „Camera“ › nufotografuoti › „Done“ › pasirinkti .pdf › „Save“. Lietuviškų „Drive“ žodžių nematėme:
#   fotoaparatas aprašomas ženklu, „Atlikta“ ir „Išsaugoti“ – įprasti „Google“ žodžiai, todėl unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/scan/).
id: 129-scan-document
status: published
order: 369
group: life
reviewed: 2026-12-26
unverified: "„iPhone“ žodžiai sutikrinti su „Apple“ lietuvišku vadovu (2026-12-26); „Google“ disko lietuviškų žodžių („Atlikta“, „Išsaugoti“, pliusas kitam puslapiui) niekas nematė"
title: Nuskenuokite dokumentą telefonu
summary: Įstaiga prašo dokumento PDF formatu? Telefonas jį nuskenuos – tiesiai, be šešėlių, per minutę.
minutes: 4
recipe: how-to
level: everyday
teaches: [scan-document]
skills: {scan-document: Nuskenuoti dokumentą telefonu}
platforms: [android, iphone]
short:
  - Telefone yra skeneris – jis ištiesina lapą ir išsaugo PDF.
  - „iPhone“ telefone atidarykite programėlę „Užrašai“, sukurkite naują užrašą, paspauskite sąvaržėlę, tada **Nuskaityti dokumentą**.
  - „Android“ telefone atidarykite „Google“ disko programėlę ir apačioje dešinėje paspauskite fotoaparato ženklą.
  - Laikykite telefoną virš lapo, kol mėlynas rėmelis apibrėš puslapį. Baigę paspauskite **Atlikta**, „Android“ telefone – dar ir „Išsaugoti“.
  - Kaip išsiųsti, rodo 51 pamoka.
steps:
  - title: Įstaiga prašo dokumento PDF formatu
    kind: read
    text: |
      Reikia nusiųsti pasirašytą prašymą. Skenerio namuose nėra.
    compare:
      - text: Nufotografuoti fotoaparatu
        why: Artimiesiems tiktų, bet lapas būna kreivas, su šešėliu, ir tai ne PDF. Įstaiga gali nepriimti.
        good: false
      - text: Nuskenuoti telefonu
        why: Tinka. Telefonas ištiesina lapą ir išsaugo PDF.
        good: true
  - title: Atidarykite skenerį
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Užrašai“ ir sukurkite naują užrašą. Apačioje paspauskite sąvaržėlę (1), tada **Nuskaityti dokumentą** (2).
    image:
      src: media/shared/scan/scan-iphone.svg
      alt: 'Telefone užrašas, jo apačia parodyta dar kartą, padidinta. 1 – apačioje apibrėžta sąvaržėlė. 2 – iššokusiame meniu apibrėžta eilutė su rėmelio ženklu.'
      marked: [Nuskaityti dokumentą]
    tip: Sąvaržėlės nematote? Pirmiausia paspauskite užrašo tekstą. Senesnėje „iPhone“ sistemoje vietoj sąvaržėlės – fotoaparato ženklas.
  - title: Atidarykite skenerį
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Google“ disko programėlę. Apačioje dešinėje paspauskite fotoaparato ženklą (1).
    image:
      src: media/shared/scan/scan-android.svg
      alt: 'Telefone failų sąrašas. 1 – apačioje dešinėje apibrėžtas mygtukas su fotoaparato ženklu.'
    tip: Programėlės nėra? Ją rasite parduotuvėje „Google Play“ – kaip įdiegti, rodo 34 pamoka.
  - title: Nuskenuokite lapą
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Laikykite telefoną virš lapo – „iPhone“ nufotografuos pats. Baigę paspauskite **Atlikta** (1).
    image:
      src: media/shared/scan/scan-done.svg
      alt: 'Telefono ekrane lapas, apvestas mėlynu rėmeliu. Apačioje fotografavimo mygtukas, 1 – šalia apibrėžtas mėlynas mygtukas su varnele.'
      marked: [Atlikta]
    tip: Norite dar vieno puslapio? Padėkite kitą lapą. PDF liks užraše. Kraštas kreivas? Paspauskite mažą paveikslėlį apačioje, tada „Koreguoti“.
  - title: Nuskenuokite lapą
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Laikykite telefoną virš lapo ir paspauskite apvalų mygtuką (1). Baigę paspauskite **Atlikta** (2).
    tip: Norite dar vieno puslapio? Paspauskite pliusą ir fotografuokite vėl.
    image:
      src: media/shared/scan/scan-done-android.svg
      alt: 'Telefono ekrane lapas, apvestas mėlynu rėmeliu. 1 – apačioje apibrėžtas apvalus fotografavimo mygtukas. 2 – šalia apibrėžtas mėlynas mygtukas su varnele.'
      marked: [Atlikta]
  - title: Išsaugokite PDF
    kind: do
    only: [android]
    away: true
    text: Įrašykite pavadinimą, pasirinkite .pdf ir paspauskite **Išsaugoti** (1). Failas liks „Google“ diske.
    image:
      src: media/shared/scan/scan-save.svg
      alt: 'Telefone išsaugojimo langas: pavadinimo laukelis, du pasirinkimai, iš kurių pirmasis pažymėtas. Apačia dešinėje parodyta dar kartą, padidinta. 1 – apibrėžtas mėlynas mygtukas.'
      marked: [Išsaugoti]
---
Lapą padėkite ant tamsaus stalo, šviesa tegu krenta iš viršaus – kraštai bus geriau matyti.
