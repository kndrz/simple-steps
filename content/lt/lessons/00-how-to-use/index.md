---
id: 00-how-to-use
status: published
order: 0
reviewed: 2026-12-20
group: internet
title: Kaip veikia ši svetainė
summary: Kaip grįžti į pamoką iš kitos svetainės ir kur rasti pagalbą įstrigus.
minutes: 3
recipe: app-tour
level: start
teaches: [this-website]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Mygtukas **Atidaryti …** atveria svetainę naujame skirtuke, o pamoka lieka atverta.
  - Norėdami grįžti, paspauskite skirtukų mygtuką, tada šios pamokos skirtuką.
  - Įstrigote? Viršuje paspauskite **Įstrigote?** Ten – paaiškinimas, paruoštas klausimas DI ir kaip paprašyti žmogaus.
  - Svetainė prisimena, kur sustojote. Paskyros nereikia.
explain:
  image: media/shared/explain/stepping-stones.svg
  alt: Žmogus stovi ant akmens upelyje. Du akmenys už jo pažymėti žaliomis varnelėmis. Akmuo po žmogumi – geltonas. Priekyje – dar vienas akmuo ir kitas krantas.
  lines:
    - Pamoka – tarsi akmenų takas per upelį.
    - Po vieną akmenį. Pirmyn – kai būsite pasiruošę, atgal – bet kada.
    - Niekas nematuoja laiko ir niekas nelaukia už nugaros.
    - Išeisite pusiaukelėje – grįžę rasite savo akmenį pažymėtą.
steps:
  - title: Pereikite tarp pamokos ir svetainės
    kind: do
    only: [android]
    comeBack: true
    open: https://lt.wikipedia.org
    text: |
      Mygtukas **Atidaryti lt.wikipedia.org** atveria svetainę naujame skirtuke, o ši pamoka lieka atverta.

      Norėdami grįžti, paspauskite kvadratėlį su skaičiumi (1), tada šios pamokos skirtuką (2). Į svetainę pereisite paspaudę jos skirtuką (3).

      Pabandykite: paspauskite mygtuką ir grįžkite čia.
    image:
      src: media/shared/how-to-use/new-tab-android.svg
      alt: 'Trys „Android“ telefonai. 1: apibrėžtas kvadratėlis su skirtukų skaičiumi. 2 ir 3: atverti skirtukai, apibrėžti pamokos ir svetainės. 4: programėlių sąrašas.'
    tip: |
      Tokį mygtuką rasite daugelyje pamokų. Skirtukais grįšite, kad ir kiek puslapių svetainėje atvertumėte. Naršyklėje „Samsung Internet“ skirtukų mygtukas – apačioje.

      Atsivėrė programėlė, ne naršyklė? Perbraukite nuo apatinio ekrano krašto į viršų, palaikykite ir paspauskite naršyklę (4). Ekrano apačioje trys mygtukai? Programėlių sąrašą atveria tas, kuris su kvadratu arba trimis brūkšniais.
  - title: Pereikite tarp pamokos ir svetainės
    kind: do
    only: [iphone]
    comeBack: true
    open: https://lt.wikipedia.org
    text: |
      **Atidaryti lt.wikipedia.org** atveria svetainę naujame skirtuke.

      Grįžti čia: paspauskite **⋯** apačioje dešinėje (1), **Visi skirtukai** (2) ir šios pamokos skirtuką (3). Į svetainę – jos skirtuką (4).

      Pabandykite: paspauskite mygtuką ir grįžkite čia.
    image:
      src: media/shared/how-to-use/new-tab-iphone.svg
      alt: 'Trys „iPhone“ telefonai. 1: apibrėžtas ⋯ apačioje, virš jo meniu. 2: eilutė su dviem kvadratėliais. 3 ir 4: atverti skirtukai, apibrėžti pamokos ir svetainės. 5: programėlių sąrašas.'
      marked: [⋯, Visi skirtukai]
    tip: |
      Tokį mygtuką rasite daugelyje pamokų. Telefoną laikote gulsčiai? Skirtukai yra eilutėje viršuje: paspauskite reikiamą.

      Atsivėrė programėlė, ne „Safari“? Perbraukite nuo apatinio ekrano krašto į viršų, palaikykite ir paspauskite „Safari“ (5). Po ekranu apvalus mygtukas? Paspauskite jį du kartus – atsivers programėlių sąrašas.
    # „Chrome“, „Firefox“ ir „Edge“ „iPhone“ telefone (src/lib/open-link.ts › BROWSER_WAYS): skirtukų mygtukas,
    # kvadratėlis su skaičiumi, yra apačioje.
    browsers:
      iphoneOther:
        text: |
          Mygtukas **Atidaryti lt.wikipedia.org** atveria svetainę naujame skirtuke, o ši pamoka lieka atverta.

          Norėdami grįžti, paspauskite kvadratėlį su skaičiumi apačioje (1), tada šios pamokos skirtuką (2). Į svetainę pereisite paspaudę jos skirtuką (3).

          Pabandykite: paspauskite mygtuką ir grįžkite čia.
        image:
          src: media/shared/how-to-use/new-tab-iphone-other.svg
          alt: 'Trys „iPhone“ telefonai. 1: apibrėžtas kvadratėlis su skaičiumi apatinėje juostoje. 2 ir 3: atverti skirtukai, apibrėžti pamokos ir svetainės. 4: programėlių sąrašas.'
        tip: |
          Tokį mygtuką rasite daugelyje pamokų. Telefoną laikote gulsčiai? Kvadratėlis su skaičiumi yra juostoje viršuje.

          Atsivėrė programėlė, ne naršyklė? Perbraukite nuo apatinio ekrano krašto į viršų, palaikykite ir paspauskite savo naršyklę (4). Po ekranu apvalus mygtukas? Paspauskite jį du kartus – atsivers programėlių sąrašas.
  - title: Pereikite tarp pamokos ir svetainės
    kind: do
    only: [windows, mac, chromebook]
    comeBack: true
    open: https://lt.wikipedia.org
    text: |
      Mygtukas **Atidaryti lt.wikipedia.org** atveria svetainę naujame skirtuke, šalia šios pamokos skirtuko viršuje.

      Norėdami grįžti, paspauskite šios pamokos skirtuką (1). Į svetainę pereisite paspaudę jos skirtuką (2).

      Pabandykite: paspauskite mygtuką ir grįžkite čia.
    image:
      src: media/shared/how-to-use/new-tab-computer.svg
      alt: 'Du naršyklės langai. 1: svetainė naujame skirtuke, apibrėžtas pamokos skirtukas šalia jo. Rodyklė veda į antrą langą: vėl matoma pamoka. 2: apibrėžtas svetainės skirtukas šalia jos.'
    tip: Tokį mygtuką rasite daugelyje pamokų. Užduotį darote kitoje programoje, ne naršyklėje? Paspauskite naršyklės ženkliuką ekrano apačioje („Mac“ kompiuteryje – juostoje „Dock“).
  - title: Įstrigote? Paspauskite „Įstrigote?“
    kind: read
    text: |
      Ekrano viršuje visada yra mygtukas **Įstrigote?**

      Ten rasite šio žingsnio paaiškinimą, paruoštą klausimą DI ir kaip nusiųsti žingsnį žmogui. Pabandykite: paspauskite jį dabar.
    image:
      src: media/lt/00-how-to-use/4.webp
      alt: Pamokos ekrano nuotrauka. Rodyklė rodo į mygtuką „Įstrigote?“ ekrano viršuje, dešinėje.
---
Ši pamoka trumpa. Visos kitos pamokos veikia taip pat.
