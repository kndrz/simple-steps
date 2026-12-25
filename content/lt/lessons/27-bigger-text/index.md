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
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/).
id: 27-bigger-text
status: published
order: 27
group: device
reviewed: 2026-12-23
title: Padidinkite raides telefone
summary: Raidės telefone per mažos? Per kelias minutes padidinkite jas nustatymuose. Pirmiausia pasipraktikuokite nustatymų kopijoje.
minutes: 3
recipe: how-to
practiceFirst: true
level: start
teaches: [text-size]
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Nustatymai** – tą, su krumpliaračiu.
  - „Android“ telefone paspauskite didinamąjį stiklą, parašykite **Šrifto dydis** ir atidarykite tą eilutę.
  - „iPhone“ telefone paspauskite **Ekranas ir šviesumas**, tada **Teksto dydis**.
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
  - title: Pasipraktikuokite telefono nustatymų kopijoje
    kind: do
    text: |
      Išbandykite iš karto, telefono nustatymų kopijoje.

      Toliau – kiti žingsniai jūsų telefone.
  - title: Atidarykite nustatymus
    kind: do
    away: true
    text: |
      Dabar tikrai. Telefono pradžios ekrane paspauskite krumpliaratį – **Nustatymai**. Nėra pirmame ekrane? Perbraukite į kitą ekraną.
    image:
      src: media/shared/basics/home-settings.svg
      alt: Telefono pradžios ekranas su programėlių piktogramomis. Apibrėžta piktograma su krumpliaračiu.
      marked: [Nustatymai]
    tip: Galite ieškoti ir visų programėlių sąraše.
  - title: Suraskite šrifto dydį
    kind: do
    only: [android]
    away: true
    text: |
      Kiekvienas gamintojas eilutes pavadina savaip, todėl ieškokite. Nustatymų viršuje paspauskite didinamąjį stiklą (1). Parašykite **Šrifto dydis** ir paspauskite eilutę su šiais žodžiais (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodžius, apibrėžta pirmoji rasta eilutė.'
      marked: [Šrifto dydis]
    tip: Paieškos nėra? Ieškokite eilutės **Ekranas** – šrifto dydis dažnai būna joje.
  - title: Atidarykite teksto dydį
    kind: do
    only: [iphone]
    away: true
    text: |
      Nustatymuose paspauskite **Ekranas ir šviesumas** (1), tada **Teksto dydis** (2).
    image:
      src: media/shared/basics/settings-text-size.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su saule. 2 – atsivėrusiame puslapyje apibrėžta eilutė po dviem mažais telefonais.'
      marked: [Ekranas ir šviesumas, Teksto dydis]
  - title: Patraukite slankiklį
    kind: do
    away: true
    text: |
      Uždėkite pirštą ant slankiklio rutuliuko (1) ir traukite į dešinę. Raidės ekrane didėja iš karto.

      Per didelės? Traukite rutuliuką į kairę. Dydį galite keisti kada panorėję.
    image:
      src: media/shared/basics/text-size-slider.svg
      alt: 'Du telefonai. Kairėje raidės mažos, apibrėžtas slankiklio rutuliukas (1) tarp mažos ir didelės raidės A. Dešinėje rutuliukas nutemptas į dešinę, raidės didelės.'
    tip: |
      „iPhone“ slankiklis jau gale, o raidės vis dar per mažos? Nustatymuose paspauskite **Prieinamumas**, **Ekranas ir teksto dydis**, **Padidintas tekstas** ir įjunkite jungiklį **Didesni prieinamumo dydžiai**. Tada tame puslapyje patraukite slankiklį į dešinę.

      Kelios programėlės raidžių dydį pasirenka pačios – jose jis nepasikeis.
---
Naujas dydis galioja žinutėse, nustatymuose ir daugumoje programėlių.
