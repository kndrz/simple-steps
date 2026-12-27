---
# Įrenginio pamoka: įjungti ir išjungti lėktuvo režimą – skrendant ir kai ryšys užstrigo. Ne mokinio tekstas.
# Kodėl ši pamoka: lėktuve įgula prašo įjungti skrydžio režimą, o telefonas, paliktas tokiu režimu, „neturi ryšio“ –
# skambučiai neateina. Vienas mygtukas greituosiuose nustatymuose, prisijungti nereikia. 84 pamoka (mobilieji duomenys) – greta.
# Pamokoje režimas įjungiamas ir tame pačiame žingsnyje išjungiamas: kol jis įjungtas, kitas puslapis gali neatsidaryti.
# Faktai (skaityta 2026-12-26):
# - „Android“ („Pixel“ žinynas lietuviškai, https://support.google.com/pixelphone/answer/2819583?hl=lt): „Lėktuvo režimą
#   taip pat galite įjungti ar išjungti perbraukdami žemyn iš ekrano viršaus“; „Nustatymai“ › „Tinklas ir internetas“ ›
#   „Lėktuvo režimas“. „Jei įgalinsite „Wi-Fi“ ir „Bluetooth“ lėktuvo režimu, įrenginys prisimins jūsų pasirinkimą.“
# - „Android“ žinynas lietuviškai (https://support.google.com/android/answer/2651367?hl=lt), ryšio problemoms: „Lėktuvo
#   režimo įjungimas ir išjungimas“ – įjungti, „Palaukite dešimt sekundžių“, išjungti; kelias „Tinklas ir internetas
#   arba Ryšiai … Lėktuvo režimas“ („Ryšiai“ – „Samsung“ nustatymų skyrius).
# - „Samsung“: būsenos juostos piktograma „Lėktuvo režimas įjungtas“ (https://www.samsung.com/lt/support/mobile-devices/ka-reiskia-skirtingos-samsung-telefono-indikatoriu-piktogramos/,
#   2026-05-19); greitasis skydelis – „Braukite žemyn nuo viršutinio dešiniojo ekrano kampo“ (https://www.samsung.com/lt/support/mobile-devices/how-to-customize-the-quick-panel-on-the-samsung-galaxy-s26-series/,
#   2026-03-13). Paties skydelio mygtuko vardo „Samsung“ puslapiuose neradome: todėl unverified.
# - „iPhone“ (Apple „iPhone“ naudotojo vadovas lietuviškai, https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios):
#   „Valdymo centras“ – „perbraukite žemyn nuo viršutinio dešiniojo ekrano krašto“ („iPhone SE“ – „perbraukite aukštyn
#   nuo apačios“); „„Lėktuvo režimo“, korinio ryšio duomenų, „Wi-Fi“ ir „Bluetooth“ valdikliai viršutinėje kairėje
#   grupėje“. Mygtukas be užrašo, todėl tekste – „mygtukas su lėktuvu“, vardas – patarime. Uždaryti: „braukite aukštyn
#   nuo ekrano centro“ („iPhone SE“ – paspausti pradžios mygtuką).
# - Išjungus režimą ryšys grįžta per kelias sekundes, o kiekvienas žingsnis – atskiras puslapis: todėl 2 žingsnis liepia
#   uždaryti mygtukus ir palaukti ryšio stulpelių, tik tada spausti „Toliau“ (round 24 walk).
# - Apple (https://support.apple.com/108785, 2026-02-19, angliškai): jei oro bendrovė leidžia, „Wi-Fi“ ir „Bluetooth“
#   galima naudoti ir lėktuvo režimu; režimas padeda ir iš naujo prisijungti prie tinklo.
# - EASA lietuviškai (https://www.easa.europa.eu/lt/light/topics/flight-mode-it-still-needed, 2026-12-18): režimas
#   vadinamas „skrydžio režimu“; „visada turite vadovautis įgulos nurodymais“; lėktuvo „Wi-Fi“ naudotis saugu.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/airplane/).
id: 124-airplane-mode
status: published
order: 364
group: device
reviewed: 2026-12-26
unverified: "„Lėktuvo režimas“ sutikrintas su „Google“, „Samsung“ ir „Apple“ lietuviškais pagalbos puslapiais (2026-12-26); „Samsung“ greitojo skydelio mygtuko užrašo ir tikro ekrano niekas nematė"
title: Įjunkite ir išjunkite lėktuvo režimą
summary: Lėktuve prašoma įjungti skrydžio režimą? Vienas mygtukas išjungia skambučius ir internetą, o nusileidus tas pats mygtukas juos grąžina.
minutes: 2
recipe: how-to
level: everyday
teaches: [airplane-mode]
skills: {airplane-mode: Įjungti ir išjungti lėktuvo režimą}
platforms: [android, iphone]
short:
  - '„Android“ telefone perbraukite iš ekrano viršaus žemyn („Samsung“ – nuo viršutinio dešiniojo kampo) ir paspauskite **Lėktuvo režimas**.'
  - '„iPhone“ telefone perbraukite žemyn nuo viršutinio dešiniojo kampo ir paspauskite mygtuką su lėktuvu. Jei telefonas su apvaliu mygtuku apačioje, braukite aukštyn nuo ekrano apačios.'
  - Kol režimas įjungtas, ekrano viršuje matyti lėktuvas – skambučiai ir mobilusis internetas neveikia.
  - Nusileidę paspauskite tą patį mygtuką dar kartą – ryšys grįš.
