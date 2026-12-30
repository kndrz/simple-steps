---
# Pamoka: grąžinti „Google“ paiešką „Chrome“ naršyklėje kompiuteryje. Ne mokinio tekstas.
# Kodėl ši pamoka: nepageidaujamos programos ir plėtiniai pakeičia adreso eilutės paiešką į nepažįstamą paieškos
#   svetainę su reklamomis. Žmonės ja naudojasi toliau, nes nežino, kur tai pakeisti. 20 pamoka moko pašalinti
#   plėtinį, ši – grąžinti paiešką. Šalia – 20 (plėtiniai), 141 (netikras virusų puslapis).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba „Numatytojo paieškos variklio nustatymas“ (https://support.google.com/chrome/answer/95426?hl=lt):
#   kompiuteryje viršuje dešinėje „Daugiau“, **Nustatymai**, **Paieškos variklis**, tada **Google**; „Jei pastebite
#   netikėtų paieškos variklio pakeitimų, gali būti, kad kompiuteryje yra kenkėjiškų programų.“
# - Tie patys žodžiai tikroje naršyklėje: „Chrome for Testing“ (Chromium 1243) su lietuviška sąsaja, puslapis
#   chrome://settings/search, atidarytas 2026-12-28: kairėje **Paieškos variklis**; kortelėje dabartinis variklis ir
#   mygtukas **Keisti**; lange „Paieškos variklis“ – variklių sąrašas su apskritimais ir mygtukai **Atšaukti** bei
#   **Nustatyti kaip numatytąjį**; tvarkomoje naršyklėje viršuje užrašas „Jūsų naršyklę tvarko jūsų organizacija“.
#   Trijų taškų meniu – naršyklės dalis, ne puslapis, todėl jo nematėme; eilutė „Nustatymai“ yra „Chrome“ eilučių
#   faile (locales/lt.pak).
# Paveikslėliai – bežodžiai piešiniai (media/shared/searchengine/), naršyklė be prekės ženklo. Šalies faktų nėra.
id: 413-search-engine
status: published
order: 682
group: internet
reviewed: 2026-12-28
title: Ieškant atsidaro keista svetainė, o ne „Google“? Grąžinkite paiešką
summary: Programa ar plėtinys gali pakeisti paiešką naršyklėje. Naršyklės „Chrome“ nustatymuose „Google“ paiešką grąžinsite per minutę.
minutes: 3
recipe: how-to
level: confident
teaches: [search-engine]
skills: {search-engine: Grąžinti „Google“ paiešką naršyklėje}
platforms: [windows, mac, chromebook]
short:
  - Naršyklės „Chrome“ viršuje dešinėje spustelėkite tris taškus, tada **Nustatymai**.
  - Kairėje pasirinkite **Paieškos variklis**, tada **Keisti**.
  - Pažymėkite „Google“ ir spustelėkite **Nustatyti kaip numatytąjį**.
  - Paieška vėl pasikeitė? Pašalinkite nepažįstamą plėtinį.
steps:
  - title: Kas pasikeitė?
    kind: read
    text: Ieškant per adreso eilutę, atsidaro nepažįstama paieškos svetainė su reklamomis. Ką darote?
    compare:
      - text: Ieškau toliau – rezultatai juk rodomi
        why: Tokia paieška rodo daugiau reklamų, o tarp rezultatų būna ir sukčių svetainių.
        good: false
      - text: Grąžinu „Google“ paiešką
        why: Tinka. Užtruks minutę, o paieška vėl bus įprasta.
        good: true
  - title: Atidarykite nustatymus
    kind: do
    away: browser
    text: Naršyklės viršuje dešinėje spustelėkite tris taškus (1). Sąraše pasirinkite **Nustatymai** (2).
    image:
      src: media/shared/searchengine/menu.svg
      alt: 'Naršyklės langas su paieškos puslapiu. 1 – viršuje dešinėje apibrėžti trys taškai. Po jais atsidariusiame sąraše 2 – apibrėžta eilutė su krumpliaračiu.'
      marked: [Nustatymai]
    tip: Nustatymai atsidarys naujame skirtuke. Į pamoką grįšite spustelėję jos skirtuką viršuje.
  - title: Raskite paieškos variklį
    kind: do
    away: browser
    text: Kairėje pasirinkite **Paieškos variklis** (1). Šalia dabartinio variklio spustelėkite **Keisti** (2).
    image:
      src: media/shared/searchengine/settings.svg
      alt: 'Nustatymų puslapis. 1 – kairiajame meniu apibrėžta eilutė su didinamuoju stiklu. 2 – dešinėje, kortelėje šalia gaublio ženklo, apibrėžtas mygtukas.'
      marked: [Paieškos variklis, Keisti]
    tip: Kairėje meniu nematyti? Viršuje kairėje spustelėkite tris brūkšnelius.
  - title: Pasirinkite „Google“
    kind: do
    away: browser
    text: Sąraše pažymėkite **Google** (1). Tada spustelėkite **Nustatyti kaip numatytąjį** (2).
    image:
      src: media/shared/searchengine/choose.svg
      alt: 'Langas su trijų eilučių sąrašu, kiekvienoje – gaublio ženklas ir apskritimas dešinėje. 1 – apibrėžtas pirmosios eilutės pažymėtas apskritimas. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Google, Nustatyti kaip numatytąjį]
    tip: Nustatymų viršuje parašyta „Jūsų naršyklę tvarko jūsų organizacija“, nors kompiuteris ne darbo? Tai gali būti kenkėjiška programa – paprašykite meistro patikrinti kompiuterį.
---
Paieška vėl pasikeitė? Dažniausiai kaltas plėtinys. Kaip jį pašalinti, rodo pamoka [„Lenda reklamos? Pašalinkite plėtinį“](lesson:20-browser-extensions).

Reikės kompiuterio su naršykle „Chrome“.
