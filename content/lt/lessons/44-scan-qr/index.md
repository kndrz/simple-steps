---
# Pirmųjų žingsnių pamoka: QR kodas nuskaitomas telefono kamera, adresas perskaitomas prieš atidarant. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „iPhone“: „Open the Camera app on your iPhone. In Photo mode, position iPhone so that the QR code appears inside
#   the camera frame. Tap the link that appears at the bottom of the screen“ (iPhone User Guide, „Scan a QR code“,
#   https://support.apple.com/en-ie/guide/iphone/scan-a-qr-code-iphe8bda8762/ios, skaityta 2026-12-24); „Hold your
#   device so that the QR code appears, then tap the link“ (https://support.apple.com/102680). Programėlė – „Kamera“
#   (kaip 24 pamokoje).
# - „Android“: „Open your camera app. Point it at the code… Pause for the app to automatically detect the code“, tada
#   atsiranda pranešimas su nuoroda (https://www.android.com/intl/en_us/articles/how-do-you-scan-qr-codes-on-android,
#   skaityta 2026-12-24). Kur tiksliai atsiranda nuoroda, priklauso nuo gamintojo, todėl tekstas sako „ekrane“.
#   Senesniame telefone kamera kodo gali neskaityti: tada padeda „Google Lens“ (tip).
# - Sukčių QR kodai ant stovėjimo automatų ir skelbimų – žinomas sukčiavimo būdas („quishing“); patarimas: mokėti
#   tik oficialioje programėlėje ar automate.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/qr/*.svg); adresas example.com – pavyzdys.
id: 44-scan-qr
status: published
order: 120
group: device
reviewed: 2026-12-24
title: Nuskaitykite QR kodą
summary: Kvadratėlis iš taškų ant meniu, plakato ar sąskaitos? Nukreipkite kamerą, perskaitykite adresą ir tik tada atidarykite.
minutes: 3
recipe: how-to
level: everyday
teaches: [scan-qr]
uses: [take-photo]
platforms: [android, iphone]
short:
  - QR kodas – kvadratėlis iš taškų. Jis atidaro svetainę, adreso rašyti nereikia.
  - Atidarykite programėlę **Kamera** ir nukreipkite ją į kodą. Fotografuoti nereikia.
  - Ekrane atsiras nuoroda su adresu. Perskaitykite jį ir tik tada paspauskite.
  - Kodas ant automato ar lipdukas prašo sumokėti? Mokėkite tik oficialioje programėlėje.
steps:
  - title: Kam to reikia
    kind: read
    text: QR kodas – kvadratėlis iš taškų ant meniu, plakato, bilieto ar sąskaitos. Telefono kamera jį perskaito ir atidaro svetainę. Adreso rašyti nereikia.
    image:
      src: media/shared/qr/qr-idea.svg
      alt: 'Kairėje – popieriaus lapas su QR kodu. Rodyklė veda į telefoną dešinėje, kuriame atidaryta svetainė, viršuje – adresas example.com.'
  - title: Nukreipkite kamerą
    kind: do
    away: true
    text: |
      Atidarykite programėlę **Kamera**. Raskite QR kodą, pavyzdžiui, ant pakuotės ar kvito, ir nukreipkite telefoną į jį, kad jis visas matytųsi ekrane (1). Fotografuoti nereikia.
    image:
      src: media/shared/qr/qr-point.svg
      marked: [kodą]
      unmarked: {Kamera: earlier}
      alt: 'Telefonas su atidaryta kamera. Ekrane matyti lapas su QR kodu – jis apibrėžtas (1). Dešinėje – tas pats lapas, į kurį nukreiptas telefonas.'
    tip: Nieko neatsiranda? Laikykite telefoną ramiai, šiek tiek arčiau arba toliau. Senesniame „Android“ telefone kodą perskaito programėlė „Google Lens“.
  - title: Perskaitykite adresą
    kind: do
    away: true
    text: |
      Ekrane atsiras nuoroda su svetainės adresu (1). Perskaitykite jį. Tai ta svetainė, kurios tikitės? Tada paspauskite nuorodą.
    image:
      src: media/shared/qr/qr-link.svg
      alt: 'Telefono kamera rodo QR kodą, po juo – nuoroda su gaublio ženklu ir adresu example.com. Dešinėje nuoroda padidinta ir apibrėžta (1).'
    warning: Kodą ant stovėjimo automato ar skelbimo gali užklijuoti sukčiai. Puslapis prašo kortelės? Mokėkite tik oficialioje programėlėje ar pačiame automate.
---
Kitą kartą meniu, bilietą ar instrukciją atidarysite akimirksniu. Tik visada pirma perskaitykite adresą.
