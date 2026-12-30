---
# Facts checked 2026-12-26 (ne mokinio tekstas). Įrenginio pamoka: įjungti tamsų telefono ekraną.
# Kodėl ši pamoka: vakare ar tamsiame kambaryje baltas ekranas akina; tamsus fonas su šviesiomis raidėmis
# akims ramesnis. „Google“ pagalba lietuviškai (https://support.google.com/android/answer/9730472?hl=lt, perskaityta
# 2026-12-26): „Nustatymai“ › „Pateiktis“ › „Tamsiąją temą“ (įjungti). Tai – patogumas, ne gydymas: tekstas nežada sveikatos naudos.
# Šaltiniai (2026-12-26 tiesioginis puslapių skaitymas nepavyko – pasiektas užklausų limitas; žodžiai iš paieškos
# rezultatų pavadinimų ir ankstesnių pamokų, todėl jie surašyti į unverified):
# - „Android“: Google „Change to dark theme or adjust the color scheme on your Android device“
#   https://support.google.com/android/answer/9730472?hl=lt – „Nustatymai“ › „Ekranas“ › „Tamsioji tema“.
#   Lietuviškas žodis „Tamsioji tema“ – „Motorola“ lt pagalbos pavadinimas „Kaip naudoti Tamsioji tema“
#   (https://help.motorola.com/hc/3516/15/global/lt-lt/T1809054242.html). „Pixel“ skiltį vadina „Ekranas ir
#   palietimas“ (91 pamoka), todėl žingsnis ją rodo saulės ženklu, o patarimas siūlo paiešką „tams“.
# - „Samsung“: https://www.samsung.com/lt/support/mobile-devices/kaip-sumazinti-akiu-nuovargi-naudojant-samsung-galaxy-telefono-tamsos-rezima/
#   („tamsos režimas“); ekrano nustatymų viršuje – šviesaus ir tamsaus vaizdo paveikslėliai. Tikslus mygtuko
#   žodis nepatikrintas, todėl patarimas jį aprašo.
# - „iPhone“: „Apple“ „iPhone“ vadovas „Turn Dark Mode on or off“ (https://support.apple.com/guide/iphone/iphd6288a67f/ios,
#   lt – https://support.apple.com/lt-lt/guide/iphone/iphd6288a67f/ios): „Nustatymai“ › „Ekranas ir šviesumas“
#   (docs/ui-labels.md, 91 ir 108 pamokos) › viršuje „Išvaizda“ du paveikslėliai, šviesus ir tamsus; po jais
#   jungiklis automatiniam perjungimui. Lietuviški paveikslėlių ir jungiklio žodžiai nepatikrinti – tekstas
#   juos aprašo. Valdymo centre: palaikyti šviesumo slankiklį, apačioje – tamsaus režimo mygtukas.
# Pictures: piešiniai be žodžių, bendri visoms kalboms (media/shared/dark/): nustatymų sąrašas su apibrėžta
# saulės ženklo eilute ir padidinta jos vieta (dark-open-android.svg, dark-open-iphone.svg); „Android“ ekrano
# puslapis su apibrėžta mėnulio eilute ir išjungtu jungikliu (dark-on-android.svg); „iPhone“ „Ekranas ir
# šviesumas“ su dviem telefono paveikslėliais, apibrėžtas tamsusis (dark-on-iphone.svg).
id: 205-dark-mode
status: published
order: 475
group: device
reviewed: 2026-12-26
unverified: "Mygtukų žodžiai ir vietos paimti iš pagalbos puslapių pavadinimų ir ankstesnių pamokų; tikrame telefone niekas nepatikrino, o „Samsung“ – tik aprašyta"
title: Įjunkite tamsų ekraną
summary: Vakare baltas ekranas akina? Įjunkite tamsų – raidės liks aiškios, o akims bus ramiau.
minutes: 2
recipe: how-to
level: everyday
teaches: [dark-mode]
skills: {dark-mode: Įjungti tamsų telefono ekraną}
platforms: [android, iphone]
short:
  - Tamsus ekranas – šviesios raidės tamsiame fone. Vakare ir tamsoje jis neakina.
  - „Android“ telefone atidarykite programėlę **Nustatymai**, tada skiltį „Ekranas“ ir įjunkite jungiklį **Tamsioji tema**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, tada skiltį **Ekranas ir šviesumas** ir viršuje pasirinkite tamsų paveikslėlį.
  - Nuotraukos nepasikeis. Norite vėl šviesaus – grįžkite į tą pačią vietą.
