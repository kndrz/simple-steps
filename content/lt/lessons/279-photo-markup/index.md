---
# Pamoka: apvesti ar pabraukti tai, ką norite parodyti, nuotraukoje (žymėjimas) telefono nuotraukų programėlėje.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: meistrui – plyšys sienoje, draugui – mygtukas ekrano nuotraukoje, susitikimo vieta žemėlapyje:
#   apvesta vieta paaiškina greičiau nei žodžiai. Šalia – 172 (apkirpti nuotrauką), 31 (ekrano nuotrauka).
# Faktai (skaityta 2026-12-27):
# - „Google“ nuotraukos („Android“): „Redaguoti“, tada „Žymėjimas“ (jei nėra – „Įrankiai“ › „Žymėjimas“); „Rašiklis“ –
#   piešti, „Paryškinti“, „Tekstas“; baigus – varnelė; „Išsaugoti“ pakeičia originalą, „Išsaugoti kaip kopiją“ palieka jį
#   nepakeistą („Google“ pagalba lietuviškai, https://support.google.com/photos/answer/6128850?hl=lt).
# - „Samsung“ galerija: „Edit“ (pieštukas), „Decorations“ (šypsenėlė), „Draw“; galima rinktis rašiklį ir spalvą
#   („Samsung“ pagalba, https://www.samsung.com/us/support/answer/ANS10003229/; lietuviškai nerasta).
# - „iPhone“ nuotraukos: „Edit“, „Markup“, įrankis (rašiklis, žymeklis, pieštukas) ir spalva; „Done“, tada vėl „Done“
#   („Apple“ pagalba, 2026-04-08, https://support.apple.com/en-au/119875); redagavimo mygtukas – slankikliai apačioje,
#   „Markup“ – rašiklio galiukas viršuje (Popular Science, 2024-12-02). „iPhone“ lietuviški užrašai
#   („iOS“ 26.7.1, applelocalization.com, 2026-12-27, PhotosUIPrivate): „Redaguoti“ (EDIT_BUTTON_TITLE), „Žymėjimas“
#   (MARKUP_BUTTON_TITLE), „Atlikta“ (PHOTOEDIT_TOOLBAR_DONE_OR_ICON), „Grąžinti“ (PHOTOEDIT_TOOLBAR_REVERT_OR_ICON),
#   programa „Nuotraukos“.
# Paveikslėliai – piešiniai be žodžių (media/shared/markup/).
id: 279-photo-markup
status: published
unverified: "„Samsung“ galerijos užrašai lietuviškai nematyti; „Google“ nuotraukų žodžiai paimti iš „Google“ pagalbos lietuviškai, „iPhone“ – iš „Apple“ lietuviškų užrašų („iOS“ 26.7.1); tikrame telefone ekranai nematyti"
order: 548
group: device
reviewed: 2026-12-27
title: Apveskite nuotraukoje tai, ką norite parodyti
summary: Meistrui parodykite plyšį sienoje, draugui – mygtuką ekrano kopijoje. Nuotraukų programėlėje yra rašiklis – apveskite, ir viskas aišku be ilgų paaiškinimų.
minutes: 3
recipe: how-to
level: everyday
teaches: [photo-markup]
skills: {photo-markup: 'Apvesti nuotraukoje tai, ką norite parodyti'}
uses: [crop-photo]
platforms: [android, iphone]
short:
  - Atidarykite nuotrauką ir paspauskite **Redaguoti** (slankiklius).
  - Paspauskite **Žymėjimas**, pasirinkite rašiklį ir spalvą.
  - Pirštu apveskite tai, ką norite parodyti.
  - „Android“ telefone paspauskite varnelę ir išsaugokite kaip kopiją. „iPhone“ telefone du kartus paspauskite **Atlikta**.
