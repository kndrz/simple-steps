---
# Įrenginio pamoka: vienam žmogui – sava skambučio melodija, kad žinotumėte, kas skambina, net nežiūrėję. Ne mokinio tekstas.
# Kodėl ši pamoka: darbe, prie vairo ar kitame kambaryje norisi iš karto žinoti, ar skambina šeima. Įrengta telefone,
#   paskyros nereikia. Kaimynės: 154 (skambėjimo garsumas), 171 (artimieji žvaigždute).
# Faktai (skaityta 2026-12-27):
# - „Google“ kontaktai: atidaryti kontaktą › trys taškai › „Set ringtone“ (9to5google, 2024-03-20,
#   https://9to5google.com/2024/03/20/google-contacts-custom-ringtones-android/). Lietuviško eilutės žodžio „Google“
#   pagalboje neradome (senų AOSP kontaktų – „Nustat. sk. toną“,
#   https://android.googlesource.com/platform/packages/apps/Contacts/+/refs/heads/main/res/values-lt/strings.xml), todėl
#   tekstas jos neparyškina ir aprašo. Kontaktų atidarymas ir trys taškai – kaip 193 pamokoje.
# - „Samsung“: „Atverkite programą Adresatai ir pasirinkite norimą adresatą“, „Palieskite Redaguoti“, „Palieskite Žiūrėti
#   daugiau“, „Skambėjimo tonas“, „Palieskite Atgal (< ženklas telefono viršuje)“, „Palieskite Išsaugoti“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-nustatyti-samsung-telefone-saugoma-garso-faila-kaip-skambejimo-garsa,
#   2022-12-14).
# - „iPhone“: „Atidarykite programą „Adresatai““, „bakstelėkite asmens vardą“, „bakstelėkite „Redaguoti“, tada pasirinkite
#   skambėjimo ir teksto žinučių garsą“ (https://support.apple.com/lt-lt/guide/iphone/iph07c867f28/ios). Eilutė –
#   „Skambučio melodija“ (AddressBookUI.framework, EDIT_RINGTONE, „iOS 26.7.1“,
#   https://applelocalization.com/api/ios/26/search?q=Skambu%C4%8Dio%20melodija&l=Lithuanian); „Atlikta“ – kaip 193 pamokoje.
#   Adresatų sąrašas programėlėje „Telefonas“ – kaip 193 pamokoje.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/contacts/): share-open-android.svg (iš 193 pamokos),
#   ringtone-android.svg, ringtone-open-iphone.svg, ringtone-pick-iphone.svg, ringtone-call.svg (nauji).
id: 240-contact-ringtone
status: published
order: 509
group: talk
reviewed: 2026-12-27
unverified: "„Google“ kontaktų meniu eilutės žodis lietuviškai nerastas; „Samsung“ ir „iPhone“ žodžiai – iš pagalbos ir sistemos vertimų, tikrame telefone niekas jų nematė"
title: Atpažinkite, kas skambina, iš melodijos
summary: Darbe ar prie vairo norite iš karto žinoti, ar skambina artimieji? Nustatykite jiems atskirą skambučio melodiją.
minutes: 3
recipe: how-to
level: everyday
teaches: [contact-ringtone]
uses: [save-contact]
skills: {contact-ringtone: Nustatyti žmogui atskirą skambučio melodiją}
platforms: [android, iphone]
short:
  - Kontaktų sąraše paspauskite vardą žmogaus, kurį norite atpažinti iš melodijos.
  - „Android“ telefone paspauskite tris taškus viršuje dešinėje ir pasirinkite skambėjimo toną. „Samsung“ telefone paspauskite **Redaguoti**, **Žiūrėti daugiau**, tada **Skambėjimo tonas**.
  - „iPhone“ telefone paspauskite **Redaguoti**, tada **Skambučio melodija**.
  - Pasirinkite melodiją ir išsaugokite. Kai tas žmogus skambins, ją atpažinsite iš karto.
