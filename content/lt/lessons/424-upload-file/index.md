---
# Pamoka: įkelti failą ar nuotrauką į svetainės formą kompiuteryje ir telefone. Ne mokinio tekstas.
# Kodėl ši pamoka: darbo skelbimai, mokyklos, gydymo įstaigos ir valstybės paslaugos prašo pridėti dokumentą, o
#   mygtukas atidaro nepažįstamą langą. Žmonės nežino, kur ieškoti failo, ir bijo, kad paspaudus viskas iškart
#   išsiųsta. Šalia – 53 (rasti atsisiųstą failą), 24 (nufotografuoti lapą), 129 (nuskenuoti dokumentą), 51.
# Faktai (skaityta 2026-12-28):
# - Tikra naršyklė: „Chrome for Testing“ (Chromium 1243) su lietuviška sąsaja, puslapis su failo laukeliu, atidarytas
#   2026-12-28: mygtukas „Pasirinkti failą“ ir užrašas „Nepasirinktas joks failas“. Daug svetainių savo mygtuką
#   vadina kitaip („Įkelti“, „Pridėti failą“) arba rodo sąvaržėlę.
# - Kompiuterio aplankai – kaip 53 pamokoje: „Atsisiuntimai“; „Mac“ kompiuteryje – „Downloads“ (lietuviškos „macOS“
#   sąsajos nėra). Failas pasirenkamas dukart jį spustelėjus.
# - Telefonai: „iPhone“ naršyklė („WebKit“ WKFileUploadPanel) siūlo „Photo Library“, „Take Photo or Video“ ir
#   „Browse“; „Android 14“ ir „15“ „Chrome“ kai kuriose svetainėse fotoaparato nebesiūlo, tik nuotraukas ir failus
#   (addpipe, 2025-07-15, https://blog.addpipe.com/html-file-input-accept-video-camera-option-is-missing-android-14-15/).
#   Todėl pamoka moko pirma nufotografuoti, paskui pasirinkti nuotrauką. Telefono meniu žodžių lietuviškai niekas
#   nematė (unverified).
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/upload/. Šalies faktų nėra.
id: 424-upload-file
status: published
unverified: "telefono nuotraukų ir failų pasirinkimas atrodo skirtingai; tikrame lietuviškame ekrane jo niekas nematė"
order: 693
group: internet
reviewed: 2026-12-28
title: Svetainė prašo pridėti dokumentą? Nufotografuokite jį arba pasirinkite failą
summary: Darbo, mokyklos ar gydymo įstaigos svetainė prašo įkelti dokumentą? Mygtukas tik atidaro pasirinkimą – failą pasirenkate jūs, o išsiunčiate kartu su visa forma.
minutes: 3
recipe: how-to
level: everyday
teaches: [upload-file]
uses: [find-download]
skills: {upload-file: Įkelti failą į svetainę}
platforms: [windows, mac, chromebook, android, iphone]
short:
  - Mygtukas vadinasi „Pasirinkti failą“, „Įkelti“ ar „Pridėti failą“, kartais tai tik sąvaržėlė.
  - Kompiuteryje atsidarys langas – kairėje pasirinkite aplanką, pavyzdžiui, „Atsisiuntimai“, ir dukart spustelėkite failą.
  - Telefone popierinį dokumentą pirma nufotografuokite, tada paspauskite mygtuką ir pasirinkite nuotrauką.
  - Šalia mygtuko atsirado failo pavadinimas? Tada siųskite formą.
steps:
  - title: Kur tas mygtukas
    kind: read
    text: |
      Darbo skelbime, mokykloje ar poliklinikoje prašoma pridėti dokumentą. Mygtukas vadinasi įvairiai: „Pasirinkti failą“, „Įkelti“, „Pridėti failą“, kartais tai tik sąvaržėlė. Paspaudus jį, dar nieko neišsiunčiama – pirma pasirinksite failą.
  - title: Pasirinkite failą
    kind: do
    only: [windows, mac, chromebook]
    text: Svetainėje spustelėkite mygtuką. Atsidariusio lango kairėje spustelėkite **Atsisiuntimai** (1), „Mac“ kompiuteryje – **Downloads**. Dešinėje dukart spustelėkite failą (2).
    image:
      src: media/shared/upload/computer.svg
      alt: 'Naršyklė su forma, virš jos atsidaręs langas. 1 – lango kairėje apibrėžta eilutė su rodykle žemyn. 2 – dešinėje, failų sąraše, apibrėžtas antrasis failas.'
      marked: [Atsisiuntimai, Downloads]
    tip: Failo ten nėra? Pažiūrėkite kituose aplankuose kairėje.
  - title: Pasirinkite nuotrauką
    kind: do
    only: [android, iphone]
    text: Popierinį dokumentą pirma nufotografuokite. Tada svetainėje paspauskite mygtuką ir pasirinkite nuotrauką (1).
    image:
      src: media/shared/upload/phone.svg
      alt: 'Du telefonai. Kairėje – forma su mygtuku. Dešinėje – nuotraukų tinklelis, 1 – apibrėžta nuotrauka su lapu ir varnele.'
    tip: Telefonas siūlo ir fotoaparatą? Galite nufotografuoti iš karto.
  - title: Patikrinkite ir išsiųskite
    kind: do
    text: Šalia mygtuko atsirado failo pavadinimas ar mažas paveikslėlis (1)? Failas pridėtas. Užpildykite kitus laukelius ir paspauskite siuntimo mygtuką (2).
    image:
      src: media/shared/upload/done.svg
      alt: 'Forma. 1 – apibrėžta eilutė su dokumento ženklu ir failo pavadinimu. 2 – apačioje apibrėžtas mėlynas mygtukas.'
    tip: Ne tas failas? Dažnai šalia jo yra kryželis – paspaudę jį, failą pašalinsite.
---
Atsisiųsto failo nerandate? Padės pamoka [„Raskite atsisiųstą failą“](lesson:53-find-download).

Svetainė prašo PDF failo, o turite popierinį dokumentą? Kaip jį nuskenuoti telefonu, rodo pamoka [„Nuskenuokite dokumentą telefonu“](lesson:129-scan-document).
