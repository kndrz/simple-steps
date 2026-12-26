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
unverified: "„iPhone“ žodžiai sutikrinti su „Apple“ lietuvišku vadovu (2026-12-26); „Google Drive“ lietuviškų žodžių („Atlikta“, „Išsaugoti“, pliusas kitam puslapiui) niekas nematė"
title: Nuskenuokite dokumentą telefonu
summary: Įstaiga prašo dokumento PDF formatu? Telefonas jį nuskenuos – tiesiai, be šešėlių, per minutę.
minutes: 4
recipe: how-to
level: everyday
teaches: [scan-document]
skills: {scan-document: Nuskenuoti dokumentą telefonu}
platforms: [android, iphone]
short:
  - Telefonas turi skenerį – jis ištiesina lapą ir išsaugo PDF.
  - „iPhone“ – „Užrašai“, naujas užrašas, sąvaržėlė, tada **Nuskaityti dokumentą**.
  - „Android“ – „Google Drive“, apačioje dešinėje fotoaparato ženklas.
  - Laikykite telefoną virš lapo, kol mėlynas rėmelis apibrėš puslapį. Baigę spauskite **Atlikta**, „Android“ – dar ir „Išsaugoti“.
  - Išsiųsti padės 51 pamoka.
steps:
  - title: Įstaiga prašo dokumento PDF formatu
    kind: read
    text: |
      Reikia nusiųsti pasirašytą prašymą. Skenerio namuose nėra.
    compare:
      - text: Nufotografuoti fotoaparatu
        why: Artimiesiems tiktų, bet lapas išeina kreivas, su šešėliu, o ne PDF. Įstaiga gali nepriimti.
        good: false
      - text: Nuskenuoti telefonu
        why: Tinka. Telefonas ištiesina lapą ir išsaugo PDF.
        good: true
  - title: Atidarykite skenerį
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „Užrašai“ ir sukurkite naują užrašą. Apačioje paspauskite sąvaržėlę (1), tada **Nuskaityti dokumentą** (2).
    image:
      src: media/shared/scan/scan-iphone.svg
      alt: 'Telefone užrašas. 1 – apačioje apibrėžta sąvaržėlė. 2 – iššokusiame meniu apibrėžta eilutė su rėmelio ženklu.'
      marked: [Nuskaityti dokumentą]
    tip: Sąvaržėlės nematote? Pirmiausia paspauskite užrašo tekstą. Senesniame „iPhone“ vietoj sąvaržėlės – fotoaparato ženklas.
  - title: Atidarykite skenerį
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Google Drive“. Apačioje dešinėje paspauskite fotoaparato ženklą (1).
    image:
      src: media/shared/scan/scan-android.svg
      alt: 'Telefone failų sąrašas. 1 – apačioje dešinėje apibrėžtas mygtukas su fotoaparato ženklu.'
    tip: Programėlės nėra? Ją rasite „Google Play“ – 34 pamoka parodo, kaip įdiegti.
  - title: Nuskenuokite lapą
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Padėkite lapą ant stalo ir laikykite telefoną virš jo. Mėlynas rėmelis apibrėš puslapį, ir „iPhone“ nufotografuos pats. Tada padėkite kitą lapą. Baigę paspauskite **Atlikta** (1).
    image:
      src: media/shared/scan/scan-done.svg
      alt: 'Telefono ekrane lapas, apvestas mėlynu rėmeliu. Apačioje fotografavimo mygtukas, 1 – šalia apibrėžtas mėlynas mygtukas su varnele.'
      marked: [Atlikta]
    tip: PDF liks užraše. Kraštas kreivas? Paspauskite mažą paveikslėlį apačioje ir pataisykite kraštus.
  - title: Nuskenuokite lapą
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Padėkite lapą ant stalo ir laikykite telefoną virš jo. Mėlynas rėmelis apibrėš puslapį. Paspauskite apvalų mygtuką (1). Kitam puslapiui paspauskite pliusą ir fotografuokite vėl. Baigę paspauskite **Atlikta** (2).
    image:
      src: media/shared/scan/scan-done-android.svg
      alt: 'Telefono ekrane lapas, apvestas mėlynu rėmeliu. 1 – apačioje apibrėžtas apvalus fotografavimo mygtukas. 2 – šalia apibrėžtas mėlynas mygtukas su varnele.'
      marked: [Atlikta]
  - title: Išsaugokite PDF
    kind: do
    only: [android]
    away: true
    text: Įrašykite pavadinimą, pasirinkite .pdf ir paspauskite **Išsaugoti** (1). Failas liks „Google Drive“.
    image:
      src: media/shared/scan/scan-save.svg
      alt: 'Telefone išsaugojimo langas: pavadinimo laukelis, du pasirinkimai, iš kurių pirmasis pažymėtas. 1 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Išsaugoti]
---
Lapą padėkite ant tamsaus stalo, šviesa tegu krenta iš viršaus – kraštai matysis geriau.
