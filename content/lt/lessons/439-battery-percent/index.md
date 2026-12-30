---
# Telefono pamoka: rodyti akumuliatoriaus įkrovą procentais ekrano viršuje („Android“, „iPhone“). Ne mokinio tekstas.
# Kodėl ši pamoka: iš vieno akumuliatoriaus ženklo sunku suprasti, kiek liko, ir telefonas išsikrauna netikėtai, toli
#   nuo namų. Skaičius rodo tiksliai. Kaimynė: 206 (kas naudoja akumuliatorių).
# Faktai (skaityta 2026-12-28):
# - „Pixel“ pagalba 2819525 (lietuviškai): „Nustatymai“ › „Akumuliatorius“ › jungiklis „Akumuliatoriaus energijos
#   lygis procentais“ (skiltis „Akumuliatoriaus energijos procentais rodymas būsenos juostoje“).
# - „Samsung“ pagalba (rusiškai, samsung.com/kz_ru; lietuviško puslapio nerasta): „One UI 8.0“ ir senesniuose –
#   „Settings“ › „Battery“ › „Show battery percentage“ (arba „Device care“ › „Battery“, arba „Notifications“ ›
#   „Status bar“); „One UI 8.5“ procentai rodomi iš karto. Lietuviškų „Samsung“ pavadinimų niekas nepatikrino, todėl
#   patarimas tik nurodo vietą.
# - „Apple“ „iPhone“ naudotojo vadovas iph4747a74a9 (lietuviškai): „Nustatymai“ › „Akumuliatorius“ › įjungti
#   „Akumuliatoriaus procentas“.
# Paveikslėliai – piešiniai be žodžių (media/shared/batterypct/).
id: 439-battery-percent
status: published
unverified: "„Samsung“ ir kitų telefonų eilutės gali vadintis kitaip; ekranai nupiešti pagal pagalbą"
order: 708
group: device
reviewed: 2026-12-28
title: Kiek liko akumuliatoriaus? Įjunkite procentus
summary: Iš mažo akumuliatoriaus ženklo sunku pasakyti, kiek energijos liko. Įjunkite procentus – matysite tikslų skaičių.
minutes: 2
recipe: how-to
level: everyday
teaches: [battery-percent]
skills: {battery-percent: Rodyti akumuliatoriaus įkrovą procentais}
platforms: [android, iphone]
short:
  - Įjunkite procentus – prie akumuliatoriaus ženklo matysite, kiek liko.
  - „Android“ telefone atidarykite programėlę „Nustatymai“ › „Akumuliatorius“. Įjunkite jungiklį „Akumuliatoriaus energijos lygis procentais“.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“ › „Akumuliatorius“. Įjunkite jungiklį „Akumuliatoriaus procentas“.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Akumuliatoriaus ženklas ekrano viršuje rodo įkrovą tik apytikriai. Įjungus procentus, ženkle ar šalia jo atsiranda skaičius. Pavyzdžiui, 62 reiškia, kad liko 62 procentai.
    image:
      src: media/shared/batterypct/seen.svg
      alt: 'Dvi padidintos telefono ekrano viršutinės juostos. Viršutinėje – laikrodis 9:41, „Wi-Fi“ ženklas ir akumuliatorius. Apatinėje – tas pats, o šalia akumuliatoriaus dar skaičius 62.'
  - title: Įjunkite procentus
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Nustatymai“ ir paspauskite **Akumuliatorius** (1). Įjunkite jungiklį **Akumuliatoriaus energijos lygis procentais** (2).
    image:
      src: media/shared/batterypct/android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su akumuliatoriaus ženklu. 2 – kitame ekrane, po dideliu žaliu akumuliatoriumi, apibrėžta eilutė su išjungtu jungikliu.'
      marked: [Akumuliatorius, Akumuliatoriaus energijos lygis procentais]
    tip: „Samsung“ telefonuose tokio jungiklio ieškokite skiltyje „Akumuliatorius“ arba „Įrenginio priežiūra“. Naujausiuose „Samsung“ telefonuose procentai rodomi iš pat pradžių.
  - title: Įjunkite procentus
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“ ir paspauskite **Akumuliatorius** (1). Įjunkite jungiklį **Akumuliatoriaus procentas** (2).
    image:
      src: media/shared/batterypct/iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – sąraše apibrėžta eilutė su žaliu akumuliatoriaus ženklu. 2 – kitame ekrane apibrėžta viršutinė eilutė su išjungtu jungikliu, žemiau – stulpelių diagrama.'
      marked: [Akumuliatorius, Akumuliatoriaus procentas]
---
Telefonas senka greičiau nei anksčiau? [Pažiūrėkite, kas naudoja akumuliatorių](lesson:206-battery-use).
