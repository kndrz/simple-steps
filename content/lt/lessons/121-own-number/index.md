---
# Kasdienė pamoka: rasti savo telefono numerį telefono nustatymuose. Ne mokinio tekstas.
# Kodėl ši pamoka: numerio klausia formos, gydytojai, kurjeriai, o daug kas jo atmintinai nežino. Jis įrašytas
# telefono nustatymuose, prisijungti nereikia.
# Faktai (skaityta 2026-12-26):
# - „Android“ („Pixel“): „Nustatymų programa“ › „Apie telefoną“, toliau „SIM būsena“ („Pixel“ žinynas lietuviškai,
#   https://support.google.com/pixelphone/answer/10402530?hl=lt). „Samsung“: „Nustatymai“ › „Apie telefoną“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-patikrinti-kokia-android-versija-veikia-mano-irenginyje/,
#   2021-04-29). Numeris – „Apie telefoną“ viršuje arba „SIM būsena“ (Consumer Cellular, 2026-03-02; O2, 2026-03-18).
#   Ši eilutė telefonuose vadinasi skirtingai, todėl tekstas jos nevadina: rodo vietą.
# - „iPhone“: „Nustatymai“ › „Programos“ › „Telefonas“ (Apple „iPhone“ naudotojo vadovas lietuviškai, „Keiskite
#   „iPhone“ programos „Telefonas“ nustatymus“, https://support.apple.com/lt-lt/guide/iphone/iph6e5e72b79/ios).
#   Numeris – viršuje, eilutėje „My Number“ (Consumer Cellular, 2026-03-02). Lietuviško tos eilutės pavadinimo
#   šaltinio neradome, todėl tekstas jo nevadina. Senesniame „iPhone“ (iki „iOS 18“) „Telefonas“ yra pačiame
#   nustatymų sąraše.
# - Kai kurios SIM kortelės numerio nesaugo: tada eilutė tuščia. Numerį parodys skambutis kitam žmogui, jis būna
#   ir ant SIM kortelės pakuotės (O2, 2026-03-18).
# - IMEI ant telefono dėžutės – paties telefono numeris, ne telefono numeris skambučiams.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/mynumber/).
id: 121-own-number
status: published
order: 363
group: device
reviewed: 2026-12-26
title: Sužinokite savo telefono numerį
summary: Formoje reikia įrašyti telefono numerį, o jo neatsimenate? Jis įrašytas telefono nustatymuose – rasite per pusę minutės.
minutes: 2
recipe: how-to
level: everyday
teaches: [own-number]
skills: {own-number: Rasti savo telefono numerį}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Nustatymai**.
  - '„Android“ telefone sąrašo apačioje paspauskite **Apie telefoną**. Numeris – viršuje.'
  - '„iPhone“ telefone paspauskite **Programos**, tada **Telefonas**. Numeris – viršuje.'
  - Numerio nėra? Paskambinkite artimam žmogui – jo telefone bus matyti jūsų numeris.
steps:
  - title: Formoje prašoma numerio
    kind: read
    text: |
      Registruojatės pas gydytoją. Formoje yra laukelis telefono numeriui, o savo numerio atmintinai nežinote.
    compare:
      - text: Įrašyti numerį iš atminties, apytiksliai
        why: Vienas klaidingas skaitmuo – ir skambins svetimam žmogui.
        good: false
      - text: Palikti laukelį tuščią
        why: Tada nepraneš, jei vizito laikas pasikeis.
        good: false
      - text: Pažiūrėti telefono nustatymuose
        why: Tinka. Numeris ten įrašytas – rasite per pusę minutės.
        good: true
  - title: Raskite savo numerį
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Nuslinkite į sąrašo apačią ir paspauskite **Apie telefoną** (1). Viršuje matysite savo numerį (2).
    image:
      src: media/shared/mynumber/number-android.svg
      alt: 'Du telefonai. Kairėje nustatymų sąrašas; 1 – apačioje apibrėžta eilutė su raide „i“ apskritime. Dešinėje telefono informacija; 2 – apibrėžta eilutė su ragelio ženklu ir numeriu.'
      marked: [Apie telefoną]
      unmarked: {Nustatymai: earlier}
    tip: Numerio viršuje nėra? Paspauskite eilutę su žodžiu „SIM“ – kai kuriuose telefonuose numeris ten.
  - title: Raskite savo numerį
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Nuslinkite žemyn ir paspauskite **Programos** (1). Sąraše paspauskite **Telefonas** (2). Viršuje matysite savo numerį (3).
    image:
      src: media/shared/mynumber/number-iphone.svg
      alt: 'Trys telefonai. 1 – nustatymuose apibrėžta eilutė su keturių kvadratėlių ženklu. 2 – programų sąraše apibrėžta eilutė su žaliu ragelio ženklu. 3 – viršuje apibrėžta eilutė su numeriu dešinėje.'
      marked: [Programos, Telefonas]
      unmarked: {Nustatymai: earlier}
    tip: 'Eilutės **Programos** nėra? Senesniame „iPhone“ eilutė **Telefonas** yra pačiame nustatymų sąraše.'
  - title: Įrašykite jį formoje
    kind: do
    away: true
    text: Grįžkite į formą ir įrašykite numerį į telefonui skirtą laukelį (1). Prieš siųsdami palyginkite jį su nustatymuose matytu.
    image:
      src: media/shared/mynumber/number-form.svg
      alt: 'Forma su dviem laukeliais ir mėlynu mygtuku apačioje. 1 – apibrėžtas antrasis laukelis su telefono ženklu ir įrašytu numeriu.'
    tip: Norite įsiminti numerį? Sakykite jį garsiai po du ar tris skaitmenis – taip lengviau.
---
Numerio nėra, eilutė tuščia? Kai kurios SIM kortelės jo nesaugo. Paskambinkite artimam žmogui – jo telefone bus matyti jūsų numeris. Numeris būna ir ant SIM kortelės pakuotės. Numeris – ne paslaptis, jį galite duoti gydytojui ar parduotuvei. Žinute gautų kodų niekam nesakykite.
