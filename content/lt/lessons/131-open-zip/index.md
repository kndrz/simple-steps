---
# Kompiuterio pamoka: atsisiųstą ZIP failą išskleisti į aplanką. Ne mokinio tekstas.
# Kodėl ši pamoka: formos, nuotraukų rinkiniai ir dokumentai dažnai ateina viename .zip; atidarius failą tiesiai iš
# ZIP, pakeitimai gali neišsisaugoti. 53 pamoka (rasti atsisiųstą failą) – greta, 122 pamoka (aplankai) – taip pat.
# Faktai (skaityta 2026-12-26):
# - „Windows“ (https://support.microsoft.com/lt-lt/help/14200): „dešiniuoju pelės mygtuku spustelėkite … aplanką,
#   pasirinkite Išskleisti viską..., tada vykdykite nurodymus.“
# - „Chromebook“ (https://support.google.com/chromebook/answer/1700055?hl=lt): „dešiniuoju klavišu spustelėkite aplanką
#   ir pasirinkite Išskleisti viską“. Dukart spustelėjus ZIP atsidaro kairėje, failus galima peržiūrėti.
# - „Mac“: dukart spustelėjus ZIP, šalia atsiranda aplankas su failais (Archive Utility; Apple „Compress and
#   uncompress files“). Žodžių nėra, todėl ir vertimo nereikia.
# - „Windows“ lango mygtuko lietuviškai nematėme, todėl jis aprašomas („patvirtinkite“).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/zip/).
id: 131-open-zip
status: published
order: 371
group: device
reviewed: 2026-12-26
title: Atidarykite ZIP failą kompiuteryje
summary: Atsisiuntėte ZIP failą? Išskleiskite jį į aplanką – tada failus galėsite atidaryti, pildyti ir išsaugoti.
minutes: 3
recipe: how-to
level: everyday
teaches: [open-zip]
skills: {open-zip: Išskleisti ZIP failą}
platforms: [windows, mac, chromebook]
short:
  - ZIP – keli failai, supakuoti į vieną.
  - „Windows“ ir „Chromebook“ kompiuteriuose dešiniuoju pelės mygtuku spustelėkite ZIP, tada pasirinkite **Išskleisti viską**.
  - „Mac“ kompiuteryje dukart spustelėkite ZIP. Šalia atsiras aplankas.
  - Failus atidarykite iš to naujo aplanko.
steps:
  - title: Gavote ZIP su formomis
    kind: read
    text: |
      Įstaiga atsiuntė ZIP su dviem formomis. Reikia jas užpildyti.
    tip: ZIP failo iš nepažįstamo siuntėjo ar iš laiško, kurio nelaukėte, neatidarykite – tokiuose failuose dažnai slepiasi virusai. Kaip atpažinti apgaulę, rodo 4 pamoka.
    compare:
      - text: Atidaryti formą tiesiai iš ZIP
        why: Atsidarys, bet pakeitimai gali neišsisaugoti.
        good: false
      - text: Pirma išskleisti, tada pildyti
        why: Tinka. Failai bus paprastame aplanke ir išsisaugos.
        good: true
  - title: Išskleiskite ZIP
    kind: do
    only: [windows]
    away: true
    text: Raskite ZIP failą (1) – geltoną aplanką su užtrauktuku. Spustelėkite jį dešiniuoju pelės mygtuku ir pasirinkite **Išskleisti viską** (2). Atsidariusiame lange paspauskite mygtuką apačioje. Naujas aplankas atsidarys pats.
    image:
      src: media/shared/zip/zip-windows.svg
      alt: 'Failų langas. 1 – apibrėžtas geltonas aplankas su užtrauktuku. 2 – iššokusiame meniu apibrėžta antroji eilutė.'
      marked: [Išskleisti viską]
    tip: Atsisiųstus failus rasite aplanke „Atsisiuntimai“ – kaip jį rasti, rodo 53 pamoka.
  - title: Išskleiskite ZIP
    kind: do
    only: [mac]
    away: true
    text: Raskite ZIP failą (1) – baltą lapą su užtrauktuku. Dukart jį spustelėkite. Šalia atsiras paprastas aplankas (2) su visais failais.
    image:
      src: media/shared/zip/zip-mac.svg
      alt: 'Failų langas. 1 – apibrėžtas baltas lapas su užtrauktuku. Rodyklė į dešinę, 2 – apibrėžtas paprastas geltonas aplankas.'
    tip: Atsisiųstus failus rasite aplanke „Downloads“ – kaip jį rasti, rodo 53 pamoka.
  - title: Išskleiskite ZIP
    kind: do
    only: [chromebook]
    away: true
    text: Programoje „Failai“ raskite ZIP failą (1). Spustelėkite jį dešiniuoju pelės mygtuku ir pasirinkite **Išskleisti viską** (2). Šalia atsiras aplankas su failais.
    image:
      src: media/shared/zip/zip-chromebook.svg
      alt: 'Failų langas. 1 – apibrėžtas geltonas aplankas su užtrauktuku. 2 – iššokusiame meniu apibrėžta viena eilutė.'
      marked: [Išskleisti viską]
    tip: Jutiklinį pultą vietoj dešiniojo mygtuko spustelėkite dviem pirštais.
  - title: Atidarykite failą iš naujo aplanko
    kind: do
    away: true
    text: Naujas aplankas dar neatidarytas? Dukart jį spustelėkite (1). Tada dukart spustelėkite failą jame. Jį galite pildyti ir išsaugoti.
    image:
      src: media/shared/zip/zip-open.svg
      alt: 'Failų langas. 1 – apibrėžtas paprastas geltonas aplankas.'
---
Paprastas aplankas atsiranda ten pat, kur ZIP, tuo pačiu pavadinimu. ZIP failo po to nebereikia – jį galite ištrinti.