steps:
  - title: Atidarykite kontaktą
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: |
      Atidarykite kontaktų sąrašą programėlėje „Kontaktai“ arba „Telefonas“. Paspauskite žmogaus vardą (1), tada tris taškus viršuje dešinėje (2).

      „Samsung“ telefone kontaktą atidarykite programėlėje „Adresatai“ ir paspauskite „Redaguoti“, tada „Žiūrėti daugiau“.
    image:
      src: media/shared/contacts/share-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – kontaktų sąraše apibrėžta pirmoji eilutė. 2 – atsidariusio kontakto viršuje dešinėje apibrėžti trys taškai.'
      marked: [tris taškus]
    tip: Žmogaus nerandate? Viršuje paieškoje įrašykite vardą.
  - title: Pasirinkite melodiją
    kind: do
    only: [android]
    away: true
    text: |
      Atsidariusiame meniu paspauskite skambėjimo tono eilutę (1). Paspauskite patinkančią melodiją (2) – ji trumpai suskambės. Tada grįžkite atgal.

      „Samsung“ telefone paspauskite „Skambėjimo tonas“, pasirinkite melodiją, grįžkite atgal ir paspauskite „Išsaugoti“.
    image:
      src: media/shared/contacts/ringtone-android.svg
      alt: 'Du „Android“ telefonai. 1 – kontakto lange atsidariusiame meniu apibrėžta trečia eilutė. 2 – melodijų sąraše apibrėžta eilutė su pažymėtu apskritimu.'
    tip: Meniu tokios eilutės nėra? Paspauskite pieštuką ir ieškokite skambėjimo tono tarp kontakto laukelių.
  - title: Atidarykite adresatą
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Programėlėje **Telefonas** atidarykite adresatų sąrašą. Paspauskite žmogaus vardą (1), tada viršuje dešinėje – **Redaguoti** (2).
    image:
      src: media/shared/contacts/ringtone-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – adresatų sąraše apibrėžta pirmoji eilutė. 2 – atsidariusios adresato kortelės viršuje dešinėje apibrėžtas mėlynas užrašas.'
      marked: [Redaguoti]
      unmarked: {Telefonas: earlier}
    tip: Adresatų sąrašo nematote? Programėlės **Telefonas** apačioje paspauskite žmogaus ženklą.
  - title: Pasirinkite melodiją
    kind: do
    only: [iphone]
    away: true
    text: Slinkite žemyn ir paspauskite **Skambučio melodija** (1). Paspauskite patinkančią melodiją (2) – ji suskambės. Viršuje dešinėje paspauskite **Atlikta** (3), tada dar kartą **Atlikta**.
    image:
      src: media/shared/contacts/ringtone-pick-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – adresato redagavimo lange apibrėžta eilutė su rodykle. 2 – melodijų sąraše apibrėžta eilutė su varnele. 3 – viršuje dešinėje apibrėžtas mėlynas užrašas.'
      marked: [Skambučio melodija, Atlikta]
    tip: Daugiau melodijų rasite paslinkę sąrašą žemyn.
  - title: Išgirskite
    kind: do
    away: true
    text: Paprašykite to žmogaus jums paskambinti. Išgirsite naują melodiją ir žinosite, kas skambina, net neišsitraukę telefono. Tada atsiliepkite (1).
    image:
      src: media/shared/contacts/ringtone-call.svg
      alt: 'Telefonas su įeinančiu skambučiu, aplink jį – natos. 1 – apačioje apibrėžtas žalias mygtukas.'
    tip: Skamba sena melodija? Gal tas žmogus išsaugotas du kartus – pakeiskite ir kitą įrašą. Telefonas nutildytas? Tada neskambės jokia melodija.
---
Šiam žmogui skambinate dažnai? Pažymėkite jį žvaigždute. Kaip tai padaryti, rodo pamoka [„Skambinkite artimiesiems vienu paspaudimu“](lesson:171-favourites).

Skambučių visai neišgirstate? Ką daryti, rodo pamoka [„Neišgirstate skambučio? Pagarsinkite skambėjimą“](lesson:154-ringer-volume).
