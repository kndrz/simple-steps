---
# Telefono pamoka: prie žinutės raudonas šauktukas – ji neišsiųsta; išsiųsti dar kartą ir patikrinti ryšį
#   („Android“, „iPhone“). Ne mokinio tekstas.
# Kodėl ši pamoka: žmogus mano, kad žinutė nuėjo, ir laukia atsakymo, o gavėjas jos taip ir negavo.
#   Kaimynės: 81 (SMS žinutė), 124 (lėktuvo režimas).
# Faktai (skaityta 2026-12-28):
# - „Motorola“ pagalba (lietuviškai, „Raudonas ! tekstinėje žinutėje“): žinutė nebuvo išsiųsta; „Atidarykite pokalbį ir
#   išsiųskite žinutę iš naujo“; patikrinkite ryšio stiprumą, paleiskite telefoną iš naujo.
# - „Google Messages“ pagalba 9077245 (lietuviškai): jei žinutės neišsiunčiamos – patikrinkite ryšį, lėktuvo režimą ir
#   gavėjo numerį. Angliškai programėlė rašo „Not sent. Tap to try again.“ (lietuviško užrašo nepatikrinome, todėl
#   pamokoje jis apibūdinamas).
# - „Apple“ pagalba 118433 (angliškai): raudonas šauktukas ir „Not Delivered“; paspausti šauktuką, tada „Try Again“;
#   nepavykus – „Send as Text Message“. „iPhone“ naudotojo vadovas iph82fb73ba3 (lietuviškai): „Jei žinutės išsiųsti
#   negalima, rodomas įspėjimas.“ Lietuviški mygtukų pavadinimai nepatikrinti, todėl pamokoje apibūdinami.
# Paveikslėliai – piešiniai be žodžių (media/shared/smsfail/).
id: 455-message-not-sent
status: published
unverified: "mygtukų pavadinimai apibūdinti, ne nukopijuoti; ekranai nupiešti pagal pagalbą"
order: 724
group: talk
reviewed: 2026-12-28
title: Prie žinutės raudonas šauktukas? Išsiųskite ją dar kartą
summary: Prie žinutės atsirado raudonas šauktukas – ji neišsiųsta, gavėjas jos negavo. Dažniausiai užtenka išsiųsti dar kartą, o jei nepavyksta – patikrinti ryšį.
minutes: 2
recipe: how-to
level: everyday
teaches: [resend-message]
uses: [text-message]
skills: {resend-message: Išsiųsti neišsiųstą žinutę dar kartą}
platforms: [android, iphone]
short:
  - Raudonas šauktukas prie žinutės reiškia, kad ji neišsiųsta. Gavėjas jos negavo.
  - '„Android“ telefone paspauskite neišsiųstą žinutę – telefonas bandys ją išsiųsti dar kartą.'
  - „iPhone“ telefone paspauskite raudoną šauktuką, tada mygtuką, kuris siunčia dar kartą.
  - Vis tiek nepavyksta? Patikrinkite, ar yra ryšys ir ar neįjungtas lėktuvo režimas.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Prie paskutinės žinutės atsirado raudonas šauktukas, o po ja – raudonas užrašas (1). Žinutė neišsiųsta, gavėjas jos negavo. Dažniausiai taip nutinka, kai ryšys prastas.
    image:
      src: media/shared/smsfail/seen.svg
      alt: 'Du telefonai su pokalbiu. 1 – abiejuose apibrėžta paskutinė žinutė su raudonu šauktuku ir raudonu brūkšniu po ja.'
  - title: Išsiųskite dar kartą
    kind: do
    away: true
    only: [android]
    text: Paspauskite neišsiųstą žinutę (1). Telefonas bandys ją išsiųsti dar kartą. Kai pavyks, raudonas užrašas dings, o vietoj jo bus pilkas (2).
    image:
      src: media/shared/smsfail/android.svg
      alt: 'Du telefonai su pokalbiu. 1 – apibrėžta žinutė su raudonu šauktuku. 2 – kitame ekrane ta pati žinutė jau be šauktuko, po ja apibrėžtas pilkas užrašas su varnele.'
  - title: Išsiųskite dar kartą
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite raudoną šauktuką prie žinutės (1). Apačioje atsiras mygtukai – paspauskite viršutinį, kuris siunčia žinutę dar kartą (2).
    image:
      src: media/shared/smsfail/iphone.svg
      alt: 'Du „iPhone“ ekranai su pokalbiu. 1 – apibrėžtas raudonas šauktukas prie žalios žinutės. 2 – kitame ekrane apačioje atsirado baltas meniu, apibrėžtas viršutinis jo mygtukas.'
    tip: Tame pačiame meniu gali būti ir mygtukas, kuris išsiunčia žinutę kaip paprastą SMS. Jis praverčia, kai neveikia internetas.
  - title: Patikrinkite ryšį
    kind: do
    away: true
    text: Pažiūrėkite į ekrano viršų – ten turi būti ryšio stulpeliai (1). Vietoj jų matote lėktuvą (2)? Išjunkite lėktuvo režimą ir išsiųskite žinutę dar kartą.
    image:
      src: media/shared/smsfail/signal.svg
      alt: 'Dvi telefono ekrano viršutinės juostos su laikrodžiu. 1 – viršutinėje apibrėžti ryšio stulpeliai. 2 – apatinėje toje pačioje vietoje apibrėžtas lėktuvo ženklas.'
    tip: Stulpelių mažai ar visai nėra? Nueikite ten, kur ryšys geresnis. Vis tiek nepavyksta? Patikrinkite gavėjo numerį ir paleiskite telefoną iš naujo.
---
Nežinote, kaip išjungti lėktuvo režimą? [Štai kaip tai padaryti](lesson:124-airplane-mode). Kaip parašyti ir išsiųsti žinutę, rodo [pamoka apie SMS](lesson:81-text-message).
