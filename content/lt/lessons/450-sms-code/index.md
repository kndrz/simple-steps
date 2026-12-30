---
# Pamoka: neatėjo SMS kodas – palaukti, patikrinti numerį ir ryšį, tada paprašyti naujo kodo vieną kartą. Ne mokinio
#   tekstas.
# Kodėl ši pamoka: svetainė, bankas ar parduotuvė siunčia kodą SMS žinute, o jos nėra. Žmonės spaudžia „Siųsti dar
#   kartą“ vėl ir vėl, gauna kelis kodus ir įrašo netinkamą. Šalia – 147 (kodas el. paštu pateko į šlamštą),
#   124 (lėktuvo režimas), 04 (sukčiai prašo kodo).
# Faktai (skaityta 2026-12-28):
# - „Google“ paskyros pagalba „Fix common issues with 2-Step Verification“ (https://support.google.com/accounts/answer/185834):
#   jei paprašėte kelių kodų, tinka tik naujausias; teksto žinučių pristatymo greitis priklauso nuo vietos ir
#   operatoriaus; planas ir telefonas turi priimti SMS žinutes.
# - Kitos svetainės veikia panašiai, bet ne visos vienodai, todėl pamoka sako „dažnai tinka tik naujausias“.
#   Mygtuko pavadinimas kiekvienoje svetainėje kitas, todėl pamoka jo necituoja.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/smscode/; ryšio stulpeliai – 124 pamokos
#   media/shared/airplane/airplane-check.svg. Šalies faktų nėra.
id: 450-sms-code
status: published
order: 719
group: safe
reviewed: 2026-12-28
title: Neatėjo SMS kodas? Palaukite ir patikrinkite numerį
summary: Svetainė ar bankas siuntė kodą SMS žinute, bet žinutės nėra? Palaukite porą minučių, patikrinkite numerį ir ryšį. Tada paprašykite naujo kodo – vieną kartą.
minutes: 2
recipe: how-to
level: everyday
teaches: [sms-code]
skills: {sms-code: Sulaukti neatėjusio SMS kodo}
uses: [airplane-mode]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - SMS kodas kartais vėluoja. Palaukite porą minučių.
  - Patikrinkite, ar svetainėje parašytas jūsų numeris ir ar telefonas turi ryšį.
  - Tada paprašykite naujo kodo – vieną kartą – ir įrašykite naujausią.
  - Kodo niekam nesakykite, net jei skambina „banko darbuotojas“.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Svetainėje rašoma: kodas išsiųstas SMS žinute. Praėjo pusė minutės, o žinutės nėra. Ką darote?
    compare:
      - text: Spaudžiu „Siųsti dar kartą“ vėl ir vėl
        why: Ne. Dažnai tinka tik naujausias kodas, o kodų pasidarys daug.
        good: false
      - text: Palaukiu porą minučių
        why: Tinka. SMS žinutės kartais vėluoja.
        good: true
  - title: Patikrinkite numerį
    kind: do
    away: true
    text: Svetainėje dažnai parašyti paskutiniai numerio skaitmenys (1). Ar tai jūsų dabartinis numeris?
    image:
      src: media/shared/smscode/number.svg
      alt: 'Kodo puslapis telefone. 1 – apibrėžta eilutė su paslėptu numeriu: taškai ir du paskutiniai skaitmenys. Žemiau – šeši tušti laukeliai kodui.'
    tip: Numeris senas? Į jį kodas ir keliauja. Paskambinkite įstaigai ir paprašykite numerį pakeisti.
  - title: Patikrinkite ryšį
    kind: do
    away: true
    text: Telefono ekrano viršuje pažiūrėkite į ryšio stulpelius (1). Jie tušti? Įjunkite ir išjunkite lėktuvo režimą.
    image:
      src: media/shared/airplane/airplane-check.svg
      alt: 'Padidinta telefono ekrano viršutinė dalis. 1 – apibrėžti ryšio stulpeliai ir „Wi-Fi“ ženklas. Šalia – žalia varnelė.'
    tip: Kaip tai padaryti, rodo pamoka „Įjunkite ir išjunkite lėktuvo režimą“.
  - title: Paprašykite naujo kodo
    kind: do
    away: true
    text: Praėjo pora minučių? Paspauskite nuorodą, kuri siunčia kodą iš naujo (1), – vieną kartą. Įrašykite naujausią kodą.
    image:
      src: media/shared/smscode/resend.svg
      alt: 'Kodo puslapis telefone. 1 – po kodo laukeliais apibrėžta mėlyna nuoroda.'
    tip: Svetainė siūlo kodą pasakyti skambučiu? Rinkitės skambutį – kodą išgirsite telefonu.
  - title: Vis tiek neatėjo?
    kind: read
    text: |
      Pažiūrėkite žinučių programėlėje – gal žinutė pateko į šlamštą ar tarp nežinomų siuntėjų žinučių. Nėra ir ten? Paskambinkite įstaigai jos svetainėje nurodytu numeriu.
    tip: Kodo niekam nesakykite – net jei skambina „banko darbuotojas“ ar „policininkas“. Tikri darbuotojai kodo neklausia.
---
Kodas turėjo ateiti el. paštu? Gal jis pateko į šlamštą – padės pamoka [„Laiškas neatėjo? Pažiūrėkite šlamšte“](lesson:147-email-spam).

Kaip atpažinti sukčius, kurie prašo kodo, rodo pamoka [„Sukčiai: kaip juos atpažinti“](lesson:04-scams).
