---
# Telefono pamoka: ekranas staiga pilkas arba spalvos apverstos – išjungti spalvų inversiją, spalvų taisymą
#   („Android“), invertavimą ir spalvų filtrus („iPhone“). Ne mokinio tekstas.
# Kodėl ši pamoka: spalvų nustatymai įsijungia netyčia (paieška, spartusis klavišas, šoninis mygtukas), ir atrodo, kad
#   telefonas sugedo. Grąžinti spalvas užtenka vieno jungiklio.
# Faktai (skaityta 2026-12-28):
# - „Android“ pritaikomumo pagalba 6151800 (lietuviškai): „Pritaikomumas“ › „Spalva ir judesys“ › „Spalvų inversija“ ›
#   „Naudoti spalvų inversiją“.
# - Ta pati pagalba 6006972: „Spalvų taisymas“ › „Naudoti spalvų taisymą“; vienas iš režimų – „Pilkumo tonas“.
# - „Pixel“ pagalba 7169926 (lietuviškai): „Miego režimas“ gali ekraną padaryti pilką („Pilkumo tonas“).
# - „Samsung“ pagalba (anglų k.): „Accessibility“ › „Vision enhancements“ – „Colour inversion“, „Colour correction“,
#   „Colour filter“; miego režimas taip pat gali įjungti pilką ekraną.
# - „Apple“ „iPhone“ naudotojo vadovas iph3e2e1fb0 (iOS 27, lietuviškai): „Nustatymai“ › „Prieinamumas“ › „Ekranas ir
#   teksto dydis“ – „Išmanusis invertavimas“, „Klasikinis invertavimas“, „Spalvų filtrai“.
# Paveikslėliai – piešiniai be žodžių (media/shared/colours/).
id: 395-screen-colours
status: published
unverified: "„Samsung“ ir kitų telefonų eilutės gali vadintis kitaip; nustatymų ekranai nupiešti pagal pagalbą"
order: 664
group: device
reviewed: 2026-12-28
title: Ekranas pilkas ar kaip negatyvas? Grąžinkite spalvas
summary: Ekranas tampa pilkas ar kaip negatyvas beveik visada dėl vieno nustatymo. Rasite jį ir išjungsite.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-colours]
uses: [settings-search]
skills: {screen-colours: Grąžinti įprastas ekrano spalvas}
platforms: [android, iphone]
short:
  - Telefonas nesugedo – įsijungė spalvų nustatymas. Jį galima išjungti.
  - „Android“ telefone atidarykite programėlę „Nustatymai“ › „Pritaikomumas“ › „Spalva ir judesys“. Išjunkite spalvų inversiją ir spalvų taisymą.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“ › „Prieinamumas“ › „Ekranas ir teksto dydis“. Išjunkite invertavimą ir spalvų filtrus.
  - Ekranas pilkas tik vakare? Tai miego režimas – jį rasite nustatymų paieškoje.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Ekranas gali staiga tapti pilkas arba kaip negatyvas – balta virsta juoda, o veidai tampa keistų spalvų. Tai nustatymai tiems, kam taip lengviau matyti. Jei jums jų nereikia, išjunkite.
    image:
      src: media/shared/colours/grey-negative.svg
      alt: 'Du telefonai. Kairėje – pradžios ekranas pilkais atspalviais. Dešinėje – tas pats ekranas apverstomis spalvomis: rudas fonas ir neįprastų spalvų programėlių piktogramos.'
  - title: Apverstos spalvos
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Nustatymai“, paspauskite **Pritaikomumas** (1), tada „Spalva ir judesys“ › „Spalvų inversija“. Išjunkite jungiklį **Naudoti spalvų inversiją** (2).
    image:
      src: media/shared/colours/invert-android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su žmogaus ženklu. 2 – kitame ekrane viršuje apibrėžta eilutė su įjungtu jungikliu.'
      marked: [Pritaikomumas, Naudoti spalvų inversiją]
    tip: Nerandate? Nustatymų paieškoje įrašykite „inversija“.
  - title: Pilkas ekranas
    kind: do
    away: true
    only: [android]
    text: Toje pačioje vietoje („Spalva ir judesys“) paspauskite „Spalvų taisymas“ ir išjunkite jungiklį **Naudoti spalvų taisymą** (1).
    image:
      src: media/shared/colours/correction-android.svg
      alt: 'Telefonas. 1 – viršuje apibrėžta eilutė su įjungtu jungikliu, žemiau – keturios pasirinkimo eilutės su apskritimais.'
      marked: [Naudoti spalvų taisymą]
    tip: Ekranas pilkas tik vakare? Tai miego režimas. Nustatymų paieškoje įrašykite „miego režimas“ ir išjunkite jungiklį „Pilkumo tonas“.
  - title: Apverstos spalvos
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“ › „Prieinamumas“ ir paspauskite **Ekranas ir teksto dydis** (1). Išjunkite jungiklius **Išmanusis invertavimas** ir **Klasikinis invertavimas** (2).
    image:
      src: media/shared/colours/invert-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – sąraše apibrėžta eilutė su dviem raidėmis A mėlyname langelyje. 2 – kitame ekrane apibrėžtos dvi eilutės su įjungtais jungikliais.'
      marked: [Ekranas ir teksto dydis, Išmanusis invertavimas, Klasikinis invertavimas]
  - title: Pilkas ekranas
    kind: do
    away: true
    only: [iphone]
    text: Tame pačiame sąraše paspauskite „Spalvų filtrai“ ir išjunkite jungiklį viršuje (1).
    image:
      src: media/shared/colours/filters-iphone.svg
      alt: '„iPhone“ ekranas. 1 – viršuje apibrėžta eilutė su įjungtu jungikliu, žemiau – keturios eilutės.'
    tip: Spalvos pasikeitė, kai tris kartus paspaudėte šoninį mygtuką? Vėl paspauskite jį tris kartus.
---
Spalvos grįžo, bet ekranas per tamsus? Gal įjungtas [tamsus ekranas](lesson:205-dark-mode) arba reikia jį [pašviesinti](lesson:236-screen-brightness).
