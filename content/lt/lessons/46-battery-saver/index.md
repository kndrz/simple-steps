---
# Pirmųjų žingsnių pamoka: telefono akumuliatoriaus tausojimas, kai jis senka. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Telefone atidarykite Nustatymų programą. Palieskite Akumuliatorius ir tada Akumuliatoriaus tausojimo
#   priemonė“ (https://support.google.com/android/answer/7664692?hl=lt, skaityta 2026-12-24). Gamintojai kelią vadina
#   skirtingai, todėl 2 žingsnis moko ieškoti (didinamasis stiklas nustatymuose, kaip 27 ir 37 pamokose). Jungiklio
#   užrašas šaltinyje neperskaitytas, todėl 4 žingsnis sako „jungiklį viršuje“. „Samsung“ pavadinimas
#   tiksliai neperskaitytas (ushl.samsung.com/lt: „…su energijos taupymo režimu“), todėl 2 žingsnis moko ieškoti „energijos“.
# - „iPhone“ („iOS 26“): Nustatymai › „Akumuliatorius“ › (iPhone 15 ir naujesni) „Energijos režimas“ › jungiklis
#   (https://support.apple.com/101604; lietuviški žodžiai – https://support.apple.com/lt-lt/guide/iphone/iphcab9aecd1/26/ios/26:
#   „Akumuliatorius“, „Energijos režimas“, „Energijos tausojimo režimas sumažina jūsų „iPhone“ naudojamos energijos
#   kiekį“; support.apple.com/lt-lt/101604 rodo angliškus žodžius, todėl remiamasi vadovu). Įjungus akumuliatoriaus ženklas viršuje „turns yellow“ (https://support.apple.com/101604).
# - Jungiklio pavadinimas „Energijos taupymo režimas“ – iš projekto žodyno (PR 147); vadovo tekstas vadina jį
#   „Energijos tausojimo režimas“.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/battery-*.svg).
id: 46-battery-saver
status: published
order: 116
group: device
reviewed: 2026-12-24
title: Pataupykite telefono akumuliatorių
summary: Telefonas baigia išsikrauti, o iki namų toli? Įjunkite tausojimo režimą – ir akumuliatorius ištvers ilgiau.
minutes: 3
recipe: how-to
level: everyday
teaches: [battery-saver]
skills: {battery-saver: Pataupyti telefono akumuliatorių}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite didinamąjį stiklą ir parašykite „tausojimo“ („Samsung“ telefone – „energijos“). Atidarykite rastą eilutę ir įjunkite jungiklį.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, tada eilutę **Akumuliatorius** (jei yra – dar **Energijos režimas**). Įjunkite jungiklį **Energijos taupymo režimas**.
  - Įkrovę telefoną, tą patį jungiklį galite išjungti.
steps:
  - title: Kada to reikia
    kind: read
    text: Akumuliatorius senka, o telefono dar reikės – paskambinti ar rasti kelią. Įjungus tausojimo režimą, telefonas veiks ilgiau.
    example:
      call:
        - them: Paskambinkite, kai atvažiuosite į stotį. Pasitiksiu.
        - me: Gerai, tik mano telefonas baigia išsikrauti.
  - title: Raskite tausojimo režimą
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „tausojimo“ ir atidarykite eilutę **Akumuliatoriaus tausojimo priemonė** (2).

      „Samsung“ telefone parašykite „energijos“ ir atidarykite rastą eilutę apie energijos taupymą.
    image:
      src: media/shared/basics/battery-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su akumuliatoriaus ženklu.'
      marked: [Akumuliatoriaus tausojimo priemonė]
      unmarked: {Nustatymai: earlier}
    tip: Paieška nieko nerado? Parašykite žodžio pradžią „akumuliator“ ir ieškokite eilutės apie tausojimą ar taupymą.
  - title: Raskite tausojimo režimą
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Nustatymai** ir paspauskite eilutę **Akumuliatorius** (1). Naujesniame „iPhone“ dar paspauskite eilutę **Energijos režimas** (2).
    image:
      src: media/shared/basics/battery-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su akumuliatoriaus ženklu. 2 – akumuliatoriaus puslapyje apibrėžta eilutė po žalia juosta.'
      marked: [Akumuliatorius, Energijos režimas]
      unmarked: {Nustatymai: earlier}
    tip: Eilutės „Energijos režimas“ nėra? Jungiklis jau šiame puslapyje – eikite toliau.
  - title: Įjunkite
    kind: do
    only: [android]
    away: true
    text: Įjunkite jungiklį viršuje (1). Telefonas taupys energiją, kol šis jungiklis įjungtas.
    image:
      src: media/shared/basics/battery-on-android.svg
      alt: '„Android“ telefonas ir padidinta jo viršutinė eilutė. 1 – apibrėžtas išjungtas jungiklis. Žemiau – tas pats jungiklis žalias, įjungtas.'
  - title: Įjunkite
    kind: do
    only: [iphone]
    away: true
    text: Įjunkite jungiklį **Energijos taupymo režimas** (1). Akumuliatoriaus ženklas viršuje taps geltonas.
    image:
      src: media/shared/basics/battery-on-iphone.svg
      alt: '„iPhone“ ir padidinta jo viršutinė eilutė. 1 – apibrėžtas išjungtas jungiklis. Žemiau – jungiklis žalias, o akumuliatoriaus ženklas geltonas.'
      marked: [Energijos taupymo režimas]
---
Tausojimo režimas nieko neištrina. Įkrovę telefoną, režimą išjungsite tuo pačiu jungikliu.
