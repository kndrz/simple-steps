---
# Kasdienė pamoka: kur rasti atsisiųstą failą kompiuteryje ir telefone. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „iPhone“: „Safari“ atsisiuntimai – programėlėje „Files“ › „Browse“ › „iCloud Drive“ › „Downloads“
#   (https://support.apple.com/102440). Be „iCloud“ – „On My iPhone“ (tip).
# - „Android“: „Files by Google“ › „Categories“ › „Downloads“ (https://support.google.com/files/answer/9765314,
#   androidauthority.com); „Samsung“: „My Files“ › „Categories“ › „Downloads“ (samsung.com/ie/support).
# - „Windows“: „Failų naršyklė“ (geltonas aplankas užduočių juostoje, Windows + E) › kairėje „Atsisiuntimai“.
# - „Mac“: „Finder“ (veidas doko kairėje) › šoninėje juostoje „Downloads“. „Chromebook“: paleidimo priemonė › „Files“ ›
#   „My files“ › „Downloads“.
# - Lietuviški „Apple“, „Google“ ir „Samsung“ žodžiai („Failai“, „Naršyti“, „Kategorijos“, „Atsisiuntimai“, „Mano failai“)
#   paimti ne nuo tikro ekrano: todėl unverified.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/files/*.svg).
id: 53-find-download
status: published
unverified: lietuviški „Apple“, „Google“ ir „Samsung“ programėlių žodžiai paimti ne nuo tikro ekrano
order: 278
group: device
reviewed: 2026-12-25
title: Raskite atsisiųstą failą
summary: Atsisiuntėte sąskaitą ar prašymą, o dabar jo nerandate? Visi atsisiųsti failai guli viename aplanke. Parodysime kur.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-download]
skills: {find-download: Rasti atsisiųstą failą}
platforms: [windows, mac, chromebook, android, iphone]
short:
  - Atsisiųsti failai patenka į aplanką „Atsisiuntimai“.
  - Kompiuteryje atverkite failų langą ir kairėje spustelėkite **Atsisiuntimai**.
  - Telefone atverkite programėlę **Failai** („Samsung“ telefone – **Mano failai**) ir raskite **Atsisiuntimai**.
  - Naujausi failai dažniausiai būna viršuje.