steps:
  - title: Koks ekranas patogesnis tamsoje?
    kind: read
    text: |
      Vakare tamsiame kambaryje paimate telefoną, o baltas ekranas akina.
    compare:
      - text: Baltas fonas, šviesumas didžiausias
        why: Tamsoje akina dar labiau.
        good: false
      - text: Šviesumas sumažintas iki galo
        why: Raides bus sunku įskaityti.
        good: false
      - text: Tamsus fonas, šviesios raidės
        why: Tinka. Fonas neakina, o raidės lieka aiškios.
        good: true
  - title: Atidarykite ekrano nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite eilutę su saulės ženklu (1).
    image:
      src: media/shared/dark/dark-open-android.svg
      alt: '„Android“ nustatymų sąrašas, šalia padidinta jo dalis. 1 – apibrėžta eilutė su saulės ženklu.'
      marked: [saulės ženklu]
      unmarked: {Nustatymai: earlier}
    tip: Eilutė vadinasi „Pateiktis“, „Ekranas“ arba „Ekranas ir palietimas“. Nerandate? Nustatymų viršuje, paieškos laukelyje, įrašykite „tams“.
  - title: Įjunkite tamsiąją temą
    kind: do
    only: [android]
    away: true
    text: Įjunkite jungiklį **Tamsioji tema** (1). Ekranas iškart patamsės.
    image:
      src: media/shared/dark/dark-on-android.svg
      alt: '„Android“ ekrano nustatymai, šalia padidinta jų dalis. 1 – apibrėžta eilutė su mėnulio ženklu ir jungikliu.'
      marked: [Tamsioji tema]
    tip: „Samsung“ telefone ekrano nustatymų viršuje pasirinkite tamsų paveikslėlį. Greitesnis kelias – perbraukite žemyn nuo ekrano viršaus ir paspauskite tamsiosios temos plytelę. Norite tamsaus ekrano tik vakare? Paspauskite ne jungiklį, o žodžius „Tamsioji tema“ ir nustatykite laiką.
  - title: Atidarykite ekrano nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite **Ekranas ir šviesumas** (1).
    image:
      src: media/shared/dark/dark-open-iphone.svg
      alt: '„iPhone“ nustatymų sąrašas, šalia padidinta jo dalis. 1 – apibrėžta eilutė su saulės ženklu.'
      marked: [Ekranas ir šviesumas]
      unmarked: {Nustatymai: earlier}
    tip: Eilutės nematote? Paslinkite sąrašą žemyn.
  - title: Pasirinkite tamsų ekraną
    kind: do
    only: [iphone]
    away: true
    text: Viršuje paspauskite tamsų telefono paveikslėlį (1). Ekranas iškart patamsės.
    image:
      src: media/shared/dark/dark-on-iphone.svg
      alt: '„iPhone“ ekrano ir šviesumo nustatymai: du telefono paveikslėliai, šviesus ir tamsus. 1 – apibrėžtas tamsusis.'
    tip: Norite tamsaus ekrano tik vakare? Po paveikslėliais įjunkite jungiklį. Greitesnis kelias – perbraukite žemyn nuo viršutinio dešiniojo kampo, palaikykite pirštą ant šviesumo slankiklio ir paspauskite mygtuką po juo.
---
Norite vėl šviesaus ekrano? Grįžkite į tą pačią vietą ir pasirinkite šviesų. Ekrano spalvas dar galite pašiltinti. Kaip tai padaryti, rodo pamoka [„Vakare įjunkite šiltesnes ekrano spalvas“](lesson:108-warm-screen).
