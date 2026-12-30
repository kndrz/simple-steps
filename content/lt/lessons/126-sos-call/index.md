---
# Saugumo pamoka: greitas pagalbos skambutis šoniniais mygtukais (SOS). Ne mokinio tekstas.
# Kodėl ši pamoka: nelaimėje (kritote, avarija) atrakinti ir rinkti numerį lėta; abu telefonai skambina
# pagalbos numeriu (Lietuvoje 112) šoniniais mygtukais, be kodo. 60 pamoka (artimasis užrakintame ekrane) – greta.
# Pratimas neskambina: veiksmo žingsniai tik patikrina nustatymą, mygtukų spausti neliepiama.
# Faktai (skaityta 2026-12-26):
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph3c99374c/ios): „Tuo pačiu metu palaikykite paspaudę
#   šoninį mygtuką ir bet kurį garsumo mygtuką“, kol pasibaigs „SOS signalas“ atgalinis skaičiavimas; „Nustatymai“ ›
#   „SOS signalas“ › „Skambinti paspaudus 5 kartus“, „Skambinti palaikius ir atleidus“. Po skambučio telefonas
#   išsiunčia žinutę kontaktams nelaimės atveju. EN: https://support.apple.com/102262.
# - „Android“ 12 ir naujesni (https://support.google.com/android/answer/9319337?hl=lt): „paspauskite maitinimo
#   mygtuką penkis ar daugiau kartų“, 5 sekundžių atgalinis skaičiavimas arba palaikyti raudoną apskritimą;
#   „Nustatymai“ › „Sauga ir kritinė padėtis“ › „Pagalbos iškvietimas kritiniu atveju“; nustatant patvirtinamas
#   pagalbos numeris. „Jei per klaidą paskambinsite pagalbos tarnyboms, nepadėkite ragelio“ – pasakykite, kad
#   skambutis atsitiktinis. Neveikia lėktuvo režimu ir taupant akumuliatorių.
# - „Samsung“ (https://www.samsung.com/uk/support/mobile-devices/how-to-turn-off-emergency-sos-function): šoninį
#   mygtuką greitai 5 kartus; „Saugumas ir pavojus“ (žodis iš 60 pamokos); lietuviško SOS eilutės pavadinimo nematėme.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/sos/).
id: 126-sos-call
status: published
order: 366
group: safe
reviewed: 2026-12-26
unverified: "„Apple“ ir „Google“ žodžiai sutikrinti su lietuviškais pagalbos puslapiais (2026-12-26), „Samsung“ SOS eilutės lietuviškai nematėme; nuo tikro ekrano dar neperskaityti"
title: Greitai iškvieskite pagalbą šoniniais mygtukais
summary: Nelaimė, o telefono atrakinti nespėjate? Paspaudus šoninius mygtukus, telefonas pats paskambins 112.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [sos-call]
skills: {sos-call: Iškviesti pagalbą šoniniais mygtukais}
platforms: [android, iphone]
sensitive: true
short:
  - Paspaudus šoninius mygtukus, telefonas paskambina 112 – atrakinti jo nereikia.
  - „iPhone“ telefone kartu laikykite nuspaudę šoninį ir garsumo mygtukus, kol baigsis atgalinis skaičiavimas.
  - „Android“ telefone greitai 5 kartus paspauskite šoninį mygtuką, kuriuo išjungiate ekraną.
  - Paskambinote netyčia? Nepadėkite ragelio – pasakykite, kad pagalbos nereikia.
  - Mokydamiesi mygtukų nespauskite – užtenka patikrinti nustatymą.
