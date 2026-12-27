---
# Kompiuterio pamoka: susikurti aplanką ir perkelti į jį failus. Ne mokinio tekstas.
# Kodėl ši pamoka: atsisiuntimai ir nuskaityti dokumentai krenta į vieną vietą; aplankas kiekvienai temai (sveikata,
# mokesčiai) padeda juos rasti. 53 pamoka (rasti atsisiųstą failą) – greta.
# Faktai (skaityta 2026-12-26, vidutinis tikrumas):
# - „Windows“: „Windows“ klavišas + E atidaro failų naršyklę; Ctrl + Shift + N – naujas aplankas (Microsoft
#   „Keyboard shortcuts in Windows“, 12445).
# - „Mac“: „Finder“; Shift + Command + N – naujas aplankas (Apple HT201236).
# - „Chromebook“: programa „Failai“; Ctrl + E – naujas aplankas (Google answer/183101).
# - Failą perkelti – nutempti ant aplanko pele. „Windows“ ir „Mac“ klaidą atšaukia Ctrl/Command + Z; „Chromebook“
#   „Failai“ perkėlimo atšaukimo nepatvirtinta, todėl mokome nutempti atgal.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/folder/).
id: 122-make-folder
status: published
order: 362
group: device
reviewed: 2026-12-26
title: Susidėkite failus į aplanką
summary: Atsisiųsti dokumentai susimaišė į vieną krūvą? Susikurkite aplanką ir sudėkite juos – kitą kartą rasite iš karto.
minutes: 3
recipe: how-to
level: everyday
teaches: [make-folder]
skills: {make-folder: Kurti aplanką ir perkelti failus}
platforms: [windows, mac, chromebook]
short:
  - Atidarykite atsisiuntimų aplanką.
  - „Windows“ – kartu paspauskite Ctrl, Shift ir N; „Mac“ – Shift, Command ir N; „Chromebook“ – Ctrl ir E.
  - Įrašykite aplanko pavadinimą ir paspauskite Enter („Mac“ – Return).
  - Pele nutempkite failą ant aplanko.
steps:
  - title: Atsisiuntimuose – šimtas failų
    kind: read
    text: |
      Tyrimų rezultatai, sąskaitos, bilietai – viskas vienoje krūvoje. Reikia rasti vakarykštį gydytojo laišką.
    compare:
      - text: Viską palikti, kaip yra
        why: Kas kartą teks ieškoti iš naujo.
        good: false
      - text: Senus failus ištrinti
        why: Gali prireikti – geriau sutvarkyti.
        good: false
      - text: Susikurti aplanką kiekvienai temai
        why: Tinka. Sveikata – vienur, sąskaitos – kitur.
        good: true
  - title: Sukurkite aplanką
    kind: do
    only: [windows]
    away: true
    text: Kartu paspauskite „Windows“ klavišą ir E, tada kairėje pasirinkite atsisiuntimus. Kartu paspauskite Ctrl, Shift ir N – atsiras naujas aplankas. Įrašykite pavadinimą, pavyzdžiui, „Sveikata“ (1), ir paspauskite Enter.
    image:
      src: media/shared/folder/folder-new-windows.svg
      alt: 'Failų langas, kairėje pažymėti atsisiuntimai. Tarp failų – naujas geltonas aplankas. 1 – apibrėžtas laukelis jo pavadinimui.'
    tip: Paspaudėte Enter per anksti, ir liko pavadinimas „Naujas aplankas“? Spustelėkite aplanką ir paspauskite F2 – galėsite jį pervadinti.
  - title: Sukurkite aplanką
    kind: do
    only: [mac]
    away: true
    text: Atidarykite „Finder“ ir kairėje pasirinkite atsisiuntimus. Kartu paspauskite Shift, Command ir N – atsiras naujas aplankas. Įrašykite pavadinimą, pavyzdžiui, „Sveikata“ (1), ir paspauskite Return.
    image:
      src: media/shared/folder/folder-new-mac.svg
      alt: 'Failų langas, kairėje pažymėti atsisiuntimai. Tarp failų – naujas geltonas aplankas. 1 – apibrėžtas laukelis jo pavadinimui.'
    tip: „Finder“ – mėlynas veidukas juostoje ekrano apačioje.
  - title: Sukurkite aplanką
    kind: do
    only: [chromebook]
    away: true
    text: Atidarykite programą „Failai“ ir kairėje pasirinkite atsisiuntimus. Kartu paspauskite Ctrl ir E – atsiras naujas aplankas. Įrašykite pavadinimą, pavyzdžiui, „Sveikata“ (1), ir paspauskite Enter.
    image:
      src: media/shared/folder/folder-new-chromebook.svg
      alt: 'Failų langas, kairėje pažymėti atsisiuntimai. Tarp failų – naujas geltonas aplankas. 1 – apibrėžtas laukelis jo pavadinimui.'
    tip: Programos nerandate? Paspauskite paieškos klavišą ir įrašykite „failai“.
  - title: Perkelkite failą
    kind: do
    away: true
    text: Užveskite pelę ant failo, nuspauskite kairįjį mygtuką ir, laikydami jį nuspaustą, nutempkite failą ant aplanko (1). Paleiskite – failas bus aplanke. Be pelės? Jutiklinį pultą nuspauskite vienu pirštu ir laikykite, o kitu pirštu tempkite.
    image:
      src: media/shared/folder/folder-drag.svg
      alt: 'Failų langas. Rodyklė rodo, kaip failas tempiamas į geltoną aplanką. 1 – apibrėžtas aplankas.'
    tip: Įmetėte ne tą failą? Atidarykite aplanką ir nutempkite jį atgal. „Windows“ kompiuteryje tą patį padarysite kartu paspaudę Ctrl ir Z („Mac“ – Command ir Z).
---
Atsisiuntimuose nėra failų? Perkelkite bet kurį kitą – arba grįžkite, kai ką nors atsisiųsite. Kaip rasti atsisiųstą failą, rodo 53 pamoka.
