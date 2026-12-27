---
# Pirmųjų žingsnių pamoka: telefono sistemos naujinys įdiegiamas per „Nustatymus“. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Atidarykite įrenginio Nustatymų programą. Palieskite Sistema … Programinės įrangos naujiniai.
#   Vadovaukitės ekrane pateiktomis instrukcijomis“ (https://support.google.com/android/answer/7680439?hl=lt,
#   skaityta 2026-12-24). Gamintojai kelią keičia („Samsung“ – kitaip), todėl tip moko ieškoti „Nustatymų“ paieškoje.
#   Paskutinio mygtuko žodžiai skiriasi pagal gamintoją: tekstas jo neparyškina, piešinys jį apibrėžia.
# - „iPhone“ („iOS 26“): „Open Settings. Tap General. Tap Software Update… tap Download and Install“, prieš tai –
#   prijungti kroviklį ir „Wi-Fi“ (https://support.apple.com/en-ie/118575). Lietuviški žodžiai – „iOS 26.7.1“
#   (applelocalization.com): „Nustatymai“, „Bendrieji“ (kaip 33 pamokoje), „Programinės įrangos atnaujinimas“
#   (GeneralSettingsUI, SOFTWARE_UPDATE). Diegimo mygtukas „iOS 26“ vadinasi „Update Now“, „Download and Install“
#   ar kitaip pagal būseną, todėl tekstas jo neparyškina.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/update/*.svg).
id: 48-update-phone
status: published
order: 130
group: device
reviewed: 2026-12-24
title: Atnaujinkite telefoną
summary: Naujiniai užtaiso spragas, pro kurias lenda sukčiai. Raskite naujinį telefono nustatymuose ir jį įdiekite.
minutes: 4
recipe: how-to
level: everyday
teaches: [update-phone]
skills: {update-phone: Atnaujinti telefono sistemą}
uses: [connect-wifi]
platforms: [android, iphone]
short:
  - Naujiniai taiso klaidas ir užtaiso spragas, pro kurias lenda sukčiai.
  - Prijunkite kroviklį ir prisijunkite prie „Wi-Fi“.
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Sistema**, tada **Programinės įrangos naujiniai**. Tokios eilutės nėra? Nustatymų paieškoje parašykite „naujin“.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji**, tada **Programinės įrangos atnaujinimas**.
  - Yra naujinys? Spauskite mygtuką, kuris jį atsisiunčia ir įdiegia. Jei telefonas paprašys kodo, įrašykite jį; jei parodys dar vieną mygtuką, paspauskite ir jį. Tai gali užtrukti iki valandos.
steps:
  - title: Kam to reikia
    kind: read
    text: Naujinys („iPhone“ jį vadina atnaujinimu) pataiso klaidas ir užtaiso spragas, pro kurias gali įlįsti sukčiai. Čia sužinosite, kur patikrinti, ar naujinys yra.
    image:
      src: media/shared/update/update-idea.svg
      alt: 'Telefonas su apskritos rodyklės ženklu ekrane. Šalia – skydas su varnele.'
  - title: Raskite naujinius
    kind: do
    only: [android]
    away: true
    text: |
      Prijunkite kroviklį ir prisijunkite prie „Wi-Fi“. Atidarykite programėlę **Nustatymai**. Spauskite **Sistema** (1), tada **Programinės įrangos naujiniai** (2). Nerandate eilutės **Sistema**? Viršuje paspauskite didinamąjį stiklą ir parašykite „naujin“.
    image:
      src: media/shared/update/update-path-android.svg
      alt: 'Du „Android“ telefonai su nustatymų sąrašu. 1 – apibrėžta eilutė sąrašo apačioje. 2 – kitame puslapyje apibrėžta pirmoji eilutė su apskritos rodyklės ženklu.'
      marked: [Sistema, Programinės įrangos naujiniai]
      unmarked: {Nustatymai: earlier}
    tip: Paieškoje užtenka žodžio pradžios. Spauskite pirmą eilutę, kuri atsiras. Atsidarė dar vienas sąrašas? Spauskite **Sistemos naujinys**.
  - title: Raskite naujinius
    kind: do
    only: [iphone]
    away: true
    text: |
      Prijunkite kroviklį ir prisijunkite prie „Wi-Fi“. Atidarykite programėlę **Nustatymai**. Spauskite **Bendrieji** (1), tada **Programinės įrangos atnaujinimas** (2).
    image:
      src: media/shared/update/update-path-iphone.svg
      alt: 'Du „iPhone“ telefonai su nustatymų sąrašu. 1 – apibrėžta eilutė su krumpliaračiu sąrašo viduryje. 2 – kitame puslapyje apibrėžta antroji eilutė su apskritos rodyklės ženklu.'
      marked: [Bendrieji, Programinės įrangos atnaujinimas]
      unmarked: {Nustatymai: earlier}
    tip: Nerandate? Nustatymuose paspauskite paiešką (ekrano apačioje, senesniame „iPhone“ – viršuje), parašykite „atnaujin“ ir spauskite eilutę, kuri atsiras.
  - title: Įdiekite naujinį, jei jis yra
    kind: do
    away: true
    text: |
      Diegimas gali užtrukti iki valandos, tad pradėkite, kai turite laiko. Spauskite mygtuką, kuris atsisiunčia ir įdiegia naujinį (1). Prašo telefono kodo? Įrašykite. Kai telefonas įsijungs, atidarykite naršyklę ir spauskite **Toliau**.
    image:
      src: media/shared/update/update-install.svg
      alt: 'Telefone – naujinio puslapis su apskritos rodyklės ženklu ir aprašymu. Apačioje – tamsus mygtukas. Dešinėje jis padidintas ir apibrėžtas (1).'
      marked: [mygtuką]
    tip: Telefone parašyta, kad naujausia versija jau įdiegta? Viskas gerai, spauskite **Toliau**. Įsijungęs telefonas prašo SIM PIN? Tai SIM kortelės kodas, ne telefono. Tris kartus suklydus, kortelė užsiblokuoja.
    warning: Kol diegiama, telefono neišjunkite ir neatjunkite kroviklio.
---
Telefonas dažnai pats pasiūlo naujinį. Sutikite – geriausia vakare, prie kroviklio.
