---
# Naršyklės pamoka: šalia „Chrome“ trijų taškų atsiranda spalvotas atnaujinimo mygtukas – jį spustelėjus ir pasirinkus
#   „Paleisti iš naujo, kad būtų atnaujinta“, „Chrome“ užsidaro ir atsidaro su tais pačiais skirtukais. Ne mokinio tekstas.
# Kodėl ši pamoka: „Chrome“ naujinius atsisiunčia pati, bet įdiegia tik paleista iš naujo; žmonės bijo prarasti
#   skirtukus ir mygtuko nespaudžia savaitėmis, o saugumo pataisos laukia. Kartu – skirtumas nuo netikrų langų
#   puslapiuose, kurie ragina „atnaujinti naršyklę“. Kaimynės: 144 (kompiuterio naujiniai ir netikri pranešimai),
#   394 (puslapio įkėlimas iš naujo), 103 (uždaryto skirtuko grąžinimas).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ kodas (chrome/browser/ui/toolbar/app_menu_icon_controller.cc, šaka main): „Google Chrome“ sistemose
#   „Windows“, „Mac“ ir „Linux“ mygtukas šalia meniu atsitiktinai rodo vieną iš trijų užrašų:
#   IDS_APP_MENU_BUTTON_UPDATE_ALT1 „Baigti atnaujinimą“, _ALT2 „Paleisti iš naujo, kad būtų atnaujinta“,
#   _ALT3 „Pasiekiama nauja „Chrome““; labai sena „Chrome“ rodo „Atnaujinti“ (vertimai – generated_resources_lt.xtb).
# - chrome/browser/ui/toolbar/app_menu_model.cc: meniu viršuje – IDS_RELAUNCH_TO_UPDATE_ALT „Paleisti iš naujo, kad
#   būtų atnaujinta“, po juo – „Skirtukai bus atidaryti iš naujo“; chrome/browser/ui/browser_commands.cc
#   (MaybeUpdateChrome): šiose sistemose ši eilutė iškart paleidžia naršyklę iš naujo.
# - Meniu „Pagalba“ › „Apie „Google Chrome““ (google_chrome_strings_lt.xtb) tikrina naujinius; įdiegus rašoma
#   „„Chrome“ atnaujinta“, o kai naujinys laukia, rodomas mygtukas „Paleisti iš naujo“.
# - Inkognito langai po paleidimo iš naujo neatsidaro (IDS_UPDATE_RECOMMENDED_ALT tekstas).
# Paveikslėliai – piešiniai be žodžių (media/shared/chromeupdate/).
id: 500-chrome-update
status: published
order: 769
group: internet
reviewed: 2026-12-28
title: „Chrome“ viršuje dešinėje atsirado atnaujinimo mygtukas? Spustelėkite drąsiai
summary: „Chrome“ naujinius atsisiunčia pati, bet įdiegia tik paleista iš naujo. Mygtukas viršuje dešinėje tai ir padaro, o skirtukai atsidaro vėl.
minutes: 3
recipe: how-to
level: everyday
teaches: [chrome-update]
skills: {chrome-update: Atnaujinti „Chrome“ naršyklę}
platforms: [windows, mac]
short:
  - Šalia trijų taškų viršuje dešinėje atsirado mygtukas, pavyzdžiui, „Baigti atnaujinimą“? Jį rodo pati „Chrome“.
  - Spustelėkite jį, tada meniu viršuje – „Paleisti iš naujo, kad būtų atnaujinta“.
  - „Chrome“ užsidarys ir po kelių sekundžių atsidarys su tais pačiais skirtukais.
  - Puslapyje iššoka langas, raginantis atnaujinti naršyklę ir ką nors atsisiųsti? Tai apgaulė.
steps:
  - title: Mygtukas šalia trijų taškų
    kind: read
    text: Kai „Chrome“ atsisiunčia naujinį, šalia trijų taškų atsiranda mygtukas (1). Ant jo parašyta, pavyzdžiui, „Baigti atnaujinimą“ arba „Paleisti iš naujo, kad būtų atnaujinta“.
    image:
      src: media/shared/chromeupdate/seen.svg
      alt: 'Kompiuteryje – naršyklė su keliais skirtukais. 1 – viršuje dešinėje, šalia trijų taškų, apibrėžtas spalvotas mygtukas su užrašu.'
  - title: Kuriuo pasitikėti?
    kind: read
    text: 'Atnaujinti siūlo du dalykai: mygtukas šalia trijų taškų ir langas pačiame puslapyje su mygtuku „Atsisiųsti“. Kuriuo pasitikite?'
    compare:
      - text: Mygtuku šalia trijų taškų
        why: Tinka. Jį rodo pati „Chrome“, ir nieko siųstis nereikia.
        good: true
      - text: Langu puslapyje
        why: Taip sukčiai apsimeta naršykle. „Chrome“ neprašo siųstis naujinio iš svetainės.
        good: false
  - title: Paleiskite iš naujo
    kind: do
    away: browser
    text: Spustelėkite tą mygtuką (1). Meniu viršuje spustelėkite **Paleisti iš naujo, kad būtų atnaujinta** (2). „Chrome“ užsidarys ir vėl atsidarys su tais pačiais skirtukais.
    image:
      src: media/shared/chromeupdate/menu.svg
      alt: 'Kompiuteryje – naršyklė su atidarytu meniu. 1 – viršuje dešinėje apibrėžtas spalvotas mygtukas. 2 – meniu viršuje apibrėžta pirmoji eilutė.'
      marked: ['Paleisti iš naujo, kad būtų atnaujinta']
    tip: Inkognito langai iš naujo neatsidarys – pirma baikite juose darbą.
  - title: Patikrinkite patys
    kind: do
    away: browser
    text: Mygtuko nėra, bet norite patikrinti? Spustelėkite tris taškus (1), tada **Pagalba** (2) ir **Apie „Google Chrome“** (3). „Chrome“ pati ieškos naujinių.
    image:
      src: media/shared/chromeupdate/about.svg
      alt: 'Kompiuteryje – naršyklė su atidarytu meniu ir šoniniu sąrašu. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – meniu apačioje apibrėžta eilutė. 3 – šoniniame sąraše apibrėžta pirmoji eilutė.'
      marked: [Pagalba, Apie „Google Chrome“]
    tip: Parašyta, kad „Chrome“ atnaujinta? Viskas gerai. Matote mygtuką „Paleisti iš naujo“? Spustelėkite jį.
---
Svetainėje iššoka langas, raginantis atnaujinti naršyklę ar kompiuterį? Kaip atskirti tikrą naujinį, rodo [kompiuterio naujinių pamoka](lesson:144-update-computer).