steps:
  - title: „iPhone“ telefone – du mygtukai
    kind: read
    only: [iphone]
    text: |
      Tik perskaitykite – dabar nespauskite. Ištikus nelaimei, kartu laikykite nuspaudę garsumo mygtuką (1) ir šoninį mygtuką (2). Atsiras slankikliai, prasidės atgalinis skaičiavimas, tada telefonas paskambins 112.
    image:
      src: media/shared/sos/sos-iphone.svg
      alt: 'Telefonas su slankikliais ekrane, abu jo šonai parodyti dar kartą, padidinti. 1 – kairėje apibrėžti garsumo mygtukai. 2 – dešinėje apibrėžtas šoninis mygtukas.'
  - title: „Android“ telefone – penki paspaudimai
    kind: read
    only: [android]
    text: |
      Tik perskaitykite – dabar nespauskite. Ištikus nelaimei, greitai 5 kartus paspauskite šoninį mygtuką (1), kuriuo išjungiate ekraną. Atsiras raudonas apskritimas: palaikykite ant jo pirštą, kol telefonas paskambins 112. Kai kurie telefonai po 5 sekundžių paskambina patys.
    image:
      src: media/shared/sos/sos-android.svg
      alt: 'Telefonas su dideliu raudonu apskritimu ekrane, dešinysis jo šonas parodytas dar kartą, padidintas. 1 – apibrėžtas viršutinis šoninis mygtukas, šalia penki taškai.'
  - title: Telefonas kišenėje paskambino pats
    kind: read
    text: |
      Vaikštote, mygtukai kišenėje nusispaudė, ir atsiliepė pagalbos tarnyba.
    compare:
      - text: Greitai padėti ragelį
        why: Nedarykite taip. Tarnyba gali perskambinti ar net atvažiuoti.
        good: false
      - text: Pasakyti, kad suklydote ir pagalbos nereikia
        why: Tinka. Operatorius tai pasižymės ir galės padėti kitiems.
        good: true
  - title: Patikrinkite nustatymą
    kind: do
    only: [iphone]
    away: true
    text: 'Mygtukų nespauskite. Atidarykite programėlę **Nustatymai** ir paspauskite **SOS signalas** (1) – eilutę su raudonu ženklu. Pažiūrėkite, ar įjungta „Skambinti palaikius ir atleidus“, – tada veiks du mygtukai. Įjungus „Skambinti paspaudus 5 kartus“, pagalbą iškvies ir penki šoninio mygtuko paspaudimai.'
    image:
      src: media/shared/sos/sos-settings-iphone.svg
      alt: 'Telefone nustatymų sąrašas. 1 – apibrėžta eilutė su raudonu ženklu.'
      marked: [SOS signalas]
      unmarked: {Nustatymai: earlier}
    tip: Mygtukai dažnai nusispaudžia kišenėje? Tada penkių paspaudimų eilutę palikite išjungtą.
  - title: Patikrinkite nustatymą
    kind: do
    only: [android]
    away: true
    text: Mygtukų nespauskite. Atidarykite programėlę **Nustatymai**, paspauskite **Sauga ir kritinė padėtis**, tada **Pagalbos iškvietimas kritiniu atveju** (1). Patikrinkite, ar skambins 112. Matote „Pradėti sąranką“? Paspauskite ir darykite, ką rodo ekranas.
    image:
      src: media/shared/sos/sos-settings-android.svg
      alt: 'Telefone nustatymų sąrašas. 1 – apibrėžta eilutė su raudonu ženklu.'
      marked: [Pagalbos iškvietimas kritiniu atveju]
      unmarked: {Nustatymai: earlier, Sauga ir kritinė padėtis: earlier}
    tip: '„Samsung“ telefone paspauskite „Saugumas ir pavojus“, tada SOS eilutę. Ten pat patikrinkite, kokiu numeriu skambins.'
---
Telefone įjungtas lėktuvo režimas ar akumuliatoriaus tausojimas? Tada „Android“ telefone penki paspaudimai neveikia – skambinkite 112 įprastai. „iPhone“ po skambučio išsiųs žinutę ir jūsų artimiesiems – kaip juos nurodyti, rodo 60 pamoka.
