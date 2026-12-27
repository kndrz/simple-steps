---
# Pirmųjų žingsnių pamoka: didesnės raidės visame telefone. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-23:
# - „Android“: „Atidarykite įrenginio Nustatymų programą. Ieškokite ir pasirinkite Šrifto dydis. … perkelkite
#   šliaužiklį į kairę arba į dešinę“; „šrifto dydžio nustatymas netaikomas kai kurioms programoms“
#   (https://support.google.com/accessibility/android/answer/11183305, skaityta hl=lt ir hl=en). Žodžiai – pačios
#   sistemos: packages/apps/Settings, values-lt/strings.xml (android.googlesource.com, main): settings_label
#   „Nustatymai“, title_font_size „Šrifto dydis“, display_settings „Ekranas“. Kelią iki šios eilutės gamintojai
#   pavadina skirtingai, todėl žingsnis moko ieškoti.
# - „iPhone“: Settings > Display & Brightness > Text Size, slankiklis; dar didesnės – Settings > Accessibility >
#   Display & Text Size > Larger Text (https://support.apple.com/102453, puslapio data 2023-08-22). Lietuviški
#   žodžiai – „iOS 26.7.1“ (applelocalization.com): „Nustatymai“, „Ekranas ir šviesumas“, „Teksto dydis“,
#   „Prieinamumas“, „Ekranas ir teksto dydis“, „Padidintas tekstas“, „Didesni prieinamumo dydžiai“.
# - „Samsung“: Nustatymai › Ekranas › Šrifto dydis ir stilius, slankiklis
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-pareguliuoti-samsung-galaxy-telefono-srifto-dydi-ir-stiliu/,
#   skaityta 2026-12-24). Paieška „Šrifto dydis“ randa ir šią eilutę: jos pavadinimas tais žodžiais prasideda.
#   Tikrame „Samsung“ ir gryname „Android“ telefone paieškos dar niekas nebandė.
# - 2026-12-24, sutrumpinta („See, Do, Your own, Test“): 5 → 3 žingsniai. Be „Try it“ (jis mokė „Ekranas“ ›
#   „Teksto dydis“, o tikrame „Android“ reikia „Šrifto dydis“), be atskiro žingsnio nustatymams atidaryti,
#   ilgas „iPhone“ priedas – 2 žingsnio tip.
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/). 1 žingsnio
# text-size-before-after.svg: ta pati žinutė mažomis ir didelėmis raidėmis (raidės – juostelės).
id: 27-bigger-text
status: published
order: 27
group: device
reviewed: 2026-12-24
title: Padidinkite raides telefone
summary: Raidės telefone per mažos? Per kelias minutes padidinkite jas nustatymuose.
minutes: 3
recipe: how-to
level: start
teaches: [text-size]
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Nustatymai** – tą su krumpliaračiu.
  - „Android“ telefone viršuje spauskite didinamąjį stiklą, parašykite **Šrifto dydis** ir paspauskite rastą eilutę.
  - „iPhone“ telefone spauskite **Ekranas ir šviesumas**, tada **Teksto dydis**.
  - Slankiklį traukite į dešinę – raidės didėja. Per didelės? Traukite jį į kairę.
explain:
  diagram: before-after
  before: [book-open]
  after: [{show: book-open, look: amber}]
  alt: Pilka atversta knyga, rodyklė ir tokia pati geltona knyga.
  lines:
    - Tai kaip ta pati knyga, išleista stambesniu šriftu.
    - Žodžiai tie patys, tik raidės didesnės.
    - Į ekraną telpa mažiau eilučių, tad slinksite šiek tiek daugiau.
steps:
  - title: Pažiūrėkite, kaip pasikeičia žinutė
    kind: read
    text: Kairėje žinutė mažomis raidėmis, dešinėje – ta pati, didesnėmis. Taip galite padaryti ir savo telefone.
    image:
      src: media/shared/basics/text-size-before-after.svg
      alt: Du telefonai su tuo pačiu pokalbiu. Kairėje žinučių raidės mažos, dešinėje tos pačios žinutės – didelėmis raidėmis. Tarp telefonų – rodyklė.
  - title: Padidinkite savo raides
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Nustatymai** – tą su krumpliaračiu. Viršuje spauskite didinamąjį stiklą (1), parašykite **Šrifto dydis** ir paspauskite rastą eilutę (2). Slankiklį patraukite į dešinę.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodžius, apibrėžta pirmoji rasta eilutė.'
      marked: [Šrifto dydis]
      unmarked: {Nustatymai: earlier}
    tip: Pradžios ekrane krumpliaračio nėra? Perbraukite nuo apačios aukštyn – atsidarys visų programėlių sąrašas. Paieškos nėra? Atidarykite eilutę **Ekranas**, šrifto dydis dažnai būna joje.
  - title: Padidinkite savo raides
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Nustatymai** – tą su krumpliaračiu. Spauskite **Ekranas ir šviesumas** (1), tada **Teksto dydis** (2). Slankiklį patraukite į dešinę.
    image:
      src: media/shared/basics/settings-text-size.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su saule. 2 – atsidariusiame puslapyje apibrėžta eilutė po dviem mažais telefonais.'
      marked: [Ekranas ir šviesumas, Teksto dydis]
      unmarked: {Nustatymai: earlier}
    tip: Slankiklis jau gale, o raidės vis dar per mažos? Nustatymuose spauskite **Prieinamumas**, **Ekranas ir teksto dydis**, **Padidintas tekstas** ir įjunkite jungiklį **Didesni prieinamumo dydžiai**. Tada tame puslapyje patraukite slankiklį į dešinę.
  - title: 'Atidarykite žinutes: ar patogu skaityti?'
    kind: do
    away: true
    text: |
      Atidarykite žinutes ir paskaitykite. Raidės per didelės? Tą patį slankiklį (1) patraukite į kairę.
    image:
      src: media/shared/basics/text-size-slider-smaller.svg
      alt: 'Du telefonai. Kairėje raidės didelės, apibrėžtas slankiklio rutuliukas (1) arti didelės raidės A. Dešinėje rutuliukas patrauktas į kairę, raidės mažesnės.'
    tip: Kelios programėlės raidžių dydį pasirenka pačios – jose jis nepasikeis. Dydį galite keisti kada panorėję.
---
Naujas dydis galioja žinutėse, nustatymuose ir daugumoje programėlių.
