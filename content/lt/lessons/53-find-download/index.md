---
# Kasdienė pamoka: kur rasti atsisiųstą failą kompiuteryje ir telefone. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „iPhone“: „Safari“ atsisiuntimai – programėlėje „Files“ › „Browse“ › „iCloud Drive“ › „Downloads“
#   (https://support.apple.com/102440). Be „iCloud“ – „On My iPhone“ (tip).
# - „Android“: „Files by Google“ › „Categories“ › „Downloads“ (https://support.google.com/files/answer/9765314,
#   androidauthority.com); „Samsung“: „My Files“ › „Categories“ › „Downloads“ (samsung.com/ie/support).
# - „Windows“: „Failų naršyklė“ (geltonas aplankas užduočių juostoje, Windows + E) › kairėje „Atsisiuntimai“.
# - „Mac“: „Finder“ (veidas doko kairėje) › šoninėje juostoje „Downloads“ (macOS neturi lietuviškos sąsajos, todėl
#   tekstas sako angliškai; meniu „Go“ › „Downloads“ – tip). „Windows“ be „Atsisiuntimai“ kairėje – „Šis kompiuteris“. „Chromebook“: paleidimo priemonė › „Failai“ ›
#   „Mano failai“ › „Atsisiuntimai“ (https://support.google.com/chromebook/answer/1700055?hl=lt: „Failų programa“; docs/ui-labels.md).
# - Lietuviški „Apple“, „Google“ ir „Samsung“ žodžiai („Failai“, „Naršyti“, „Kategorijos“, „Atsisiuntimai“, „Mano failai“, „Data“; „Trinti“ – „Apple“ vadovas lietuviškai)
#   paimti ne nuo tikro ekrano: todėl unverified. 2026-12-25 sutikrinta lietuviškai: „iPhone“ – „Failai“, „Naršyti“,
#   „Atsisiuntimai“, „iCloud Drive“ (https://support.apple.com/lt-lt/guide/iphone/iphc9cd7266c/ios); „Samsung“ – „Mano
#   failai“, „Atsisiuntimai“ (https://www.samsung.com/lt/support/mobile-devices/how-to-find-and-manage-files-on-your-samsung-galaxy-device/);
#   „Files by Google“ – „Kategorijos“ (https://support.google.com/files/answer/9765314?hl=lt), bet kategorijos
#   „Atsisiuntimai“ ir programėlės vardo „Failai“ šis puslapis nemini.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/files/*.svg).
id: 53-find-download
status: published
unverified: "„iPhone“ ir „Samsung“ žodžiai sutikrinti su jų pagalbos puslapiais lietuviškai (2026-12-25); „Files by Google“ – tik „Kategorijos“, o „Failai“ ir „Atsisiuntimai“ dar nepatvirtinti; nuo tikro ekrano niekas neperskaitė"
order: 278
group: device
reviewed: 2026-12-25
title: Raskite atsisiųstą failą
summary: Atsisiuntėte sąskaitą ar prašymą, o dabar nerandate? Visi atsisiųsti failai guli viename aplanke. Parodysime kur.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-download]
skills: {find-download: Rasti atsisiųstą failą}
platforms: [windows, mac, chromebook, android, iphone]
short:
  - Atsisiųsti failai patenka į aplanką „Atsisiuntimai“.
  - 'Kompiuteryje atidarykite failų langą ir kairėje spustelėkite **Atsisiuntimai**. „Mac“ kompiuteryje ši eilutė angliška – **Downloads**.'
  - Telefone atidarykite programėlę **Failai** („Samsung“ telefone – **Mano failai**) ir raskite aplanką **Atsisiuntimai**.
  - Naujausi failai dažniausiai būna viršuje.
