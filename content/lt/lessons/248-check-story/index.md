---
# Saugumo pamoka: gąsdinanti ar piktinanti žinia pokalbyje – per minutę patikrinti paieškoje, tik tada persiųsti. Ne mokinio tekstas.
# Kodėl ši pamoka: gandai ir melas plinta pokalbiuose, nes skubina („Persiųskite visiems!“). Patikrinti užtenka kelių
#   žodžių paieškoje: ar apie tai rašo naujienų svetainės, kurias žmogus žino, ir kokia data. Kaimynės: 22 (paieška,
#   iš jos piešiniai media/shared/search/), 165 (kur veda nuoroda), 175 (ar nuotrauka tikra).
# Tonas: ramiai, be politikos ir be konkrečių naujienų svetainių pavadinimų – „svetainės, kurias žinote“.
# Pavyzdžio žinia sugalvota („bankai blokuos korteles“), tokių gandų būna nuolat.
id: 248-check-story
status: published
order: 517
group: safe
reviewed: 2026-12-27
title: Gąsdinanti žinia pokalbyje? Patikrinkite prieš persiųsdami
summary: Gavote žinią, nuo kurios suima baimė ar pyktis? Per minutę patikrinkite ją paieškoje ir tik tada spręskite, ar siųsti kitiems.
minutes: 4
recipe: stay-safe
level: everyday
teaches: [check-story]
uses: [web-search, copy-paste]
skills: {check-story: Patikrinti žinią prieš ją persiunčiant}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Nukopijuokite 3–4 svarbiausius žinios žodžius.
  - Žemiau paspauskite **Atidaryti google.com** ir įklijuokite juos į paiešką.
  - Ieškokite tos pačios žinios dviejose naujienų svetainėse, kurias žinote. Pažiūrėkite datą.
  - Neradote? Nepersiųskite.
open: https://www.google.com
steps:
  - title: Kurią žinią galima persiųsti nepatikrinus?
    kind: read
    text: Štai trys žinutės iš pokalbių. Žinutes, kurios gąsdina ar žada stebuklus, pirmiausia patikrinkite.
    compare:
      - text: SKUBIAI! Nuo pirmadienio bankai blokuos visas korteles. Persiųskite visiems!
        why: Skubina, gąsdina ir nepasako, kas tai pranešė. Pirmiausia patikrinkite.
        good: false
      - text: Šeštadienį trečią susitinkame pas tetą, atsineškite salotų.
        why: Ši tinka. Paprasta žinia iš savo žmogaus, tikrinti nėra ko.
        good: true
      - text: Gydytojai slepia, kad šita arbata išgydo diabetą!
        why: Stebuklingas pažadas – dažnas melo ženklas. Pirmiausia patikrinkite.
        good: false
  - title: Ieškokite pagal kelis žodžius
    kind: do
    only: [android, iphone]
    open: {url: https://www.google.com, name: Google}
    text: |
      Patikrinkite pirmąją žinutę. Nukopijuokite žodžius ir atidarykite „Google“.
    prompt: bankai blokuos korteles nuo pirmadienio
    there: Ten įklijuokite žodžius (1) ir paspauskite paieškos klavišą (2).
    image:
      src: media/shared/search/search-phone.svg
      alt: 'Telefonas su paieškos puslapiu. 1 – apibrėžtas laukelis puslapio viduryje su įklijuotais žodžiais. Dešinėje padidinta klaviatūros apačia: 2 – apibrėžtas klavišas su didinamuoju stiklu.'
    tip: 'Norėdami įklijuoti, palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**.'
  - title: Ieškokite pagal kelis žodžius
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://www.google.com, name: Google}
    text: |
      Patikrinkite pirmąją žinutę. Nukopijuokite žodžius ir atidarykite „Google“.
    prompt: bankai blokuos korteles nuo pirmadienio
    there: Ten įklijuokite žodžius (1) ir paspauskite Enter (2).
    image:
      src: media/shared/search/search-computer.svg
      alt: 'Kompiuterio naršyklė ir klaviatūra. 1 – apibrėžtas laukelis puslapio viduryje su įklijuotais žodžiais, 2 – apibrėžtas klavišas Enter.'
    tip: 'Norėdami įklijuoti, spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V.'
  - title: Ką rodo paieška?
    kind: read
    text: Pažiūrėkite, kas apie tai rašo ir kada. Štai ką galite rasti.
    compare:
      - text: Apie tai šiandien rašo dvi naujienų svetainės, kurias žinote
        why: Tada žinia greičiausiai tikra. Vis tiek perskaitykite visą straipsnį.
        good: true
      - text: Randate tik tą patį tekstą kitų žmonių įrašuose
        why: Taip plinta gandai. Kiti irgi tik persiuntė, nepatikrinę.
        good: false
      - text: Randate straipsnį, bet jis parašytas prieš penkerius metus
        why: Sena žinia, ne apie šiandieną. Nepersiųskite.
        good: false
---
Niekur neradote? Nepersiųskite. Jei žinią atsiuntė artimas žmogus, galite ramiai jam parašyti, ką radote, – gal ir jis jos nebesiųs toliau.

Rezultatų viršuje gali būti DI atsakymas. Jis patogus, bet irgi gali būti klaidingas, todėl pažiūrėkite ir pačias svetaines.

Žinioje yra nuoroda? Kaip pažiūrėti, kur ji veda, rodo pamoka [„Pažiūrėkite, kur veda nuoroda, prieš paspausdami“](lesson:165-check-link). Žinioje – nuotrauka? Kaip patikrinti, ar ji tikra, rodo pamoka [„Ar ši nuotrauka tikra? Raskite, kur ji dar yra“](lesson:175-real-picture).
