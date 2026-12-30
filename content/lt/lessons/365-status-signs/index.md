---
# Įrenginio pamoka: ką reiškia ženklai telefono ekrano viršuje (ryšys, lėktuvas, tyla, „Netrukdyti“, akumuliatorius).
#   Ne mokinio tekstas.
# Kodėl ši pamoka: lėktuvas, perbrauktas varpelis ar mėnulis paaiškina, kodėl neskamba telefonas ar neveikia
#   internetas, o pradedantieji ženklų nepažįsta ir mano, kad telefonas sugedo. Recipe understand: tik ženklai,
#   nieko nereikia spausti, išskyrus pažiūrėti į savo telefoną.
# Faktai (skaityta 2026-12-28): „Apple“ vadovas „Learn the meaning of the iPhone status icons“
#   (https://support.apple.com/en-asia/guide/iphone/iphef7bb57dc/ios): „Wi-Fi“ – prisijungta prie interneto per
#   „Wi-Fi“; stulpeliai – mobiliojo ryšio stiprumas; lėktuvo režimas – „you can't make phone calls“; 5G, LTE, 4G –
#   tiekėjo tinklas, per kurį jungiamasi prie interneto; geltonas akumuliatorius – „Low Power Mode is on“; įjungus
#   „Focus“, jo ženklas atsiranda viršuje. „Engadget“, 2026-07-07 (https://engadget.com/2208629/what-android-status-bar-icons-mean):
#   „Android“ ženklai – „Wi-Fi“ pleištas, stulpeliai, 4G/5G raidės, lėktuvas, „Netrukdyti“ – apskritimas su brūkšniu,
#   tyla – perbrauktas garsiakalbis, akumuliatorius taupant energiją keičia spalvą; gamintojai ženklus keičia.
#   Žodžiai „ryšio stulpeliai“, „perbrauktas varpelis“ ir „akumuliatorius“ – kaip 124, 50 ir 46 pamokose.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/statusbar/ (ryšys; lėktuvas, varpelis, mėnulis;
#   akumuliatorius) ir paaiškinimo piešinys explain/dashboard.svg (automobilio prietaisų skydelis); paskutinis
#   žingsnis – 124 pamokos airplane-check.svg su tuo pačiu alt tekstu.
# Šalia: 124 (lėktuvo režimas), 50 (nutildyti), 46 (akumuliatorius), 84 (mobilusis internetas).
id: 365-status-signs
status: published
unverified: "Tylos, „Netrukdyti“ ir energijos taupymo ženklai skiriasi pagal gamintoją; tikruose „Samsung“ ir „iPhone“ telefonuose jų nematėme"
order: 634
group: device
reviewed: 2026-12-28
title: Ką reiškia ženklai telefono ekrano viršuje?
summary: Lėktuvas, perbrauktas varpelis ar mėnulis ekrano viršuje paaiškina, kodėl telefonas neskamba ar neveikia internetas. Išmokite kelis svarbiausius ženklus.
minutes: 3
recipe: understand
level: everyday
teaches: [status-signs]
skills: {status-signs: Suprasti ženklus telefono ekrano viršuje}
platforms: [android, iphone]
short:
  - Lankeliai – „Wi-Fi“, stulpeliai – mobilusis ryšys. Kuo daugiau jų užpildyta, tuo ryšys geresnis.
  - Lėktuvas – įjungtas lėktuvo režimas. Skambinti negalite, ir jums niekas neprisiskambins.
  - Perbrauktas varpelis – telefonas tylus. Mėnulis – įjungtas režimas „Netrukdyti“.
  - Žaibas akumuliatoriuje – telefonas kraunasi. Geltonas akumuliatorius – telefonas taupo energiją.
explain:
  image: media/shared/explain/dashboard.svg
  alt: Automobilio prietaisų skydelis. Du apvalūs rodikliai, po jais eilė mažų pilkų lempučių, o vidurinė šviečia geltonai. Apačioje – vairas ir jį laikančios rankos.
  lines:
    - Ženklai ekrano viršuje – kaip lemputės automobilio prietaisų skydelyje.
    - Dauguma tik rodo, kad viskas gerai.
    - Kelios, kaip ta geltona lemputė, paaiškina, kodėl kas nors neveikia.
    - Užtenka pažinti tas kelias.
steps:
  - title: Ryšys
    kind: read
    text: „Wi-Fi“ ženklas (1) rodo, kad telefonas prisijungęs prie „Wi-Fi“. Ryšio stulpeliai (2) – mobilusis ryšys. Kuo daugiau stulpelių užpildyta, tuo ryšys geresnis.
    image:
      src: media/shared/statusbar/connection.svg
      alt: 'Padidintas telefono ekrano viršus. 1 – apibrėžtas „Wi-Fi“ ženklas su lankeliais. 2 – apibrėžti keturi ryšio stulpeliai. Dešinėje – akumuliatorius.'
    tip: Šalia stulpelių parašyta 4G ar 5G? Tada internetas veikia per mobilųjį ryšį, ne per „Wi-Fi“.
  - title: Kodėl telefonas neskamba
    kind: read
    text: Lėktuvas (1) – įjungtas lėktuvo režimas, todėl skambinti negalite. Perbrauktas varpelis (2) – telefonas tylus. Mėnulis (3) – įjungtas režimas „Netrukdyti“, todėl skambučiai ateina tyliai.
    image:
      src: media/shared/statusbar/quiet.svg
      alt: 'Padidintas telefono ekrano viršus. 1 – apibrėžtas lėktuvas. 2 – apibrėžtas perbrauktas varpelis. 3 – apibrėžtas mėnulis. Dešinėje – akumuliatorius.'
    tip: Kai kuriuose „Android“ telefonuose vietoj mėnulio rodomas apskritimas su brūkšniu, o vietoj varpelio – perbrauktas garsiakalbis.
  - title: Akumuliatorius
    kind: read
    text: Žaibas akumuliatoriuje (1) rodo, kad telefonas kraunasi. Geltonas ar oranžinis akumuliatorius (2) – telefonas taupo energiją, todėl veiks ilgiau.
    image:
      src: media/shared/statusbar/power.svg
      alt: 'Du padidinti telefono ekrano viršūs. 1 – kairėje apibrėžtas akumuliatorius su žaibu. 2 – dešinėje apibrėžtas akumuliatorius su geltona juosta.'
  - title: Pažiūrėkite į savo telefoną
    kind: do
    away: true
    text: Pažiūrėkite į savo telefono ekrano viršų (1). Raskite ryšio stulpelius ir „Wi-Fi“ ženklą.
    image:
      src: media/shared/airplane/airplane-check.svg
      alt: 'Padidintas telefono ekrano viršus. 1 – apibrėžti ryšio stulpeliai ir „Wi-Fi“ ženklas, lėktuvo nėra. Šalia – žalia varnelė.'
    tip: Matote lėktuvą, perbrauktą varpelį ar mėnulį, nors jų nereikia? Perbraukite žemyn nuo ekrano viršaus („iPhone“ – nuo viršutinio dešiniojo kampo) ir paspauskite šviečiantį mygtuką su tuo pačiu ženklu.
---
Kaip įjungti ir išjungti lėktuvo režimą, rodo pamoka [„Įjunkite ir išjunkite lėktuvo režimą“](lesson:124-airplane-mode). Kaip nutildyti telefoną ir grąžinti garsą, rodo pamoka [„Nutildykite telefoną“](lesson:50-silent-mode).