steps:
  - title: Kur dingsta failas
    kind: read
    text: Atsisiųsta sąskaita, prašymas ar nuotrauka nedingsta. Ji patenka į aplanką „Atsisiuntimai“ (1) – kompiuteryje ir telefone.
    image:
      src: media/shared/files/files-downloads-computer.svg
      alt: 'Kompiuterio failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. Dešinėje failų sąrašas.'
  - title: Atverkite failus
    kind: do
    only: [windows]
    away: true
    text: Ekrano apačioje spustelėkite geltoną aplanką (1). Atsivers **Failų naršyklė**.
    image:
      src: media/shared/files/open-files-windows.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje juostoje apibrėžtas geltonas aplankas. Viršuje jis padidintas.'
      marked: [Failų naršyklė]
    tip: Aplanko nėra? Kartu paspauskite klavišą su „Windows“ ženklu ir raidę E.
  - title: Atverkite failus
    kind: do
    only: [mac]
    away: true
    text: Ekrano apačioje spustelėkite dviejų spalvų veidą (1). Atsivers **Finder**.
    image:
      src: media/shared/files/open-files-mac.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje, juostos kairėje, apibrėžtas dviejų spalvų veidas. Viršuje jis padidintas.'
      marked: [Finder]
    tip: Apačioje juostos nėra? Nuveskite pelę į pačią ekrano apačią – ji pasirodys.
  - title: Atverkite failus
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje kairėje spustelėkite apskritimą (1), tada programą su aplanku – **Failai** (2).
    image:
      src: media/shared/files/open-files-chromebook.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje kairėje apibrėžtas apskritimas. 2 – atsivėrusiame programų sąraše apibrėžtas ženklas su aplanku.'
      marked: [Failai]
    tip: Nerandate? Viršuje esančiame paieškos laukelyje parašykite „Failai“.
  - title: Atverkite failus
    kind: do
    only: [android, iphone]
    away: true
    text: Pradžios ekrane paspauskite programėlę su aplanku – **Failai** (1). „Samsung“ telefone ji vadinasi **Mano failai**.
    image:
      src: media/shared/files/files-icon-phone.svg
      alt: 'Telefono pradžios ekranas. 1 – apačioje apibrėžtas ženklas su aplanku. Dešinėje jis padidintas.'
      marked: [Failai, Mano failai]
    tip: Nerandate? „Android“ telefone perbraukite ekraną aukštyn, „iPhone“ – ekrano viduryje žemyn, ir parašykite „Failai“.
  - title: Atverkite „Atsisiuntimai“
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Lango kairėje spustelėkite **Atsisiuntimai** (1). Dešinėje matysite viską, ką atsisiuntėte.
    image:
      src: media/shared/files/files-downloads-computer.svg
      alt: 'Kompiuterio failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. Dešinėje failų sąrašas.'
      marked: [Atsisiuntimai]
    tip: Kairėje tokios eilutės nėra? Pirmiausia spustelėkite „Mano failai“ arba savo vardą – ji bus viduje.
  - title: Atverkite „Atsisiuntimai“
    kind: do
    only: [android]
    away: true
    text: Skiltyje „Kategorijos“ paspauskite **Atsisiuntimai** (1). Matysite viską, ką atsisiuntėte.
    image:
      src: media/shared/files/downloads-android.svg
      alt: 'Telefone failų programėlė. 1 – kategorijų sąraše apibrėžta pirmoji plytelė su rodykle žemyn. Dešinėje ji padidinta.'
      marked: [Atsisiuntimai]
    tip: Kategorijų nematote? Apačioje paspauskite „Naršyti“.
  - title: Atverkite „Atsisiuntimai“
    kind: do
    only: [iphone]
    away: true
    text: Apačioje paspauskite **Naršyti** (1), tada **iCloud Drive** (2) ir aplanką **Atsisiuntimai** (3).
    image:
      src: media/shared/files/downloads-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apačioje dešinėje apibrėžtas ženklas su aplanku. 2 – viršuje apibrėžta eilutė su debesiu. 3 – dešiniame telefone apibrėžtas aplankas su rodykle žemyn.'
      marked: [Naršyti, iCloud Drive, Atsisiuntimai]
    tip: Eilutės „iCloud Drive“ nėra? Paspauskite „Mano iPhone“ – aplankas „Atsisiuntimai“ bus ten.
  - title: Atverkite failą
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Naujausi failai dažniausiai viršuje. Dukart spustelėkite failą (1) – jis atsivers.
    image:
      src: media/shared/files/open-file-computer.svg
      alt: 'Kompiuterio failų langas. 1 – dešinėje apibrėžta pirmoji sąrašo eilutė.'
    tip: Failų daug? Viršuje dešinėje paieškos laukelyje parašykite dalį pavadinimo.
    warning: Failo neprašėte ir nežinote, kas tai? Neatverkite – ištrinkite, ypač jei pavadinimas baigiasi .exe.
  - title: Atverkite failą
    kind: do
    only: [android, iphone]
    away: true
    text: Naujausi failai dažniausiai viršuje. Paspauskite failą (1) – jis atsivers.
    image:
      src: media/shared/files/open-file-phone.svg
      alt: 'Telefone failų sąrašas. 1 – apibrėžta pirmoji eilutė. Dešinėje ji padidinta.'
    tip: Failų daug? Viršuje paspauskite didinamąjį stiklą ir parašykite dalį pavadinimo.
    warning: Failo neprašėte ir nežinote, kas tai? Neatverkite – ištrinkite.
---
Aplankas tuščias? Vadinasi, šiame įrenginyje dar nieko neatsisiuntėte. Kitą kartą atsisiuntę failą ieškokite jo čia.