steps:
  - title: Lėktuvas ruošiasi kilti
    kind: read
    text: |
      Įgula prašo įjungti skrydžio režimą. Telefone jis vadinasi lėktuvo režimu.
    compare:
      - text: Nutildyti telefoną
        why: Telefonas tylės, bet ryšys liks.
        good: false
      - text: Išjungti telefoną visai
        why: Ryšio nebus, bet negalėsite žiūrėti nei nuotraukų, nei filmo.
        good: false
      - text: Įjungti lėktuvo režimą
        why: Tinka. Skambučiai ir internetas išsijungs, o visa kita veiks.
        good: true
  - title: Įjunkite ir vėl išjunkite
    kind: do
    only: [android]
    away: none
    text: |
      Perbraukite iš ekrano viršaus žemyn (1) ir paspauskite **Lėktuvo režimas** (2) – viršuje atsiras lėktuvas (3). Paspauskite mygtuką dar kartą ir perbraukite aukštyn – mygtukai pasislėps. Kai vėl matysite ryšio stulpelius, paspauskite „Toliau“.

      „Samsung“ telefone braukite nuo viršutinio dešiniojo kampo.
    image:
      src: media/shared/airplane/airplane-android.svg
      alt: 'Telefonas su greitųjų nustatymų mygtukais. 1 – rodyklė žemyn nuo ekrano viršaus. 2 – apibrėžtas mėlynas mygtukas su lėktuvu. Dešinėje padidintas ekrano viršus; 3 – apibrėžtas lėktuvas šalia baterijos.'
      marked: [Lėktuvo režimas]
    tip: Mygtuko nematote? Perbraukite žemyn dar kartą – atsidarys visi mygtukai. Arba atidarykite programėlę „Nustatymai“, paspauskite „Tinklas ir internetas“ („Samsung“ telefone – „Ryšiai“), tada „Lėktuvo režimas“.
  - title: Įjunkite ir vėl išjunkite
    kind: do
    only: [iphone]
    away: none
    text: Perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo (1). Paspauskite mygtuką su lėktuvu (2) – viršuje atsiras lėktuvas (3). Paspauskite mygtuką dar kartą ir perbraukite aukštyn nuo ekrano vidurio – valdymo centras užsidarys. Kai vėl matysite ryšio stulpelius, paspauskite „Toliau“.
    image:
      src: media/shared/airplane/airplane-iphone.svg
      alt: '„iPhone“ valdymo centras. 1 – rodyklė žemyn nuo viršutinio dešiniojo kampo. 2 – apibrėžtas oranžinis mygtukas su lėktuvu. Dešinėje padidintas ekrano viršus; 3 – apibrėžtas lėktuvas šalia baterijos.'
      marked: [mygtuką su lėktuvu]
    tip: Telefonas su apvaliu mygtuku apačioje? Valdymo centrą atidarysite perbraukę aukštyn nuo ekrano apačios, o uždarysite paspaudę apvalų mygtuką. Lėktuvo mygtukas vadinasi „Lėktuvo režimas“.
  - title: Patikrinkite, ar išjungta
    kind: do
    away: none
    text: Pažiūrėkite į ekrano viršų (1). Lėktuvo ten neturi būti – vietoj jo turi būti ryšio stulpeliai. Taip patikrinkite ir nusileidę.
    image:
      src: media/shared/airplane/airplane-check.svg
      alt: 'Padidintas telefono ekrano viršus. 1 – apibrėžti ryšio stulpeliai ir „Wi-Fi“ ženklas, lėktuvo nėra. Šalia – žalia varnelė.'
    tip: Lėktuvas vis dar viršuje? Perbraukite žemyn ir paspauskite mygtuką su lėktuvu dar kartą.
---
Pamokoje lėktuvo režimą įjungsite ir tuoj pat išjungsite: kol jis įjungtas, kiti puslapiai be „Wi-Fi“ neatsidaro. Lėktuve yra „Wi-Fi“ ar norite klausytis per belaides ausines? Jei įgula leidžia, „Wi-Fi“ ir „Bluetooth“ galima įjungti ir neišjungus lėktuvo režimo. Ryšys užstrigo, puslapiai neatsidaro? Įjunkite lėktuvo režimą, palaukite 10 sekundžių ir išjunkite – telefonas prisijungs iš naujo.
