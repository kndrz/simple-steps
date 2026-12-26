---
# Įrenginio pamoka: telefonas skambant ir gavus pranešimą sumirksi šviesa. Ne mokinio tekstas.
# Kodėl ši pamoka: dirbtuvėse, statybvietėje ar prie garsaus televizoriaus skambučio negirdi, o vibracijos kišenėje
# nejauti. Mirksinti nugarėlės lemputė (ta pati, kuri šviečia kaip žibintuvėlis, 47 pamoka) matoma iš toli.
# Šaltiniai (skaityta 2026-12-26):
# - „iPhone“ („iOS 27“): Nustatymai › „Prieinamumas“ › „Garsas ir vaizdas“ › „Blykstės naudojimas įspėjimams“;
#   pasirinkimai „LED blykstė“, „Ekranas“, „Abu“; „Įjungti blykstę, kai atrakinta“, „Blykstė veikiant tyliuoju režimu“
#   (https://support.apple.com/lt-lt/guide/iphone/iph79ced06b1/ios; en https://support.apple.com/guide/iphone/iph79ced06b1/ios).
#   „iOS 26“ ir senesnėse – vienas jungiklis „LED Flash for Alerts“ (https://support.apple.com/111774); jo lietuviškas
#   žodis neperskaitytas, todėl patarime rašoma „LED blykstė įspėjimams“.
# - „Pixel“ / „Android 14“ ir naujesnė: Nustatymai › „Notifications“ › „Flash notifications“ (taip pat per
#   „Accessibility“), „Camera flash“ ir (arba) „Screen flash“, „Preview“
#   (https://support.google.com/accessibility/android/answer/14112710). Lietuviški žodžiai išversti, ne perskaityti.
# - „Samsung“: Nustatymai › „Accessibility“ › „Advanced settings“ › „Flash notification“, „Camera flash notification“,
#   „Screen flash notification“ (https://www.samsung.com/hk_en/support/mobile-devices/how-to-use-custom-flash-notifications-on-your-samsung-smartphone/).
#   Lietuviški žodžiai išversti, ne perskaityti.
# - Spąstai: šviesa matoma tik telefonui gulint ekranu žemyn ar matomoje vietoje, kišenėje nieko nepamatysi; ne visi
#   „Android“ turi fotoaparato blykstę; senesni „iPhone“ mirksi tik užrakinti. Naktį – 99 pamoka (netrukdymo režimas).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/flashalert/*.svg).
id: 194-flash-alerts
status: published
order: 449
group: device
reviewed: 2026-12-26
unverified: "„Android“ ir „Samsung“ žodžiai („Blykstės pranešimai“, „Fotoaparato blykstė“, „Ekrano blykstė“, „Peržiūra“, „Pranešimas blykste“) išversti iš anglų kalbos; „iPhone“ žodžiai iš „Apple“ lietuviško vadovo, senesnės „iOS“ jungiklis „LED blykstės naudojimas įspėjimams“ – iš „iOS 18“ vadovo; tikrame telefone jų niekas nematė"
title: Tegul telefonas skambant sumirksi šviesa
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
  - „Android“ telefone atidarykite **Nustatymai** › **Pranešimai** › **Blykstės pranešimai** ir įjunkite **Fotoaparato blykstė**.
  - „iPhone“ telefone atidarykite **Nustatymai** › **Prieinamumas** › **Garsas ir vaizdas** › **Blykstės naudojimas įspėjimams** ir įjunkite.
  - Šviesą pamatysite, kai telefonas guli ekranu žemyn ar kitaip matomas. Kišenėje ji nepadės.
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
      Atidarykite nustatymus – paspauskite krumpliaratį. Paspauskite **Pranešimai** (1), slinkite žemyn ir paspauskite **Blykstės pranešimai** (2).

      „Samsung“: „Pritaikymas neįgaliesiems“ › „Išplėstiniai nustatymai“ › „Pranešimas blykste“.
    image:
      src: media/shared/flashalert/flash-open-android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su varpelio ženklu. 2 – kitame ekrane apibrėžta apatinė eilutė su žaibo ženklu.'
      marked: [Pranešimai, Blykstės pranešimai]
    tip: Eilutės nerandate? Nustatymų viršuje paspauskite paiešką ir įrašykite „blykst“. Senesniame „Android“ telefone (iki 14 versijos) šios funkcijos gali nebūti.
  - title: Įjunkite šviesą
    kind: do
    only: [android]
    away: true
    text: Įjunkite **Fotoaparato blykstė** (1) – mirksės nugarėlės lemputė. Norite, kad mirksėtų ir ekranas? Įjunkite **Ekrano blykstė** (2). Paspauskite **Peržiūra** (3) ir pažiūrėkite, kaip tai atrodo.
    image:
      src: media/shared/flashalert/flash-on-android.svg
      alt: 'Telefonas su dviem jungikliais po žaibo ženklu. 1 – apibrėžtas viršutinis įjungtas jungiklis. 2 – apatinis įjungtas jungiklis. 3 – žalias mygtukas apačioje.'
      marked: [Fotoaparato blykstė, Ekrano blykstė, Peržiūra]
    tip: „Samsung“ telefone jungikliai vadinasi „Fotoaparato blykstės pranešimas“ ir „Ekrano blykstės pranešimas“. Telefonas be fotoaparato blykstės? Rinkitės ekraną.
  - title: Raskite blykstės nustatymą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite nustatymus – pradžios ekrane paspauskite pilką krumpliaratį. Paspauskite **Prieinamumas** (1), tada **Garsas ir vaizdas** (2).
    image:
      src: media/shared/flashalert/flash-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su žmogaus apskritime ženklu. 2 – kitame ekrane apibrėžta eilutė su garsiakalbio ženklu.'
      marked: [Prieinamumas, Garsas ir vaizdas]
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
    tip: Galima rinktis ir „Ekranas“ arba „Abu“. Norite šviesos ir tyliuoju režimu? Įjunkite „Blykstė veikiant tyliuoju režimu“.
  - title: Išbandykite
    kind: read
    text: Užrakinkite telefoną šoniniu mygtuku, padėkite jį ekranu žemyn ir paprašykite ko nors paskambinti. Nugarėlėje turi sumirksėti lemputė. Kišenėje šviesos nepamatysite – ten lieka vibracija.
    image:
      src: media/shared/flashalert/flash-test.svg
      alt: 'Kairėje – telefono ekranas su skambučiu, raudonu ir žaliu mygtukais. Rodyklė. Dešinėje – telefono nugarėlė su šviečiančia lempute.'
---
Šviesa padeda, kai telefoną matote: ant darbastalio, lentynos ar sofos porankio. Naktį mirksinti lemputė gali pažadinti – tada įjunkite netrukdymo režimą, ir telefonas tylės bei nemirksės. Nebereikia? Išjunkite tą patį jungiklį.
