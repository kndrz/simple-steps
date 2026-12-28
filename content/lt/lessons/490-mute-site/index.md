---
# Naršyklės pamoka: kuriame nors „Chrome“ skirtuke groja garsas – rasti jį pagal garsiakalbio ženklą ir nutildyti
#   svetainę per skirtuko meniu. Ne mokinio tekstas.
# Kodėl ši pamoka: atidaryta daug skirtukų, viename groja reklama ar vaizdo įrašas, ir žmonės tildo visą kompiuterį.
#   Kaimynės: 182 (skirtukai), 137 (kompiuterio garsas), 394 (puslapio įkėlimas iš naujo).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ lietuvių vertimų failas (chrome/app/resources/generated_resources_lt.xtb, šaka main), pranešimai
#   IDS_TAB_CXMENU_SOUND_MUTE_SITE ir IDS_TAB_CXMENU_SOUND_UNMUTE_SITE (rasti pagal angliškų pranešimų ID): vienam
#   skirtukui „Nutildyti svetainės garsą“ ir „Įjungti svetainės garsą“; „Mac“ variantas („Mute Site“) verčiamas taip pat.
# - Skirtukas, kuriame groja garsas, rodo garsiakalbio ženklą. Nutildyta svetainė tyli visuose savo skirtukuose ir
#   lieka nutildyta, kol garsas vėl įjungiamas (svetainės garso nustatymas).
# Paveikslėliai – piešiniai be žodžių (media/shared/mutesite/).
id: 490-mute-site
status: published
order: 759
group: internet
reviewed: 2026-12-28
title: Kažkur skamba garsas, bet nerandate kur? Nutildykite tą svetainę
summary: Atidaryta daug skirtukų, ir viename groja reklama? Raskite garsiakalbio ženklą ir nutildykite tik tą svetainę.
minutes: 3
recipe: how-to
level: everyday
teaches: [mute-site]
uses: [browser-tabs]
skills: {mute-site: Nutildyti vieną svetainę naršyklėje}
platforms: [windows, mac, chromebook]
short:
  - Skirtukas, iš kurio sklinda garsas, rodo garsiakalbio ženklą.
  - Dešiniuoju pelės mygtuku spustelėkite tą skirtuką ir pasirinkite „Nutildyti svetainės garsą“.
  - Vėl prireikė garso? Tame pačiame meniu pasirinkite „Įjungti svetainės garsą“.
steps:
  - title: Kur skamba
    kind: read
    text: Kai skirtuke groja vaizdo įrašas ar reklama, ant to skirtuko atsiranda garsiakalbio ženklas (1). Taip rasite, iš kur sklinda garsas.
    image:
      src: media/shared/mutesite/sound.svg
      alt: 'Kompiuteryje – naršyklė su keturiais skirtukais. 1 – ant trečiojo skirtuko apibrėžtas garsiakalbio ženklas.'
  - title: Nutildykite svetainę
    kind: do
    away: browser
    text: Pabandykite nutildyti šios pamokos skirtuką. Dešiniuoju pelės mygtuku spustelėkite jį (1). Meniu spustelėkite **Nutildyti svetainės garsą** (2).
    image:
      src: media/shared/mutesite/menu.svg
      alt: 'Kompiuteryje – naršyklė su skirtuko meniu. 1 – apibrėžtas skirtukas su garsiakalbio ženklu. 2 – meniu viduryje apibrėžta eilutė.'
      marked: [Nutildyti svetainės garsą]
    tip: Naudojatės jutikliniu pultu? Vietoj dešiniojo mygtuko paspauskite pultą dviem pirštais vienu metu.
  - title: Vėl įjunkite garsą
    kind: do
    away: browser
    text: Dar kartą dešiniuoju pelės mygtuku spustelėkite tą skirtuką (1). Meniu spustelėkite **Įjungti svetainės garsą** (2).
    image:
      src: media/shared/mutesite/unmute.svg
      alt: 'Kompiuteryje – naršyklė su skirtuko meniu. 1 – apibrėžtas skirtukas su perbrauktu garsiakalbiu. 2 – meniu viduryje apibrėžta eilutė.'
      marked: [Įjungti svetainės garsą]
    tip: Nutildyta svetainė tyli visuose savo skirtukuose ir kitą kartą, kol vėl įjungsite garsą.
---
Negirdite nieko, net ten, kur garsas įjungtas? Patikrinkite [kompiuterio garsą](lesson:137-computer-sound). Kaip atidaryti, perjungti ir uždaryti skirtukus, rodo [skirtukų pamoka](lesson:182-browser-tabs).
