---
# Pamoka: telefono naršyklėje uždaryti visus skirtukus iš karto („Chrome“ – „Android“, „Safari“ – „iPhone“). Ne
#   mokinio tekstas.
# Kodėl ši pamoka: telefone per mėnesius susikaupia dešimtys ar šimtai skirtukų, reikiamo nebematyti, o banko ar
#   parduotuvės puslapiai lieka atidaryti. Pradedantieji juos uždaro po vieną arba visai neuždaro. Šalia – 110 (grąžinti
#   uždarytą skirtuką telefone), 328 (istorija), 182 (skirtukai kompiuteryje). Užsidaro ir pamokos skirtukas, todėl
#   uždarymas – kiekvieno įrenginio paskutinis žingsnis, o grįžti siūloma per „Mano pažanga“.
# Faktai (skaityta 2026-12-28):
# - „Google Chrome“ pagalba, „Android“ (https://support.google.com/chrome/answer/2391819?co=GENIE.Platform%3DAndroid&hl=lt):
#   „Palieskite „Perjungti skirtukus“ adreso juostos dešinėje. Palieskite „Daugiau“ ir tada „Uždaryti visus
#   skirtukus“.“
# - „Apple“ „„iPhone“ naudotojo vadovas“, „Atidarykite ir uždarykite skirtukus „iPhone“ programoje „Safari““
#   (https://support.apple.com/lt-lt/guide/iphone/iph489b9313f/ios, „iOS 27“): „Bakstelėkite mygtuką „Skirtukai““;
#   „palieskite ir palaikykite mygtuką „Atlikta“, tada bakstelėkite „Uždaryti visus skirtukus ([skaičius])“.“
# - „iOS 26“ ir naujesnėse „Atlikta“ rodomas kaip mėlyna varnelė: iOSHacker, 2025-08-23
#   (https://ioshacker.com/how-to/close-all-tabs-in-ios-26-safari) – „Touch and hold the blue tick button“, „Close all
#   tabs“, patvirtinti; MacObserver, 2025-10-17 (https://www.macobserver.com/tips/how-to/close-safari-tabs-ios-26/) –
#   „Close All [number] Tabs“, patvirtinti.
# - „iOS 26“ kompaktiškoje juostoje skirtukai atidaromi per tris taškus, tada „Visi skirtukai“ (docs/LESSONS.md, kaip
#   110 pamokoje).
# Paveikslėliai: nauji bežodžiai media/shared/closetabs/open-android.svg, close-android.svg, open-iphone.svg,
#   close-iphone.svg.
id: 495-close-all-tabs
status: published
unverified: "„Safari“ meniu eilutės „Visi skirtukai“ („iOS 26“ kompaktiška juosta) niekas nematė lietuviškame telefone"
order: 764
group: internet
reviewed: 2026-12-28
title: Telefone dešimtys atidarytų skirtukų? Uždarykite visus iš karto
summary: Naršyklėje susikaupė dešimtys skirtukų, ir reikiamo nebematyti? Uždarykite visus vienu kartu – svetainės niekur nedings, prireikus jas vėl atidarysite.
minutes: 2
recipe: how-to
level: everyday
teaches: [close-all-tabs]
skills: {close-all-tabs: Uždaryti visus skirtukus telefone}
platforms: [android, iphone]
short:
  - '„Android“ telefone („Chrome“): paspauskite kvadratėlį su skaičiumi, tris taškus ir „Uždaryti visus skirtukus“.'
  - '„iPhone“ telefone („Safari“): atidarykite skirtukų sąrašą, palaikykite pirštą ant varnelės ir paspauskite „Uždaryti visus skirtukus“.'
  - Užsidarys ir šios pamokos skirtukas. Į pamoką grįšite per puslapį „Mano pažanga“.
  - Prireikė svetainės? Ją rasite naršyklės istorijoje.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Telefone atidaryta per šimtą skirtukų, ir reikiamą rasti vis sunkiau. Ką darote?
    compare:
      - text: Uždarau po vieną
        why: Užtruksite. Visus galima uždaryti vienu kartu.
        good: false
      - text: Uždarau visus iš karto
        why: Tinka. Svetainės nedings – prireikus atidarysite jas iš naujo.
        good: true
  - title: Atidarykite skirtukų sąrašą
    kind: do
    only: [android]
    away: browser
    text: Viršuje paspauskite kvadratėlį su skaičiumi (1) – atsidarys visų skirtukų sąrašas (2). Skaičius rodo, kiek jų atidaryta.
    image:
      src: media/shared/closetabs/open-android.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje padidinta viršutinė juosta: 1 – apibrėžtas kvadratėlis su skaičiumi. Dešinėje 2 – apibrėžtas skirtukų sąrašas, kiekviename skirtuke – kryžiukas.'
    tip: Kvadratėlio viršuje nėra? Gal naudojate kitą naršyklę – ieškokite jo apačioje.
  - title: Uždarykite visus
    kind: do
    only: [android]
    away: browser
    text: Viršuje dešinėje paspauskite tris taškus (1), tada **Uždaryti visus skirtukus** (2).
    image:
      src: media/shared/closetabs/close-android.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje padidinta: 1 – apibrėžti trys taškai viršuje dešinėje. Dešinėje 2 – atsidariusiame meniu apibrėžta eilutė su kryžiuku.'
      marked: [Uždaryti visus skirtukus]
    tip: Ekrane klausiama, ar tikrai? Patvirtinkite.
    warning: Užsidarys ir šios pamokos skirtukas. Grįžti galėsite per puslapį „Mano pažanga“.
  - title: Atidarykite skirtukų sąrašą
    kind: do
    only: [iphone]
    away: browser
    text: Apačioje dešinėje paspauskite du kvadratėlius (1) – atsidarys visų skirtukų sąrašas (2).
    image:
      src: media/shared/closetabs/open-iphone.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje padidinta apatinė juosta: 1 – apibrėžti du kvadratėliai. Dešinėje 2 – apibrėžtas skirtukų sąrašas, kiekviename skirtuke – kryžiukas.'
    tip: Apačioje tik adreso eilutė? Paspauskite tris taškus, tada **Visi skirtukai**.
  - title: Uždarykite visus
    kind: do
    only: [iphone]
    away: browser
    text: Palaikykite pirštą ant mėlynos varnelės apačioje dešinėje (1). Paspauskite **Uždaryti visus skirtukus** (2).
    image:
      src: media/shared/closetabs/close-iphone.svg
      alt: 'Du telefonai, tarp jų rodyklė. Kairėje padidinta: 1 – apibrėžta mėlyna varnelė, šalia jos pirštas. Dešinėje 2 – virš varnelės apibrėžta raudona eilutė su kryžiuku.'
      marked: [Uždaryti visus skirtukus]
    tip: Vietoj varnelės – užrašas „Atlikta“? Palaikykite pirštą ant jo. Ekrane klausiama, ar tikrai? Patvirtinkite.
    warning: Užsidarys ir šios pamokos skirtukas. Grįžti galėsite per puslapį „Mano pažanga“.
---
Prireikė uždarytos svetainės? Ją rasite istorijoje – tai rodo pamoka [„Matėte puslapį prieš kelias dienas? Raskite jį istorijoje“](lesson:328-browser-history).