steps:
  - title: Kur dingsta failas
    kind: read
    only: [windows, mac, chromebook]
    text: Atsisiųsti failai – sąskaita, prašymas ar nuotrauka – niekur nedingsta. Jie patenka į aplanką „Atsisiuntimai“ (1), „Mac“ kompiuteryje – „Downloads“.
    image:
      src: media/shared/files/files-downloads-computer.svg
      alt: 'Kompiuterio failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. Dešinėje failų sąrašas.'
  - title: Kur dingsta failas
    kind: read
    only: [android]
    text: Atsisiųsti failai – sąskaita, prašymas ar nuotrauka – niekur nedingsta. Jie patenka į aplanką „Atsisiuntimai“ (1).
    image:
      src: media/shared/files/downloads-android.svg
      alt: 'Telefone failų programėlė. 1 – apibrėžta plytelė su rodykle žemyn. Dešinėje ji padidinta.'
  - title: Kur dingsta failas
    kind: read
    only: [iphone]
    text: Atsisiųsti failai – sąskaita, prašymas ar nuotrauka – niekur nedingsta. Jie patenka į aplanką „Atsisiuntimai“ (1).
    image:
      src: media/shared/files/downloads-where-iphone.svg
      alt: '„iPhone“ failų programėlėje „iCloud Drive“ aplankai. 1 – apibrėžtas geltonas aplankas su rodykle žemyn. Dešinėje jis padidintas.'
  - title: Atidarykite failų langą
    kind: do
    only: [windows]
    away: true
    text: Ekrano apačioje spustelėkite geltoną aplanką (1). Atsidarys **Failų naršyklė**.
    image:
      src: media/shared/files/open-files-windows.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje juostoje apibrėžtas geltonas aplankas. Viršuje jis padidintas.'
      marked: [Failų naršyklė]
    tip: Aplanko nėra? Laikydami nuspaustą klavišą su „Windows“ ženklu, paspauskite E.
  - title: Atidarykite failų langą
    kind: do
    only: [mac]
    away: true
    text: Ekrano apačioje spustelėkite dviejų spalvų veidą (1). Atsidarys **Finder**.
    image:
      src: media/shared/files/open-files-mac.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje, juostos kairėje, apibrėžtas dviejų spalvų veidas. Viršuje jis padidintas.'
      marked: [Finder]
    tip: Apačioje juostos nėra? Nuveskite pelės žymeklį į pačią ekrano apačią – juosta pasirodys.
  - title: Atidarykite failų langą
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje kairėje spustelėkite apskritimą (1), tada programą su aplanku – **Failai** (2).
    image:
      src: media/shared/files/open-files-chromebook.svg
      alt: 'Kompiuterio ekranas. 1 – apačioje kairėje apibrėžtas apskritimas. 2 – atsidariusiame programų sąraše apibrėžta piktograma su aplanku.'
      marked: [Failai]
    tip: Nerandate? Viršuje esančiame paieškos laukelyje parašykite „Failai“.
  - title: Atidarykite programėlę „Failai“
    kind: do
    only: [android]
    away: true
    text: Paspauskite programėlę su aplanku – **Failai** (1). „Samsung“ telefone ji vadinasi **Mano failai**.
    image:
      src: media/shared/files/files-icon-phone.svg
      alt: 'Telefono pradžios ekranas. 1 – apačioje apibrėžta piktograma su aplanku. Dešinėje ji padidinta.'
      marked: [Failai, Mano failai]
    tip: Nerandate? Perbraukite ekraną aukštyn, viršuje paspauskite paieškos laukelį ir parašykite „Failai“.
  - title: Atidarykite programėlę „Failai“
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite programėlę **Failai** (1) – mėlyną aplanką baltame fone.
    image:
      src: media/shared/files/files-icon-phone.svg
      alt: 'Telefono pradžios ekranas. 1 – apačioje apibrėžta piktograma su aplanku. Dešinėje ji padidinta.'
      marked: [Failai]
    tip: Nerandate? Pradžios ekrano viduryje perbraukite žemyn ir parašykite „Failai“.
  - title: Atidarykite aplanką „Atsisiuntimai“
    kind: do
    only: [windows]
    away: true
    text: Lango kairėje spustelėkite **Atsisiuntimai** (1). Dešinėje matysite viską, ką atsisiuntėte.
    image:
      src: media/shared/files/files-downloads-computer.svg
      alt: 'Kompiuterio failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. Dešinėje failų sąrašas.'
      marked: [Atsisiuntimai]
    tip: Eilutės nėra? Kairėje spustelėkite „Šis kompiuteris“ – „Atsisiuntimai“ bus ten.
  - title: Atidarykite aplanką „Downloads“
    kind: do
    only: [mac]
    away: true
    text: Lango kairėje spustelėkite **Downloads** (1) – taip angliškai vadinasi „Atsisiuntimai“. Dešinėje matysite viską, ką atsisiuntėte.
    image:
      src: media/shared/files/files-downloads-computer.svg
      alt: 'Kompiuterio failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. Dešinėje failų sąrašas.'
      marked: [Downloads]
    tip: Eilutės nėra? Ekrano viršuje spustelėkite „Go“, tada „Downloads“.
  - title: Atidarykite aplanką „Atsisiuntimai“
    kind: do
    only: [chromebook]
    away: true
    text: Lango kairėje spustelėkite **Atsisiuntimai** (1). Dešinėje matysite viską, ką atsisiuntėte.
    image:
      src: media/shared/files/files-downloads-computer.svg
      alt: 'Kompiuterio failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. Dešinėje failų sąrašas.'
      marked: [Atsisiuntimai]
    tip: Eilutės nėra? Pirmiausia spustelėkite „Mano failai“ – „Atsisiuntimai“ bus viduje.
  - title: Atidarykite aplanką „Atsisiuntimai“
    kind: do
    only: [android]
    away: true
    text: Skiltyje „Kategorijos“ paspauskite **Atsisiuntimai** (1). Matysite viską, ką atsisiuntėte.
    image:
      src: media/shared/files/downloads-android.svg
      alt: 'Telefone failų programėlė. 1 – kategorijų sąraše apibrėžta pirmoji plytelė su rodykle žemyn. Dešinėje ji padidinta.'
      marked: [Atsisiuntimai]
    tip: Kategorijų nematote? Apačioje paspauskite „Naršyti“.
  - title: Atidarykite aplanką „Atsisiuntimai“
    kind: do
    only: [iphone]
    away: true
    text: Apačioje paspauskite **Naršyti** (1), tada **iCloud Drive** (2) ir aplanką **Atsisiuntimai** (3).
    image:
      src: media/shared/files/downloads-iphone.svg
      alt: '„iPhone“ failų programėlė, dalys padidintos. 2 – apibrėžta eilutė su debesiu. 1 – apačioje dešinėje apibrėžtas ženklas su aplanku. Rodyklė į kitą ekraną: 3 – geltonas aplankas su rodykle žemyn.'
      marked: [Naršyti, iCloud Drive, Atsisiuntimai]
    tip: Eilutės „iCloud Drive“ nėra? Paspauskite „Mano iPhone“ – aplankas „Atsisiuntimai“ bus ten.
  - title: Atidarykite failą
    kind: do
    only: [windows]
    away: true
    text: Naujausi failai dažniausiai būna viršuje. Dukart spustelėkite failą (1) – jis atsidarys.
    image:
      src: media/shared/files/open-file-computer.svg
      alt: 'Kompiuterio failų langas. 1 – dešinėje apibrėžta pirmoji sąrašo eilutė.'
    tip: Failų daug? Viršuje dešinėje paieškos laukelyje parašykite dalį pavadinimo.
    warning: Failo nesisiuntėte ir nežinote, kas tai? Neatidarykite, ypač jei prie jo parašyta „Programa“. Spustelėkite jį ir paspauskite klavišą Delete.
  - title: Atidarykite failą
    kind: do
    only: [mac]
    away: true
    text: Naujausi failai dažniausiai būna viršuje. Dukart spustelėkite failą (1) – jis atsidarys.
    image:
      src: media/shared/files/open-file-computer.svg
      alt: 'Kompiuterio failų langas. 1 – dešinėje apibrėžta pirmoji sąrašo eilutė.'
    tip: Failų daug? Viršuje dešinėje paieškos laukelyje parašykite dalį pavadinimo.
    warning: Failo nesisiuntėte ir nežinote, kas tai? Neatidarykite. Spustelėkite jį ir, laikydami nuspaustą Cmd, paspauskite Delete.
  - title: Atidarykite failą
    kind: do
    only: [chromebook]
    away: true
    text: Naujausi failai dažniausiai būna viršuje. Dukart spustelėkite failą (1) – jis atsidarys.
    image:
      src: media/shared/files/open-file-computer.svg
      alt: 'Kompiuterio failų langas. 1 – dešinėje apibrėžta pirmoji sąrašo eilutė.'
    tip: Failų daug? Viršuje dešinėje paieškos laukelyje parašykite dalį pavadinimo.
    warning: Failo nesisiuntėte ir nežinote, kas tai? Neatidarykite. Spustelėkite jį, tada viršuje spustelėkite šiukšliadėžę.
  - title: Atidarykite failą
    kind: do
    only: [android]
    away: true
    text: Naujausi failai dažniausiai būna viršuje. Paspauskite failą (1) – jis atsidarys.
    image:
      src: media/shared/files/open-file-phone.svg
      alt: 'Telefone failų sąrašas. 1 – apibrėžta pirmoji eilutė. Dešinėje ji padidinta.'
    tip: Failų daug? Viršuje paspauskite didinamąjį stiklą ir parašykite dalį pavadinimo.
    warning: Failo nesisiuntėte ir nežinote, kas tai? Neatidarykite. Palaikykite ant jo pirštą ir paspauskite šiukšliadėžę.
  - title: Atidarykite failą
    kind: do
    only: [iphone]
    away: true
    text: Raskite failą pagal pavadinimą ir paspauskite jį (1) – jis atsidarys.
    image:
      src: media/shared/files/open-file-phone.svg
      alt: 'Telefone failų sąrašas. 1 – apibrėžta pirmoji eilutė. Dešinėje ji padidinta.'
    tip: Failų daug? Viršuje dešinėje paspauskite tris taškus ir pasirinkite „Data“ – naujausi bus viršuje.
    warning: Failo nesisiuntėte ir nežinote, kas tai? Neatidarykite. Palaikykite ant jo pirštą ir pasirinkite „Trinti“.
---
Aplankas „Atsisiuntimai“ tuščias? Vadinasi, į šį įrenginį dar nieko neatsisiuntėte. Kitą kartą atsisiuntę failą ieškokite jo šiame aplanke.
