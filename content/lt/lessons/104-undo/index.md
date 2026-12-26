---
# Kompiuterio pamoka: atšaukti paskutinį veiksmą klavišais „Ctrl“ ir „Z“. Ne mokinio tekstas.
# Kodėl ši pamoka: netyčia ištrynę tekstą ar perkėlę failą žmonės išsigąsta ir rašo iš naujo; vienas klavišų
# derinys grąžina paskutinį veiksmą beveik bet kurioje programoje.
# Faktai (skaityta 2026-12-26):
# - „Windows“: „Ctrl“ + Z atšaukia, „Ctrl“ + Y grąžina (Microsoft „Keyboard shortcuts in Windows“,
#   support.microsoft.com/help/12445). Failų naršyklėje „Ctrl“ + Z atšaukia ir ištrynimą, perkėlimą ar pervadinimą.
# - „Mac“: „Cmd“ + Z atšaukia, „Shift“ + „Cmd“ + Z grąžina („Apple“ „Mac keyboard shortcuts“, support.apple.com/
#   HT201236); „Finder“ atšaukia ir failo perkėlimą ar išmetimą į šiukšlinę.
# - „Chromebook“: „Ctrl“ + Z atšaukia (Google „Chromebook keyboard shortcuts“, support.google.com/chromebook/
#   answer/183101). Ar „Files“ atšaukia failo veiksmus, nepatikrinta, todėl 3 žingsnis – tik „Windows“ ir „Mac“.
# - Klavišai rašomi kaip docs/TRANSLATING.md, „Kartu paspauskite“ – kaip 31, 89 ir 94 pamokose.
# - Mokinys bando šiame puslapyje (away: none, field:).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/undo/).
id: 104-undo
status: published
order: 344
group: device
reviewed: 2026-12-26
title: Atšaukite klaidą kompiuteryje
summary: Netyčia ištrynėte tekstą ar perkėlėte failą? Du klavišai grąžins viską, kaip buvo.
minutes: 2
recipe: how-to
level: start
teaches: [undo]
uses: [type-text]
skills: {undo: Atšaukti paskutinį veiksmą}
platforms: [windows, mac, chromebook]
short:
  - Kartu paspauskite „Ctrl“ ir „Z“ – paskutinis veiksmas bus atšauktas.
  - Paspauskite dar kartą – bus atšauktas ir ankstesnis.
  - „Mac“ kompiuteryje vietoj „Ctrl“ – „Cmd“.
  - Veikia rašant tekstą, laiškuose, dokumentuose ir su failais.
steps:
  - title: Kas nutiko?
    kind: read
    text: |
      Netyčia ištrynėte pusę laiško.
    compare:
      - text: Parašyti viską iš naujo
        why: Ilgai, ir ne viską prisiminsite.
        good: false
      - text: Uždaryti langą neišsaugojus
        why: Prarasite ir tai, kas liko.
        good: false
      - text: Kartu paspausti „Ctrl“ ir „Z“
        why: Tinka. Tekstas grįš toks, koks buvo.
        good: true
  - title: Pabandykite šiame puslapyje
    kind: do
    only: [windows, chromebook]
    away: none
    field: Parašykite čia
    text: Laukelyje parašykite du žodžius ir vieną ištrinkite. Tada kartu paspauskite „Ctrl“ ir „Z“ (1). Žodis grįš (2).
    image:
      src: media/shared/undo/undo-keys-windows.svg
      alt: 'Klaviatūra ir teksto laukelis. 1 – apibrėžti du klavišai: kairėje apačioje ir su raide Z. 2 – laukelyje apibrėžtas sugrįžęs žodis.'
    tip: Neveikia? Laikykite nuspaudę „Ctrl“ ir tik tada paspauskite „Z“.
  - title: Pabandykite šiame puslapyje
    kind: do
    only: [mac]
    away: none
    field: Parašykite čia
    text: Laukelyje parašykite du žodžius ir vieną ištrinkite. Tada kartu paspauskite „Cmd“ ir „Z“ (1). Žodis grįš (2).
    image:
      src: media/shared/undo/undo-keys-mac.svg
      alt: 'Klaviatūra ir teksto laukelis. 1 – apibrėžti du klavišai: su keturlapiu ženklu šalia tarpo ir su raide Z. 2 – laukelyje apibrėžtas sugrįžęs žodis.'
    tip: Neveikia? Laikykite nuspaudę „Cmd“ ir tik tada paspauskite „Z“.
  - title: Taip pat ir su failais
    kind: read
    only: [windows, mac]
    text: Netyčia perkėlėte ar ištrynėte failą aplanke? Iškart kartu paspauskite tuos pačius klavišus. Failas grįš į vietą (1).
    image:
      src: media/shared/undo/undo-file.svg
      alt: 'Aplanko langas su failais. 1 – apibrėžtas failas, į kurį grįžta rodyklė.'
---
Atšaukėte per daug? „Windows“ kompiuteryje „Ctrl“ ir „Y“ grąžins, „Mac“ – „Cmd“, „Shift“ ir „Z“, „Chromebook“ – „Ctrl“, „Shift“ ir „Z“. Išsiųsto laiško šie klavišai nesugrąžins.
