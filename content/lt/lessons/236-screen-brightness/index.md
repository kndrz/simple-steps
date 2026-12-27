---
# Įrenginio pamoka: ekraną pašviesinti, kai jo nematyti, ir pritemdyti, kai jis akina. Ne mokinio tekstas.
# Kodėl ši pamoka: saulėje ar prie lango ekranas atrodo blankus, o vakare tamsiame kambaryje akina. Užtenka vieno
#   slankiklio. Kaimynės: 27 (didesnis tekstas), 108 (šiltesnės spalvos vakare), 205 (tamsus režimas).
# Faktai (skaityta 2026-12-27):
# - „Android“: perbraukus nuo viršaus vieną kartą rodomi pirmieji greitieji nustatymai, antrą kartą – visi
#   (https://support.google.com/android/answer/9083864?hl=lt). „Pixel“: „Šviesumo lygis“ ir „Prisitaikantis šviesumas“,
#   įjungtas iš anksto (https://support.google.com/pixelphone/answer/6111557?hl=lt). „Samsung“ tą patį vadina ryškumu:
#   „ryškumo juosta“, „Prisitaikantis ryškumas“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-padidinti-ekrano-ryskuma-s22-serijos-telefone/, 2022-06-13);
#   greitasis skydelis – perbraukus nuo viršutinio dešiniojo kampo (docs/ui-labels.md, „One UI 8.5“). Kur tiksliai skydelyje
#   stovi slankiklis, priklauso nuo telefono, todėl tekstas sako „slankiklis su saule“ ir žodžių neparyškina.
# - „iPhone“: valdymo centre šviesumo valdiklį vilkti aukštyn ar žemyn; „Automatinis šviesumas“ įjungtas iš anksto
#   (https://support.apple.com/lt-lt/guide/iphone/iph60ba71065/ios). Valdymo centras – perbraukti žemyn nuo viršutinio
#   dešiniojo kampo, „iPhone SE“ – aukštyn nuo apačios; uždaryti – „braukite aukštyn nuo ekrano centro“, „iPhone SE“ –
#   paspausti pradžios mygtuką (https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios, kaip 124 pamokoje).
# - „Windows“: „Pasirinkite tinklo piktogramą“ užduočių juostos dešinėje ir patraukite ryškumo slankiklį; slankiklio gali
#   nebūti, kai prijungtas išorinis monitorius – tada jo mygtukai
#   (https://support.microsoft.com/lt-LT/Windows/Hardware/Display-Graphics/change-display-brightness-and-color-in-windows).
#   Tinklo, garso ir baterijos ženklai atidaro tą patį skydelį (žr. 238 pamokos šaltinį), todėl tekste – interneto arba
#   garsiakalbio ženklas.
# - „Mac“: šviesumo klavišai viršutinėje eilėje, „Control Center“ › šviesumo slankiklis
#   (https://support.apple.com/guide/mac-help/mchlgtd_bright01/mac).
# - „Chromebook“: viršutinės eilės klavišai „Sumažinti ekrano šviesumą“ ir „Padidinti ekrano šviesumą“
#   (https://support.google.com/chromebook/answer/1047364?hl=lt). Slankiklis spustelėjus laiką – patarime, „Google“
#   puslapyje jo neradome.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/brightness/).
id: 236-screen-brightness
status: published
order: 505
group: device
reviewed: 2026-12-27
unverified: "Tikrame įrenginyje niekas nematė, ar „Pixel“ ir „Samsung“ slankiklis matyti po pirmo perbraukimo ir ar „Chromebook“ skydelyje prie laiko yra šviesumo slankiklis"
title: Pašviesinkite ar pritemdykite ekraną
summary: Saulėje ekrano beveik nematyti, o vakare jis akina? Vienas slankiklis su saule padarys jį šviesesnį ar tamsesnį.
minutes: 2
recipe: how-to
level: start
teaches: [screen-brightness]
skills: {screen-brightness: Pakeisti ekrano šviesumą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Šviesumą keičia slankiklis su saule. Patraukite jį į dešinę ar aukštyn – bus šviesiau, į kairę ar žemyn – tamsiau.
  - „Android“ telefone perbraukite nuo ekrano viršaus žemyn, „iPhone“ – nuo viršutinio dešiniojo kampo.
  - „Windows“ kompiuteryje spustelėkite interneto ženklą apačioje dešinėje, „Mac“ – ženklą su dviem jungikliais viršuje dešinėje.
  - Daugelyje kompiuterių šviesumą keičia ir klavišai su saule viršutinėje klaviatūros eilėje.
steps:
  - title: Ekranas blankus arba akina
    kind: read
    text: |
      Prie lango ar lauke ekranas atrodo blankus, o vakare tamsiame kambaryje tas pats ekranas akina.
    compare:
      - text: Prisitraukti ekraną arčiau akių
        why: Nepadės. Blankus ekranas liks blankus.
        good: false
      - text: Patraukti slankiklį su saule
        why: Tinka. Ekranas pašviesės ar pritems per akimirką.
        good: true
  - title: Pakeiskite šviesumą
    kind: do
    only: [android]
    away: true
    text: Perbraukite nuo ekrano viršaus žemyn (1). Slankiklį su saule (2) patraukite į dešinę – ekranas pašviesės, į kairę – pritems.
    image:
      src: media/shared/brightness/bright-android.svg
      alt: 'Du „Android“ telefonai. 1 – pradžios ekrane rodyklė nuo viršaus žemyn. 2 – atsidariusio skydelio viršuje apibrėžtas platus slankiklis su saule.'
    tip: Slankiklio nematote? Perbraukite žemyn dar kartą. „Samsung“ telefone perbraukite nuo viršutinio dešiniojo kampo.
  - title: Pakeiskite šviesumą
    kind: do
    only: [iphone]
    away: true
    text: Perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo (1). Slankiklį su saule (2) patraukite aukštyn – ekranas pašviesės, žemyn – pritems. Baigę perbraukite aukštyn nuo ekrano vidurio.
    image:
      src: media/shared/brightness/bright-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – pradžios ekrane rodyklė nuo viršutinio dešiniojo kampo žemyn. 2 – valdymo centre apibrėžtas aukštas slankiklis su saule.'
    tip: Telefonas su apvaliu mygtuku apačioje? Valdymo centrą atidarysite perbraukę aukštyn nuo ekrano apačios, o uždarysite paspaudę apvalų mygtuką.
  - title: Pakeiskite šviesumą
    kind: do
    only: [windows]
    away: true
    text: Apačioje dešinėje spustelėkite interneto arba garsiakalbio ženklą (1). Slankiklį su saule (2) patraukite dešinėn – ekranas pašviesės, kairėn – pritems.
    image:
      src: media/shared/brightness/bright-windows.svg
      alt: 'Ekranas. 1 – apačioje dešinėje apibrėžti interneto, garsiakalbio ir baterijos ženklai. 2 – iššokusiame lange apibrėžtas slankiklis su saule.'
    tip: Slankiklio nėra? Taip būna su atskiru monitoriumi – šviesumą keiskite jo mygtukais. Nešiojamajame kompiuteryje šviesumą keičia ir klavišai su saule.
  - title: Pakeiskite šviesumą
    kind: do
    only: [mac]
    away: true
    text: Viršuje dešinėje spustelėkite ženklą su dviem jungikliais (1). Slankiklį su saule (2) patraukite dešinėn – ekranas pašviesės, kairėn – pritems.
    image:
      src: media/shared/brightness/bright-mac.svg
      alt: 'Ekranas. 1 – viršuje dešinėje apibrėžtas ženklas su dviem jungikliais. 2 – atsidariusiame lange apibrėžtas slankiklis su saule.'
    tip: Šviesumą keičia ir klavišai su saule viršutinėje klaviatūros eilėje.
  - title: Pakeiskite šviesumą
    kind: do
    only: [chromebook]
    away: none
    text: Viršutinėje klaviatūros eilėje paspauskite klavišą su maža saule (1) – ekranas pritems. Klavišas su didele saule (2) jį pašviesins.
    image:
      src: media/shared/brightness/bright-chromebook.svg
      alt: 'Kompiuterio klaviatūra. Viršutinėje eilėje 1 – apibrėžtas klavišas su maža saule, 2 – šalia apibrėžtas klavišas su didele saule.'
    tip: Slankiklį su saule rasite ir spustelėję laiką apačioje dešinėje.
  - title: Raskite patogų šviesumą
    kind: do
    away: none
    text: Patogu, kai raidės aiškios, o ekranas neakina. Jei taip nėra, dar kartą patraukite slankiklį (1) – kompiuteryje tinka ir klavišai su saule. Tamsesnis ekranas taupo ir bateriją.
    image:
      src: media/shared/brightness/bright-comfort.svg
      alt: 'Teksto kortelė, po ja – slankiklis tarp mažos ir didelės saulės. 1 – apibrėžta slankiklio rankenėlė viduryje.'
---
Ekranas pats šviesėja ir tamsėja? Taip įrenginys prisitaiko prie aplinkos šviesos, todėl kartais slankiklį teks vėl patraukti.

Vakare akims dar maloniau, kai ekrano spalvos šiltesnės. Kaip tai padaryti, rodo pamoka [„Vakare įjunkite šiltesnes ekrano spalvas“](lesson:108-warm-screen).
