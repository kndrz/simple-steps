---
# Įrenginio pamoka: telefono kalbą pakeisti į savo. Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas, pirktas užsienyje, gautas iš kito žmogaus ar nustatytas parduotuvėje, gali kalbėti
# kalba, kurios žmogus neskaito. Tada ir kitų pamokų žodžiai nesutampa su ekranu. Nustatymas vienas, be prisijungimo.
# Svarbiausia: meniu dar svetima kalba, todėl žingsniai remiasi ženklais (krumpliaratis, gaublys, pliusas) ir tuo,
# kad kalbų sąraše kiekviena kalba parašyta savo žodžiu („Lietuvių“).
# Faktai (2026-12-26):
# - „Pixel“ (Android 16): Settings › System › Languages & region › Add a language › kalba › meniu › Move up ›
#   Change (AT&T pagalba „Pixel 10 Pro Fold“, https://www.att.com/device-support/article/141478/google/pixel-10-pro-fold/).
#   Senesnėse versijose eilutė vadinasi „Languages“; gaublio ženklas tas pats.
# - „Samsung“ (One UI, Android 11–16): Settings › General management › Language › Add language › kalba › regionas ›
#   Set as default (https://www.samsung.com/kz_ru/support/mobile-devices/how-to-change-system-language).
# - „iPhone“: Settings › General › Language & Region (https://support.apple.com/guide/iphone/set-the-language-and-region-iphce20717a3/13.0/ios);
#   „Add Language…“ po kalbų sąrašu, tada telefonas klausia, kurią naudoti („Use …“ viršuje).
# - Nustatymų paieška randa eilutę tik telefono kalbos žodžiu, todėl žingsnis duoda angliškas raides („lang“), o
#   patarimas – kelią ženklais.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/language/): kiekvienas pavadinimas – juosta.
id: 128-phone-language
status: published
order: 368
group: device
reviewed: 2026-12-26
unverified: "Meniu žodžiai – iš „Google“ (per operatorių), „Samsung“ ir „Apple“ pagalbos; tikrame telefone jų niekas nepatikrino"
title: Nustatykite telefone savo kalbą
summary: Telefone viskas parašyta svetima kalba? Nustatymuose pridėkite lietuvių kalbą ir padarykite ją pagrindine.
minutes: 3
recipe: how-to
level: start
teaches: [phone-language]
skills: {phone-language: Pakeisti telefono kalbą}
platforms: [android, iphone]
short:
  - Atidarykite nustatymus – jų ženklas yra krumpliaratis.
  - „Android“ telefone paieškoje įrašykite „lang“ ir paspauskite pirmą rezultatą.
  - „iPhone“ telefone paspauskite eilutę su krumpliaračiu, tada eilutę su gaubliu.
  - Pridėkite lietuvių kalbą (sąraše ji parašyta lietuviškai – „Lietuvių“) ir padarykite ją pagrindine.
