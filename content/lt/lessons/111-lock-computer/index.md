---
# Kompiuterio pamoka: užrakinti kompiuterį, kai trumpam atsitraukiate. Ne mokinio tekstas.
# Kodėl ši pamoka: darbe ar bibliotekoje paliktas atidarytas kompiuteris rodo jūsų laiškus kiekvienam praeiviui;
# du ar trys klavišai jį užrakina, o darbas lieka atidarytas.
# Faktai (skaityta 2026-12-26):
# - „Windows“: „Windows“ klavišas + L (Microsoft „Keyboard shortcuts in Windows“, support.microsoft.com/help/12445).
# - „Mac“: „Control“ + „Command“ + Q („Apple“ „Mac keyboard shortcuts“, support.apple.com/HT201236).
# - „Chromebook“: paieškos (arba paleidimo) klavišas + L (Google „Chromebook keyboard shortcuts“, answer/183101).
# - Atrakinama įprastu slaptažodžiu ar PIN kodu; atidarytos programos ir langai lieka.
# - Klavišai rašomi kaip docs/TRANSLATING.md („Kartu paspauskite“), kaip 94 ir 104 pamokose.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/lockpc/).
id: 111-lock-computer
status: published
order: 351
group: safe
reviewed: 2026-12-26
sensitive: true
title: Užrakinkite kompiuterį, kai nuo jo pasitraukiate
summary: Darbe ar bibliotekoje pakylate nuo kompiuterio? Užrakinkite jį – svetimi nematys jūsų laiškų.
minutes: 2
recipe: how-to
level: everyday
teaches: [lock-computer]
skills: {lock-computer: Užrakinti kompiuterį}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuteryje, laikydami nuspaustą „Windows“ klavišą, paspauskite L.
  - „Mac“ kompiuteryje, laikydami nuspaustus Control ir Cmd, paspauskite Q.
  - „Chromebook“ kompiuteryje, laikydami nuspaustą paieškos klavišą, paspauskite L.
  - Grįžę įrašykite savo slaptažodį ar PIN kodą – viskas bus taip, kaip palikote.
steps:
  - title: Pasitraukiate penkioms minutėms?
    kind: read
    text: |
      Bibliotekoje einate kavos, o ekrane – jūsų el. paštas.
    compare:
      - text: Palikti kaip yra
        why: Bet kas praeidamas matys jūsų laiškus.
        good: false
      - text: Išjungti kompiuterį
        why: Ilgai, o atidaryti langai užsidarys.
        good: false
      - text: Užrakinti kompiuterį
        why: Tinka. Niekas nieko nematys, o grįžę tęsite ten, kur sustojote.
        good: true
  - title: Užrakinkite ir atrakinkite
    kind: do
    only: [windows]
    away: none
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite L (1). Ekranas užsirakins. Įrašykite savo slaptažodį ar PIN kodą (2) – grįšite į šią pamoką.
    image:
      src: media/shared/lockpc/lock-windows.svg
      alt: 'Klaviatūra ir užrakintas ekranas. 1 – apibrėžti du klavišai: su keturių kvadratėlių ženklu ir su raide L. 2 – užrakintame ekrane apibrėžtas slaptažodžio laukelis.'
    tip: Neveikia? Neatleiskite „Windows“ klavišo, kol nepaspausite L.
  - title: Užrakinkite ir atrakinkite
    kind: do
    only: [mac]
    away: none
    text: Laikydami nuspaustus Control ir Cmd, paspauskite Q (1). Ekranas užsirakins. Įrašykite savo slaptažodį (2) – grįšite į šią pamoką.
    image:
      src: media/shared/lockpc/lock-mac.svg
      alt: 'Klaviatūra ir užrakintas ekranas. 1 – apibrėžti trys klavišai: du apačioje kairėje ir su raide Q. 2 – užrakintame ekrane apibrėžtas slaptažodžio laukelis.'
    tip: Neveikia? Neatleiskite Control ir Cmd, kol nepaspausite Q.
  - title: Užrakinkite ir atrakinkite
    kind: do
    only: [chromebook]
    away: none
    text: Laikydami nuspaustą paieškos klavišą, paspauskite L (1). Ekranas užsirakins. Įrašykite savo slaptažodį ar PIN kodą (2) – grįšite į šią pamoką.
    image:
      src: media/shared/lockpc/lock-chromebook.svg
      alt: 'Klaviatūra ir užrakintas ekranas. 1 – apibrėžti du klavišai: paieškos klavišas kairėje ir su raide L. 2 – užrakintame ekrane apibrėžtas slaptažodžio laukelis.'
    tip: Paieškos klavišas – ten, kur kitose klaviatūrose didžiųjų raidžių klavišas.
---
Kompiuteris įsijungia be slaptažodžio? Tada užraktas nieko nesaugo – nustatymuose įjunkite prisijungimo slaptažodį ar PIN kodą. Kaip jį įjungti, rodo 112 pamoka, o kokį slaptažodį sugalvoti – 3 pamoka.

Telefoną užrakina šoninis mygtukas, o PIN kodą jam nustatysite 49 pamokoje.
