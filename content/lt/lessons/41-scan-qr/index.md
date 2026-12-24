---
# Nauja tema (2026-12-24): QR kodas ant meniu, sąskaitos ar plakato. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Open your camera app. Point it at the code … Pause for the app to automatically detect the code“,
#   tada pasirodo pranešimas su nuoroda (https://www.android.com/intl/en_us/articles/how-do-you-scan-qr-codes-on-android);
#   „Google“ fotoaparatas: „spustelėkite pasirodžiusią reklamjuostę“
#   (https://support.google.com/camerafromgoogle/answer/12033278?hl=lt). Fotoaparato programėlės pavadinimas ir
#   reklamjuostės vieta priklauso nuo gamintojo, todėl pamoka moko jos išvaizdos (nuoroda po kodu), ne žodžio.
# - „iPhone“: „Open the Camera app … Hold your device so the QR code appears, then tap the link“
#   (https://support.apple.com/102680). Mygtuko žodžio nėra: tai adresas, todėl pamoka žodžio nemoko.
# - Saugumas: sukčiai užklijuoja savo QR kodą ant stovėjimo automatų; prieš atidarydami patikrinkite adresą
#   (FTC, 2023-12, https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/qr/); kodai piešti, ne tikri.
id: 41-scan-qr
status: published
order: 160
group: life
reviewed: 2026-12-24
title: Nuskenuokite QR kodą
summary: Juodas kvadratėlis ant meniu ar plakato atidaro puslapį telefone. Užtenka fotoaparato.
minutes: 3
recipe: how-to
level: everyday
teaches: [scan-qr]
uses: [take-photo]
platforms: [android, iphone]
short:
  - QR kodas – juodas kvadratėlis ant meniu, plakato ar pakuotės.
  - Atidarykite fotoaparatą ir nukreipkite į kodą. Fotografuoti nereikia.
  - Po kodu pasirodo nuoroda. Paspauskite ją, ir atsidarys puslapis.
  - Pažiūrėkite adresą adreso eilutėje. Kodas lipduke ant stovėjimo automato? Mokėkite automatu, ne per kodą.
steps:
  - title: Kas tas QR kodas
    kind: read
    text: Juodas kvadratėlis (1) – tai nuoroda į puslapį. Nukreipkite į jį fotoaparatą, ir telefonas parodys nuorodą (2).
    image:
      src: media/shared/qr/where.svg
      alt: 'Kairėje – kavinės meniu lapas, jo apačioje juodas kvadratinis kodas (1). Dešinėje – telefono fotoaparatas, nukreiptas į kodą; po kodu balta juostelė su nuorodos ženklu (2).'
    tip: QR kodų rasite ant sąskaitų, prekių pakuočių, bilietų ir kavinių stalų.
  - title: Nukreipkite fotoaparatą
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite fotoaparatą ir nukreipkite į QR kodą, kad tilptų visas. Palaukite sekundę.

      Po kodu pasirodė nuoroda (1)? Paspauskite ją. Ši pamoka liks savo skirtuke.
    image:
      src: media/shared/qr/scan-android.svg
      alt: '„Android“ telefono fotoaparatas nukreiptas į kodą. 1 – po kodu apibrėžta balta juostelė su nuorodos ženklu ir adresu.'
    tip: Nuorodos nėra? Laikykite telefoną arčiau arba toliau. Fotoaparate gali būti mygtukas „Google Lens“ – paspauskite jį.
  - title: Nukreipkite fotoaparatą
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite fotoaparatą ir nukreipkite į QR kodą, kad tilptų visas. Palaukite sekundę.

      Po kodu pasirodė geltona nuoroda (1)? Paspauskite ją. Ši pamoka liks savo skirtuke.
    image:
      src: media/shared/qr/scan-iphone.svg
      alt: '„iPhone“ fotoaparatas nukreiptas į kodą, kodo kampai geltoni. 1 – po kodu apibrėžtas geltonas mygtukas su kompaso ženklu ir adresu.'
    tip: Nuorodos nėra? Laikykite telefoną arčiau arba toliau ir palaukite.
  - title: Pažiūrėkite adresą
    kind: do
    away: true
    text: |
      Atsidarė puslapis. Pažiūrėkite jo adresą adreso eilutėje (1). Puslapis turi būti tas, kurio tikėjotės, pavyzdžiui, kavinės meniu.
    image:
      src: media/shared/qr/check-address.svg
      alt: 'Telefone atsidaręs puslapis. 1 – viršuje apibrėžtas adreso laukelis su adresu menu.example.'
    tip: 'Puslapis prašo kortelės duomenų ar slaptažodžio? Neįveskite jų: mokėkite ar prisijunkite taip, kaip visada. Kodas lipduke ant stovėjimo automato? Mokėkite automatu ar programėle, kurią jau turite.'
---
Taip atidarysite kavinės meniu, tvarkaraštį ar plakato puslapį.