steps:
  - title: Ko ieškoti, kai meniu neperskaitote
    kind: read
    image:
      src: media/shared/language/lang-signs.svg
      alt: 'Trys ženklai vienas šalia kito: krumpliaratis, gaublys ir pliusas.'
    text: |
      Ženklai visomis kalbomis tie patys: nustatymai – krumpliaratis, kalbos – gaublys, pridėti – pliusas.
      Kalbų sąraše kiekvienos kalbos pavadinimas parašytas ta kalba, todėl žodį „Lietuvių“ rasite. Paspaudėte ne tą? Rodyklė ‹ viršuje kairėje grąžina atgal. Nieko neištrinsite.
  - title: Raskite kalbas
    kind: do
    only: [android]
    away: true
    text: Programėlėje **Nustatymai** paspauskite didinamąjį stiklą (1). Įrašykite „lang“ ir paspauskite pirmą rezultatą (2). Tokių raidžių nėra arba paieška nieko neranda? Šios pamokos viršuje paspauskite mygtuką „Įstrigote?“.
    image:
      src: media/shared/language/lang-find-android.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su gaublio ženklu.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: Galima ir be paieškos. Nustatymų apačioje paspauskite eilutę su raide „i“ apskritime, tada eilutę su gaubliu. „Samsung“ telefone paspauskite eilutę su slankikliais, tada pačią pirmą eilutę.
  - title: Pridėkite lietuvių kalbą
    kind: do
    only: [android]
    away: true
    text: Paspauskite eilutę su pliuso ženklu (1). Sąraše raskite „Lietuvių“ ir paspauskite (2).
    image:
      src: media/shared/language/lang-add-android.svg
      alt: 'Du telefonai. 1 – po vienos kalbos eilute apibrėžta eilutė su pliuso ženklu. 2 – kitame ekrane, kalbų sąraše, apibrėžta viena eilutė.'
    tip: Telefonas klausia šalies? Pasirinkite „Lietuva“. Žodžio „Lietuvių“ nėra? Paspauskite tris taškus viršuje dešinėje ir eilutę, kuri atsiras.
  - title: Padarykite ją pagrindine
    kind: do
    only: [android]
    away: true
    text: Telefonas paklaus, ar keisti kalbą, – paspauskite dešinįjį mygtuką (1). Neklausia? Paspauskite tris taškus prie lietuvių kalbos ir pirmą eilutę (2), tada vėl dešinįjį mygtuką.
    image:
      src: media/shared/language/lang-top-android.svg
      alt: 'Du telefonai. 1 – lange su dviem mygtukais apibrėžtas dešinysis. 2 – kitame ekrane prie antros kalbos apibrėžti trys taškai, šalia atsidariusiame sąraše – pirma eilutė.'
    tip: „Samsung“ telefone trijų taškų nėra – sąraše paspauskite „Lietuvių“, tada mygtuką apačioje. Pasirinkote ne tą kalbą? Pakartokite tuos pačius žingsnius – ženklai liko tie patys.
  - title: Atidarykite kalbas
    kind: do
    only: [iphone]
    away: true
    text: Programėlėje **Nustatymai** paspauskite eilutę su pilku krumpliaračiu (1). Toliau paspauskite eilutę su mėlynu gaubliu (2).
    image:
      src: media/shared/language/lang-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su krumpliaračio ženklu. 2 – kitame ekrane apibrėžta eilutė su mėlynu gaublio ženklu.'
      marked: [pilku krumpliaračiu, mėlynu gaubliu]
      unmarked: {Nustatymai: earlier}
    tip: Gaublio nematote? Senesnėje „iPhone“ sistemoje ženklų gali nebūti. Tada kalbų eilutės ieškokite sąrašo viduryje, didžiausioje eilučių grupėje.
  - title: Pridėkite lietuvių kalbą
    kind: do
    only: [iphone]
    away: true
    text: Po kalbų sąrašu paspauskite mėlyną eilutę (1). Raskite „Lietuvių“ ir paspauskite (2).
    image:
      src: media/shared/language/lang-add-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – po vienos kalbos eilute apibrėžta mėlyna eilutė. 2 – kitame ekrane, kalbų sąraše, apibrėžta viena eilutė.'
    tip: Sąrašo viršuje yra paieška – galite įrašyti „liet“.
  - title: Pasirinkite ją
    kind: do
    only: [iphone]
    away: true
    text: Apačioje atsiras du mygtukai. Paspauskite viršutinį (1). Ekranas trumpam užges ir vėl įsijungs – jau lietuviškai.
    image:
      src: media/shared/language/lang-use-iphone.svg
      alt: '„iPhone“ ekranas, apačioje – du mygtukai vienas po kito. 1 – apibrėžtas viršutinis.'
    tip: Paspaudėte apatinį? Lietuvių kalba liko sąraše – nutempkite ją į viršų. Pasirinkote ne tą kalbą? Pakartokite tuos pačius žingsnius – ženklai liko tie patys.
---
Programėlės dažniausiai pereina į tą pačią kalbą. Kuri nepereina, ta tos kalbos neturi. Kaip įsijungti klaviatūrą su lietuviškomis raidėmis, rodo 69 pamoka.