steps:
  - title: Parodykite, o ne aiškinkite
    kind: read
    text: Siunčiate meistrui sienos nuotrauką. Jei plyšį apvesite raudonai, meistras iškart supras, kur žiūrėti.
    compare:
      - text: Nuotrauka, kurioje plyšys apvestas
        why: Meistras iš karto mato, apie ką kalbate.
        good: true
      - text: Ta pati nuotrauka be jokių žymų
        why: Meistras klausia, kur žiūrėti, ir laikas bėga.
        good: false
  - title: Atidarykite žymėjimą
    kind: do
    only: [android]
    away: true
    text: „Google“ nuotraukose atidarykite nuotrauką. Apačioje paspauskite **Redaguoti** (1) – slankiklius. Tada paspauskite **Žymėjimas** (2).
    image:
      src: media/shared/markup/edit-android.svg
      alt: 'Du telefonai. 1 – po sienos nuotrauka apibrėžtas slankiklių ženklas. 2 – redagavimo įrankių eilėje apibrėžtas paskutinis, rašiklio galiukas.'
      marked: [Redaguoti, Žymėjimas]
    tip: Žymėjimo nerandate? Jis gali būti skiltyje **Įrankiai**. „Samsung“ galerijoje paspauskite pieštuką, tada šypsenėlę.
  - title: Apveskite pirštu
    kind: do
    only: [android]
    away: true
    text: Paspauskite **Rašiklis** (1) ir pasirinkite spalvą. Pirštu apveskite tai, ką norite parodyti (2).
    image:
      src: media/shared/markup/draw-android.svg
      alt: 'Du telefonai. 1 – apačioje apibrėžtas pirmasis įrankis su pieštuku, po juo – spalvų eilė. 2 – sienos nuotraukoje apibrėžtas raudonai apvestas plyšys.'
      marked: [Rašiklis]
    tip: Ranka sudrebėjo? Nieko tokio – svarbu, kad būtų aišku, kur žiūrėti.
  - title: Išsaugokite kopiją
    kind: do
    only: [android]
    away: true
    text: Viršuje dešinėje paspauskite varnelę (1). Tada paspauskite **Išsaugoti kaip kopiją** (2) – originali nuotrauka liks nepakeista.
    image:
      src: media/shared/markup/save-android.svg
      alt: 'Du telefonai. 1 – viršuje dešinėje apibrėžta mėlyna varnelė. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Išsaugoti kaip kopiją]
  - title: Atidarykite žymėjimą
    kind: do
    only: [iphone]
    away: true
    text: Programėlėje „Nuotraukos“ atidarykite nuotrauką. Apačioje paspauskite **Redaguoti** (1) – slankiklius. Viršuje paspauskite **Žymėjimas** (2) – rašiklio galiuką.
    image:
      src: media/shared/markup/edit-iphone.svg
      alt: 'Du telefonai. 1 – po sienos nuotrauka apibrėžtas slankiklių ženklas. 2 – tamsiame redagavimo ekrane viršuje apibrėžtas rašiklio galiukas.'
      marked: [Redaguoti, Žymėjimas]
  - title: Apveskite pirštu
    kind: do
    only: [iphone]
    away: true
    text: Apačioje paspauskite rašiklį (1) ir pasirinkite spalvą. Pirštu apveskite tai, ką norite parodyti (2).
    image:
      src: media/shared/markup/draw-iphone.svg
      alt: 'Du telefonai. 1 – apatinėje įrankių juostoje apibrėžtas pirmasis rašiklis. 2 – sienos nuotraukoje apibrėžtas raudonai apvestas plyšys.'
    tip: Ranka sudrebėjo? Nieko tokio – svarbu, kad būtų aišku, kur žiūrėti.
  - title: Paspauskite „Atlikta“
    kind: do
    only: [iphone]
    away: true
    text: Viršuje dešinėje paspauskite **Atlikta** (1), tada dar kartą **Atlikta** (2).
    image:
      src: media/shared/markup/done-iphone.svg
      alt: 'Du telefonai. 1 – žymėjimo ekrano viršuje dešinėje apibrėžtas mėlynas užrašas. 2 – tamsiame redagavimo ekrane viršuje dešinėje apibrėžta geltona varnelė.'
      marked: [Atlikta]
    tip: Pasikeičia pati nuotrauka. Norėsite originalo? Vėl paspauskite **Redaguoti**, tada **Grąžinti**.
---
Lygiai taip galite pabraukti eilutę laiške, apvesti susitikimo vietą žemėlapio ekrano kopijoje ar užrašyti žodį ant nuotraukos. Paskui nuotrauką nusiųskite kaip įprastai.
