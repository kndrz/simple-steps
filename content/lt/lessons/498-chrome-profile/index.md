---
# Naršyklės pamoka: du žmonės naudojasi vienu kompiuteriu – kiekvienam sukuriamas savas „Chrome“ profilis su savo
#   laiškais, slaptažodžiais ir istorija. Ne mokinio tekstas.
# Kodėl ši pamoka: šeimos kompiuteryje viena „Chrome“: atsidaro kito žmogaus paštas, išsaugoti slaptažodžiai ir
#   istorija maišosi, žmonės netyčia skaito ar ištrina svetimus laiškus. Savas profilis viską atskiria.
#   Kaimynės: 89 (privatus langas svečiui), 157 (atsijungti kituose įrenginiuose), 153 (išsaugoti slaptažodžiai).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ kodas (chrome/browser/ui/views/profiles/profile_menu_view.cc, šaka main): profilio meniu turi eilutę
#   IDS_PROFILE_MENU_ADD_PROFILE ir kitų profilių sąrašą IDS_PROFILE_MENU_PROFILES_LIST_TITLE.
# - „Google Chrome“ eilutės (chrome/app/google_chrome_strings.grd) ir vertimai (google_chrome_strings_lt.xtb, rasti
#   pagal angliškų pranešimų ID): „Pridėti „Chrome“ profilį“, „Kiti „Chrome“ profiliai“, „Tvarkyti „Chrome“
#   profilius“, „Nustatykite naują „Chrome“ profilį“, „Tinkinti „Chrome“ profilį“; „Mac“ variantai verčiami taip pat.
# - Profilių eilutės (chrome/app/profiles_strings.grdp) ir vertimai (generated_resources_lt.xtb): „Prisijungti“;
#   mygtukas be paskyros turi kelis variantus („Tęsti be paskyros“, „Neprisijungti“, „Likti atsijungus“), todėl
#   pamokoje jis neįvardijamas; vardo laukas „Pridėkite profilio pavadinimą arba etiketę“; „Atlikta“.
# Paveikslėliai – piešiniai be žodžių (media/shared/chromeprofile/).
id: 498-chrome-profile
status: published
order: 767
group: internet
reviewed: 2026-12-28
title: Kompiuteriu naudojasi du žmonės? Kiekvienam – savas „Chrome“ profilis
summary: Viena „Chrome“ naršyklė visai šeimai – bendras paštas, slaptažodžiai ir istorija. Savas profilis kiekvienam viską atskiria, ir niekas nebeskaito svetimų laiškų.
minutes: 3
recipe: how-to
level: everyday
teaches: [chrome-profile]
skills: {chrome-profile: Sukurti atskirą „Chrome“ profilį kitam žmogui}
platforms: [windows, mac]
short:
  - „Chrome“ naršyklės viršuje dešinėje spustelėkite savo profilio paveikslėlį, tada **Pridėti „Chrome“ profilį**.
  - Kitas žmogus prisijungia prie savo „Google“ paskyros arba tęsia be jos.
  - Įrašykite vardą, pasirinkite spalvą ir spustelėkite **Atlikta**.
  - Atsidaro atskiras langas – jame tik to žmogaus laiškai, slaptažodžiai ir istorija.
steps:
  - title: Pridėkite profilį
    kind: do
    away: browser
    text: Viršuje dešinėje spustelėkite savo profilio paveikslėlį (1). Meniu apačioje spustelėkite **Pridėti „Chrome“ profilį** (2).
    image:
      src: media/shared/chromeprofile/menu.svg
      alt: 'Kompiuteryje – naršyklė su atidarytu profilio meniu. 1 – viršuje dešinėje apibrėžtas apvalus profilio paveikslėlis. 2 – meniu apačioje apibrėžta eilutė su pliuso ženklu.'
      marked: [Pridėti „Chrome“ profilį]
    tip: Vietoj paveikslėlio matote raidę ar žmogaus siluetą? Spustelėkite ten.
  - title: Prisijunkite
    kind: do
    away: true
    text: Atsidarys naujas langas. Tegul kitas žmogus spusteli **Prisijungti** (1) ir prisijungia prie savo „Google“ paskyros. Žmogus paskyros neturi? Spustelėkite mygtuką šalia (2).
    image:
      src: media/shared/chromeprofile/signin.svg
      alt: 'Kompiuteryje – naujo profilio langas. 1 – apačioje dešinėje apibrėžtas mėlynas mygtukas. 2 – šalia jo apibrėžtas baltas mygtukas.'
      marked: [Prisijungti]
  - title: Įrašykite vardą
    kind: do
    away: true
    text: Įrašykite profilio pavadinimą (1), pavyzdžiui, to žmogaus vardą. Pasirinkite spalvą (2) ir spustelėkite **Atlikta** (3).
    image:
      src: media/shared/chromeprofile/name.svg
      alt: 'Kompiuteryje – profilio tinkinimo langas. 1 – apibrėžtas pavadinimo laukelis. 2 – apibrėžta spalvotų apskritimų eilė. 3 – apačioje dešinėje apibrėžtas mygtukas.'
      marked: [Atlikta]
    tip: Spalva padeda iš karto matyti, kieno langas atidarytas.
  - title: Perjunkite profilius
    kind: do
    away: true
    text: Atsidarė naujas langas – tai to žmogaus „Chrome“. Norėdami grįžti į savo profilį, spustelėkite profilio paveikslėlį (1). Skiltyje **Kiti „Chrome“ profiliai** spustelėkite savo vardą (2).
    image:
      src: media/shared/chromeprofile/switch.svg
      alt: 'Kompiuteryje – kitos spalvos naršyklė su profilio meniu. 1 – viršuje dešinėje apibrėžtas profilio paveikslėlis. 2 – meniu apačioje apibrėžta eilutė su kitu profiliu.'
      marked: [Kiti „Chrome“ profiliai]
---
Svečiui kompiuterio reikia tik vieną kartą? Profilio nekurkite – užtenka [inkognito lango](lesson:89-private-window).

Profilio nebereikia? Jį ištrinsite tame pačiame meniu pasirinkę **Tvarkyti „Chrome“ profilius**.
