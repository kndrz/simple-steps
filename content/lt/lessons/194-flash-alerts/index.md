---
# Įrenginio pamoka: telefonas skambant ir gavus pranešimą sumirksi šviesa. Ne mokinio tekstas.
# Kodėl ši pamoka: dirbtuvėse, statybvietėje ar prie garsaus televizoriaus skambučio negirdi, o vibracijos kišenėje
# nejauti. Mirksinti nugarėlės lemputė (ta pati, kuri šviečia kaip žibintuvėlis, 47 pamoka) matoma iš toli.
# Šaltiniai (skaityta 2026-12-26):
# - „iPhone“ („iOS 27“): Nustatymai › „Prieinamumas“ › „Garsas ir vaizdas“ › „Blykstės naudojimas įspėjimams“;
#   pasirinkimai „LED blykstė“, „Ekranas“, „Abu“; „Įjungti blykstę, kai atrakinta“, „Blykstė veikiant tyliuoju režimu“
#   (https://support.apple.com/lt-lt/guide/iphone/iph79ced06b1/ios; en https://support.apple.com/guide/iphone/iph79ced06b1/ios).
#   „iOS 18“ ir senesnėse – vienas jungiklis „LED blykstės naudojimas įspėjimams“ (meniu „Garsinis ir vaizdinis“,
#   https://support.apple.com/lt-lt/guide/iphone/iph79ced06b1/18.0/ios/18.0).
# - „Pixel“ / „Android 14“ ir naujesnė: Nustatymai › „Notifications“ › „Flash notifications“ (taip pat per
#   „Accessibility“), „Camera flash“ ir (arba) „Screen flash“, „Preview“
#   (https://support.google.com/accessibility/android/answer/14112710). Lietuviškai (?hl=lt, dalis išversta automatiškai):
#   „Mirksėjimo pranešimai“, „Fotoaparato blykstė“, „Ekrano mirksėjimas“, „Peržiūrėti“.
# - „Samsung“: Nustatymai › „Accessibility“ › „Advanced settings“ › „Flash notification“, „Camera flash notification“,
#   „Screen flash notification“ (https://www.samsung.com/hk_en/support/mobile-devices/how-to-use-custom-flash-notifications-on-your-samsung-smartphone/).
#   Lietuviškai: „Prieiga neįgaliesiems“ › „Papildomi nustatymai“ (https://www.samsung.com/lt/support/apps-services/kaip-aktyvinti-bixby-vision-pritaikymo-neigaliesiems-rezima,
#   2022); blykstės eilučių lietuviškai nerasta, jos išverstos.
# - Spąstai: šviesa matoma tik telefonui gulint ekranu žemyn ar matomoje vietoje, kišenėje nieko nepamatysi; ne visi
#   „Android“ turi fotoaparato blykstę; senesni „iPhone“ mirksi tik užrakinti. Naktį – 99 pamoka (netrukdymo režimas).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/flashalert/*.svg).
id: 194-flash-alerts
status: published
order: 449
group: device
reviewed: 2026-12-26
unverified: "„Pixel“ žodžiai – iš „Google“ pagalbos lietuviškai (dalis jos išversta automatiškai), „iPhone“ – iš „Apple“ vadovo, „Samsung“ meniu – iš „Samsung“ pagalbos; tikrame ekrane jų niekas nematė, o „Samsung“ žodžių „Pranešimas blykste“, „Fotoaparato blykstės pranešimas“ ir „Ekrano blykstės pranešimas“ lietuviškai nerasta"
title: Tegul telefonas mirksi, kai jums skambina
summary: Dirbtuvėse, statybose ar prie garsaus televizoriaus skambučio negirdite? Tegul telefonas sumirksi lempute, ir skambutį pamatysite.
minutes: 3
recipe: how-to
level: everyday
teaches: [flash-alerts]
uses: [flashlight]
skills: {flash-alerts: Įjungti šviesos mirksėjimą skambučiams}
platforms: [android, iphone]
short:
  - Telefonas gali sumirksėti nugarėlės lempute (ta pačia, kuri šviečia kaip žibintuvėlis), kai kas nors skambina ar ateina žinutė.
  - „Android“ telefone nustatymuose paspauskite **Pranešimai** › **Mirksėjimo pranešimai** ir įjunkite jungiklį **Fotoaparato blykstė**.
  - „iPhone“ telefone nustatymuose paspauskite **Prieinamumas** › **Garsas ir vaizdas** › **Blykstės naudojimas įspėjimams** ir įjunkite jungiklį.
  - Šviesą pamatysite, kai telefonas guli ekranu žemyn arba yra ten, kur jį matote. Kišenėje ji nepadės.
