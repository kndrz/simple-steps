---
# Naršyklės pamoka: įjungus „Chrome“ kaskart atsidaro svetimas puslapis su reklamomis – nustatymuose „Paleidžiant“
#   pažymimas naujo skirtuko puslapis. Ne mokinio tekstas.
# Kodėl ši pamoka: nepageidaujamos programos ir plėtiniai pakeičia, ką „Chrome“ atidaro paleidus; žmonės kasryt tą
#   puslapį uždaro ir nežino, iš kur jis. 20 pamoka pašalina plėtinį, 413 grąžina paiešką, o ši – pradžią.
#   Kaimynės: 20 (plėtiniai), 413 (paieškos variklis), 141 (netikras virusų puslapis).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ nustatymų eilutės (chrome/app/settings_strings.grdp, shared_settings_strings.grdp, šaka main) ir jų
#   vertimai (generated_resources_lt.xtb, rasti pagal angliškų pranešimų ID): skiltis IDS_SETTINGS_ON_STARTUP
#   „Paleidžiant“; pasirinkimai „Atidaryti naujo skirtuko puslapį“, „Tęskite ten, kur baigėte“ ir „Atidarykite
#   konkretų puslapį ar puslapių rinkinį“; programos meniu „Nustatymai“.
# - Nustatymą gali valdyti plėtinys: tada „Chrome“ po juo rašo, kad jį valdo plėtinys
#   (IDS_SETTINGS_CONTROLLED_BY_EXTENSION), ir pirma reikia pašalinti tą plėtinį (20 pamoka).
# Paveikslėliai – piešiniai be žodžių (media/shared/chromestart/).
id: 499-chrome-startup
status: published
order: 768
group: internet
reviewed: 2026-12-28
title: „Chrome“ vis atidaro keistą puslapį? Pasirinkite, ką rodyti paleidus
summary: Paleidus „Chrome“, kaskart atsidaro nepažįstama svetainė su reklamomis? Tai nepageidaujamos programos darbas. Nustatymuose grąžinkite naujo skirtuko puslapį.
minutes: 3
recipe: how-to
level: confident
teaches: [chrome-startup]
skills: {chrome-startup: Pasirinkti „Chrome“ paleidimo puslapį}
platforms: [windows, mac, chromebook]
short:
  - Viršuje dešinėje spustelėkite tris taškus, tada „Nustatymai“.
  - Kairėje spustelėkite „Paleidžiant“.
  - Pažymėkite „Atidaryti naujo skirtuko puslapį“.
  - Keistas puslapis vis tiek grįžta? Patikrinkite naršyklės plėtinius.
steps:
  - title: Kaskart atsidaro keista svetainė
    kind: read
    text: Paleidžiate „Chrome“, ir kaskart atsidaro nepažįstama svetainė su reklamomis. Ką darote?
    compare:
      - text: Kaskart ją uždarau ir dirbu toliau
        why: Ji grįš rytoj. Ją atidaro nepageidaujama programa, todėl uždaryti neužtenka.
        good: false
      - text: Pakeičiu, ką „Chrome“ atidaro paleidus
        why: Tinka. Užtruks minutę, ir svetainė nebegrįš.
        good: true
  - title: Atidarykite nustatymus
    kind: do
    away: browser
    text: Naršyklės viršuje dešinėje spustelėkite tris taškus (1). Meniu spustelėkite **Nustatymai** (2).
    image:
      src: media/shared/chromestart/menu.svg
      alt: 'Kompiuteryje – naršyklė su reklamų puslapiu ir atidarytu meniu. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – meniu apačioje apibrėžta eilutė.'
      marked: [Nustatymai]
  - title: Pasirinkite naują skirtuką
    kind: do
    away: browser
    text: Kairėje spustelėkite **Paleidžiant** (1). Pažymėkite **Atidaryti naujo skirtuko puslapį** (2).
    image:
      src: media/shared/chromestart/startup.svg
      alt: 'Kompiuteryje – naršyklės nustatymai. 1 – kairiajame sąraše apibrėžta eilutė. 2 – dešinėje apibrėžtas pirmasis iš trijų apskritų pasirinkimų.'
      marked: [Paleidžiant, Atidaryti naujo skirtuko puslapį]
    tip: Norite, kad atsidarytų vakar palikti skirtukai? Pažymėkite „Tęskite ten, kur baigėte“.
    warning: Po pasirinkimais parašyta, kad nustatymą valdo plėtinys? Pirma pašalinkite tą plėtinį, kitaip svetainė grįš.
  - title: Patikrinkite
    kind: read
    text: Uždarykite „Chrome“ ir atidarykite iš naujo. Atsidaro naujas skirtukas su paieškos laukeliu (1) – viskas gerai.
    image:
      src: media/shared/chromestart/clean.svg
      alt: 'Kompiuteryje – naršyklė su nauju skirtuku: 1 – viduryje apibrėžtas paieškos laukelis, reklamų nėra.'
---
Kaip pašalinti nepažįstamą plėtinį, rodo [plėtinių pamoka](lesson:20-browser-extensions). Ieškant atsidaro keista svetainė, o ne „Google“? [Grąžinkite paiešką](lesson:413-search-engine).

Keistame puslapyje gąsdinama virusais ir liepiama skambinti? Padės [netikro virusų puslapio pamoka](lesson:141-fake-virus-page).