steps:
  - title: Kada to reikia
    kind: read
    text: Dirbtuvėse, statybvietėje ar prie garsaus televizoriaus skambučio neišgirsite. Įjunkite šviesą – skambant sumirksės nugarėlės lemputė, ta pati, kuri šviečia kaip žibintuvėlis.
    image:
      src: media/shared/flashalert/flash-idea.svg
      alt: 'Kairėje – garsiakalbis ir didelės garso bangos. Dešinėje – telefono nugarėlė, prie fotoaparato ryškiai šviečia lemputė.'
  - title: Raskite blykstės nustatymą
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite nustatymus – paspauskite krumpliaratį. Paspauskite **Pranešimai** (1), slinkite žemyn ir paspauskite **Mirksėjimo pranešimai** (2).

      „Samsung“ telefone paspauskite „Prieiga neįgaliesiems“, „Papildomi nustatymai“ ir „Pranešimas blykste“.
    image:
      src: media/shared/flashalert/flash-open-android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su varpelio ženklu. 2 – kitame ekrane apibrėžta apatinė eilutė su žaibo ženklu.'
      marked: [Pranešimai, Mirksėjimo pranešimai]
    tip: Eilutės nerandate? Nustatymų viršuje paspauskite paiešką ir įrašykite „mirks“. Senesniame „Android“ telefone (iki 14 versijos) šios funkcijos gali nebūti.
  - title: Įjunkite šviesą
    kind: do
    only: [android]
    away: true
    text: Įjunkite jungiklį **Fotoaparato blykstė** (1) – mirksės nugarėlės lemputė. Norite, kad mirksėtų ir ekranas? Įjunkite ir jungiklį **Ekrano mirksėjimas** (2). Paspauskite **Peržiūrėti** (3) ir pažiūrėkite, kaip tai atrodo.
    image:
      src: media/shared/flashalert/flash-on-android.svg
      alt: 'Telefonas su dviem jungikliais po žaibo ženklu. 1 – apibrėžtas viršutinis įjungtas jungiklis. 2 – apatinis įjungtas jungiklis. 3 – žalias mygtukas apačioje.'
      marked: [Fotoaparato blykstė, Ekrano mirksėjimas, Peržiūrėti]
    tip: „Samsung“ telefone jungikliai vadinasi „Fotoaparato blykstės pranešimas“ ir „Ekrano blykstės pranešimas“. Telefonas be fotoaparato blykstės? Rinkitės ekraną.
  - title: Raskite blykstės nustatymą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite nustatymus – pradžios ekrane paspauskite pilką krumpliaratį. Paspauskite **Prieinamumas** (1), tada **Garsas ir vaizdas** (2).
    image:
      src: media/shared/flashalert/flash-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su žmogeliuku apskritime. 2 – kitame ekrane apibrėžta eilutė su garsiakalbio ženklu.'
      marked: [Prieinamumas, Garsas ir vaizdas]
    tip: Senesnėje „iOS“ versijoje ši eilutė vadinasi „Garsinis ir vaizdinis“.
  - title: Įjunkite šviesą
    kind: do
    only: [iphone]
    away: true
    text: |
      Paspauskite **Blykstės naudojimas įspėjimams** (1) ir įjunkite jungiklį (2). Žemiau pasirinkite **LED blykstė** (3) – mirksės nugarėlės lemputė.

      Matote tik jungiklį „LED blykstės naudojimas įspėjimams“? Įjunkite jį – to užtenka.
    image:
      src: media/shared/flashalert/flash-on-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – sąraše apibrėžta eilutė su žaibo ženklu. 2 – kitame ekrane apibrėžtas įjungtas žalias jungiklis. 3 – po juo pirmas pasirinkimas su varnele.'
      marked: [Blykstės naudojimas įspėjimams, jungiklį, LED blykstė]
    tip: Galima rinktis ir „Ekranas“ arba „Abu“. Norite, kad mirksėtų ir įjungus tylųjį režimą? Įjunkite jungiklį „Blykstė veikiant tyliuoju režimu“.
  - title: Išbandykite
    kind: read
    text: Užrakinkite telefoną šoniniu mygtuku, padėkite jį ekranu žemyn ir paprašykite, kad kas nors jums paskambintų. Nugarėlėje turi sumirksėti lemputė. Kišenėje šviesos nepamatysite – ten padės vibracija.
    image:
      src: media/shared/flashalert/flash-test.svg
      alt: 'Kairėje – telefono ekranas su skambučiu, raudonu ir žaliu mygtukais. Rodyklė. Dešinėje – telefono nugarėlė su šviečiančia lempute.'
---
Šviesa padeda, kai telefoną matote: ant darbastalio, lentynos ar sofos porankio. Naktį mirksinti lemputė gali pažadinti. Tada įjunkite netrukdymo režimą – telefonas tylės ir nemirksės. Mirksėjimo nebereikia? Išjunkite tą patį jungiklį.
